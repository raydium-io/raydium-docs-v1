#!/usr/bin/env python3
"""Capture and validate read-only CLMM dynamic-fee account and creation evidence.

Usage: python3 scripts/verify-clmm-dynamic-fees.py > snapshot.json
The public mainnet RPC is rate-limited; no wallet, signing, or transactions are used.
"""
import base64
import datetime
import hashlib
import json
import struct
import urllib.request

RPC = 'https://api.mainnet-beta.solana.com'
PROGRAM = 'CAMMCzo5YL8w4VFF8KVHrK22GGUsp5VTaW7grrKgrWqK'  # see reference/program-addresses
CONFIGS = ['E9wKBsFAEkmFKXcHUTfXrxTmNw5E8Vw45BtPwKMg8b7z', 'ExLe8koAvKNTai1uQQw5NXkpzRNM1mTL3C7s8MGVvYjM', 'FCKnHYtNCdfLNaUXpjXc3kj8NevMDD4rjT8aXVZ34p6q', 'ApsMd8njzg96cLAKAFTSwjTEpcAuZ6FzB3R16KLbBgvN']
POOLS = ['EQp1nZgMJPkbvoYeCkrFpAUdhfzM65TvxtXdBc2BjGN5', '2frEpU479L2w52y3KYD3t64nNFxavQg3nDzeRLz6As1q']
SIGNATURE = '4qHq34nwDcG21e8JYFxf1yDwHh3hh5YgwLM1HatShAdAmTUt4GLhGU2DUQfoDxhBHa5dG2AtRrPvp8zRHESmhyw6'
UPDATE_SIGNATURE = '4ZNmGphVrBjz3qbzoKRH6gmjVvFchgGWL1sTtxkHa3qoMKgVDaexwnLJw61r5cviwyy2dwYwLBkbVmsMmTKHbT2M'
ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
SOURCE = 'https://github.com/raydium-io/raydium-clmm/tree/6d7a0f82d2f293c553c69aaf943377367c6c4cc6/programs/amm/src/states'


def rpc(method, params):
    request = {'jsonrpc': '2.0', 'id': 1, 'method': method, 'params': params}
    http = urllib.request.Request(RPC, data=json.dumps(request).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(http, timeout=30) as response:
        result = json.load(response)
    if 'error' in result:
        raise RuntimeError(result['error'])
    return {'request': request, 'response': result}


def discriminator(name):
    return hashlib.sha256(name.encode()).digest()[:8]


def decode58(value):
    number = 0
    for char in value:
        number = number * 58 + ALPHABET.index(char)
    return b'\0' * (len(value) - len(value.lstrip('1'))) + number.to_bytes((number.bit_length() + 7) // 8, 'big')


def decode_accounts(batch, keys, kind):
    out = []
    for key, account in zip(keys, batch['response']['result']['value'], strict=True):
        if not account or account['owner'] != PROGRAM:
            raise ValueError(f'{key}: wrong or missing account owner')
        raw = base64.b64decode(account['data'][0], validate=True)
        expected_length, offset = (88, 8) if kind == 'DynamicFeeConfig' else (1544, 1096)
        if len(raw) != expected_length or raw[:8] != discriminator('account:' + kind):
            raise ValueError(f'{key}: incorrect account length or discriminator')
        values = struct.unpack_from('<HHHHII' if kind == 'DynamicFeeConfig' else '<HHHII', raw, offset)
        fields = (['index'] if kind == 'DynamicFeeConfig' else []) + ['filter_period', 'decay_period', 'reduction_factor', 'dynamic_fee_control', 'max_volatility_accumulator']
        out.append({'address': key, 'length': len(raw), 'owner': account['owner'], 'discriminator_hex': raw[:8].hex(), 'fields': dict(zip(fields, values, strict=True))})
    return out


def main():
    accounts = rpc('getMultipleAccounts', [CONFIGS + POOLS, {'encoding': 'base64', 'commitment': 'finalized'}])
    # Decode the two types separately while retaining the single atomic-slot response.
    values = accounts['response']['result']['value']
    def subset(items):
        return {'response': {'result': {'value': items}}}
    current = decode_accounts(subset(values[:4]), CONFIGS, 'DynamicFeeConfig')
    pools = decode_accounts(subset(values[4:]), POOLS, 'PoolState')
    transaction = rpc('getTransaction', [SIGNATURE, {'encoding': 'jsonParsed', 'maxSupportedTransactionVersion': 1, 'commitment': 'finalized'}])
    tx = transaction['response']['result']
    if not tx or tx['meta']['err'] is not None:
        raise ValueError('Creation transaction missing or unsuccessful')
    original = []
    for group in tx['meta']['innerInstructions']:
        for instruction in group['instructions']:
            if instruction.get('programId') != PROGRAM:
                continue
            raw = decode58(instruction['data'])
            if raw[:8] != discriminator('global:create_dynamic_fee_config') or len(raw) != 24:
                continue
            fields = dict(zip(['index', 'filter_period', 'decay_period', 'reduction_factor', 'dynamic_fee_control', 'max_volatility_accumulator'], struct.unpack('<HHHHII', raw[8:]), strict=True))
            address = instruction['accounts'][1]
            if address != CONFIGS[fields['index']]:
                raise ValueError('Unexpected creation config account')
            original.append({'address': address, 'fields': fields})
    if len(original) != 4:
        raise ValueError('Expected four create instructions')
    update = rpc('getTransaction', [UPDATE_SIGNATURE, {'encoding': 'jsonParsed', 'maxSupportedTransactionVersion': 1, 'commitment': 'finalized'}])
    update_tx = update['response']['result']
    if not update_tx or update_tx['meta']['err'] is not None:
        raise ValueError('Update transaction missing or unsuccessful')
    updated = []
    for group in update_tx['meta']['innerInstructions']:
        for instruction in group['instructions']:
            if instruction.get('programId') != PROGRAM:
                continue
            raw = decode58(instruction['data'])
            if raw[:8] != discriminator('global:update_dynamic_fee_config') or len(raw) != 22:
                continue
            address = instruction['accounts'][1]
            if address not in CONFIGS:
                raise ValueError('Unexpected updated config account')
            fields = dict(zip(['filter_period', 'decay_period', 'reduction_factor', 'dynamic_fee_control', 'max_volatility_accumulator'], struct.unpack('<HHHII', raw[8:]), strict=True))
            updated.append({'address': address, 'fields': fields})
    if len(updated) != 4:
        raise ValueError('Expected four update instructions')
    report = {'update_configs': updated, 'update_transaction_rpc': update, 'captured_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'rpc_url': RPC, 'cluster': 'mainnet-beta', 'source': SOURCE, 'layout': {'DynamicFeeConfig': '88 bytes; Anchor discriminator at 0, little-endian <HHHHII at 8', 'PoolState': '1544 bytes; Anchor discriminator at 0, packed DynamicFeeInfo little-endian <HHHII at 1096', 'CreateDynamicFeeConfig': 'Anchor discriminator then little-endian <HHHHII', 'UpdateDynamicFeeConfig': 'Anchor discriminator then little-endian <HHHII'}, 'scope': 'Current templates and two sample pools; creation values are not update dates and templates do not retroactively describe existing pools.', 'current_configs': current, 'sample_pools': pools, 'creation_configs': original, 'accounts_rpc': accounts, 'creation_transaction_rpc': transaction}
    print(json.dumps(report, indent=2))


if __name__ == '__main__':
    main()
