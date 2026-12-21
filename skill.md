---
name: raydium
description: "Use Raydium on Solana to build a branded launchpad for multiple creators, launch a tradable token, create a liquidity pool for an existing mint, manage positions and farms, or integrate swaps. Use for LaunchLab platform registration, graduation, creator fees, Burn & Earn, and debugging Raydium SDK or API integrations."
metadata:
  version: "1.1.0"
  last-verified: "2026-12-21"
---

# Raydium on Solana

## Choose the right workflow

If someone asks to “create a launchpad,” determine whether they want to host launches for other creators or launch one token. If they already have a mint, preserve it unless they explicitly want to issue a new token.

| Goal | Start here |
|---|---|
| Let creators launch tokens under a shared brand | [Register a LaunchLab platform](https://docs.raydium.io/products/launchlab/platforms.md#registering-a-platform) |
| Launch a new token with bonding-curve trading | [LaunchLab UI](https://docs.raydium.io/user-flows/creating-a-launchlab-token.md) or [TypeScript launch walkthrough](https://docs.raydium.io/user-flows/launch-token-launchlab.md) |
| Issue a mint and supply without opening a market | [SPL Token CLI](https://docs.raydium.io/solana-fundamentals/toolchain.md#spl-token-cli) |
| Open a market for an existing mint | [Choose a pool](https://docs.raydium.io/user-flows/choosing-a-pool-type.md) |
| Add to an existing pool or incentivize its LPs | [Manage liquidity](https://docs.raydium.io/user-flows/add-remove-liquidity.md) or [create a farm](https://docs.raydium.io/user-flows/create-farm.md) |
| Swap tokens or integrate quotes | [Swap walkthrough](https://docs.raydium.io/user-flows/swap.md) or [Trade API](https://docs.raydium.io/sdk-api/trade-api.md) |

## Build a branded launchpad for multiple creators

The operator provides the website, creator onboarding, token listings and wallet integration. LaunchLab enforces curve rules, executes trades and controls graduation through its configured migration authority.

1. **Identify the platform.** Get the cluster and platform admin public key. Derive the platform address from the LaunchLab program and admin with `getPdaPlatformId`. If a [PlatformConfig](https://docs.raydium.io/products/launchlab/platform-config.md) already exists, read it and check which fields the admin can update.
2. **Define the launch terms.** Confirm branding, quote mint, allowed global configurations, platform and creator fees, vesting and the CPMM fee configuration. Verify the fee, vesting and Fee Key destination wallets separately. For a new [LP split](https://docs.raydium.io/products/launchlab/tips-and-gotchas/lp-fee-distribution.md), set `creatorScale` to zero and check that `platformScale + burnScale = 1_000_000`.
3. **Register once.** Use `raydium.launchpad.createPlatformConfig` (`create_platform_config`). The platform admin signs and pays for account creation. Save `extInfo.platformId`. After confirmation, read the derived account and compare its owner, admin, wallets and configuration with the requested settings.
4. **Bind each launch.** Pass the verified platform address as `platformId` to `raydium.launchpad.createLaunchpad`. Omitting it can select the SDK default platform. Check the selected `GlobalConfig`, any required allow account and [curve rules](https://docs.raydium.io/products/launchlab/curve-rules.md). Stop if the configuration or launch parameters are disallowed.
5. **Verify attribution.** Read the [launch pool state](https://docs.raydium.io/products/launchlab/accounts.md). Match `platform_config` against the saved address and check `global_config`, the creator and both mints. A match establishes which platform handled the launch. Verify creator identity and listing eligibility separately.

## Launch a single token

Use the UI for a no-code launch. For an SDK launch, confirm name, symbol, metadata URI, supply, funding target, vesting and any optional first buy. Check the payer has SOL for account funding and network fees. The payer and fresh base mint sign `initialize_v2`. Verify the new mint, curve state and trading status before sharing a link. Graduation depends on meeting the funding target.

## Create or manage liquidity

Check both mint addresses, [Token-2022 eligibility](https://docs.raydium.io/reference/token-2022-support.md), existing pools, initial price, deposits and fee settings. Verify the resulting pool address, vault mints and position ownership.

- [CPMM](https://docs.raydium.io/user-flows/create-cpmm-pool.md) provides full-range liquidity. LP fees compound in reserves. For a separate creator fee, use a supporting SDK version with `creatorFeeOn` at creation and a nonzero configuration rate. The UI omits this option.
- [CLMM](https://docs.raydium.io/user-flows/create-clmm-pool.md) uses position NFTs. Choose a range, tick spacing and optional dynamic fees. A position earns trading fees while in range. Collect them separately.
- For [Farm v6](https://docs.raydium.io/products/farm-staking/overview.md), verify the staking mint, reward mints, budget and emission schedule. Check [claimable rewards](https://docs.raydium.io/user-flows/claim-rewards.md) separately from swap fees.

## Explain buyer costs and fee rights

Read the [fee comparison](https://docs.raydium.io/reference/fee-comparison.md#launchlab-specifics) alongside the actual launch or pool configuration. Identify the cluster and observation date when quoting rates.

- **Curve trades.** Include protocol, platform, creator and applicable referral fees. Separate token transfer fees and network costs.
- **Graduated pools.** The protocol share comes out of the trading fee. For a separate [CPMM creator fee](https://docs.raydium.io/products/cpmm/fees.md), check that the fee is enabled, the rate is nonzero and the fee side is correct. Verify the recorded pool creator. The launch creator is the default beneficiary unless the platform sets `platform_cp_creator` to another address.
- **Locked liquidity.** [Burn & Earn](https://docs.raydium.io/user-flows/burn-and-earn.md) permanently locks liquidity. For migrations after the 2026-08-17 upgrade, a nonzero locked share sends the Fee Key to `platform_nft_wallet`. Earlier migrations could issue a separate creator key. Check the [migration and current Fee Key holder](https://docs.raydium.io/user-flows/how-creator-fees-work.md) to determine who can claim LP fees. Burned LP carries no claim. Fee income depends on trading activity.

## Integrate swaps and verify transactions

Use the [TypeScript SDK](https://docs.raydium.io/sdk-api/typescript-sdk.md) for custom routing, the Trade API for server-built swaps, and [API v3](https://docs.raydium.io/sdk-api/rest-api.md) for reads. For the Trade API, pass the full successful compute response as `swapResponse` to the matching base-in or base-out builder. Refresh expired quotes.

- Match the RPC cluster, [program addresses](https://docs.raydium.io/reference/program-addresses.md), pinned SDK and [versioned IDL](https://docs.raydium.io/reference/idl/index.md). The platform and launch examples use SDK `0.2.88-alpha`. The [LaunchLab IDLs](https://docs.raydium.io/reference/idl/launchlab.md) from `2026-12-07` through `2026-12-21-2` share the same `create_platform_config` and `initialize_v2` instructions. Match the IDL to the transaction date.
- Keep raw token amounts in integer units. Refresh state, inspect instructions and signers, verify expected balance changes and simulate where possible. Resolve failures using the [program-specific error reference](https://docs.raydium.io/reference/error-codes.md).
- Never request private keys or seed phrases. Obtain explicit approval before signing or broadcasting. Explain permanent locks or burns before requesting approval. Verify confirmed account state before reporting success.
