/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/raydium_launchpad.json`.
 */
export type RaydiumLaunchpad = {
  "address": "LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj",
  "metadata": {
    "name": "raydiumLaunchpad",
    "version": "0.2.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "buyExactIn",
      "docs": [
        "Use the given amount of quote tokens to purchase base tokens.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `amount_in` - Amount of quote token to purchase",
        "* `minimum_amount_out` - Minimum amount of base token to receive (slippage protection)",
        "* `share_fee_rate` - Fee rate for the share",
        ""
      ],
      "discriminator": [
        250,
        234,
        13,
        123,
        213,
        156,
        19,
        236
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "The user performing the swap operation",
            "Must sign the transaction and pay for fees"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global configuration account containing protocol-wide settings",
            "Used to read protocol fee rates and curve type"
          ]
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform configuration account containing platform-wide settings",
            "Used to read platform fee rate"
          ]
        },
        {
          "name": "poolState",
          "docs": [
            "The pool state account where the swap will be performed",
            "Contains current pool parameters and balances"
          ],
          "writable": true
        },
        {
          "name": "userBaseToken",
          "docs": [
            "The user's token account for base tokens (tokens being bought)",
            "Will receive the output tokens after the swap"
          ],
          "writable": true
        },
        {
          "name": "userQuoteToken",
          "docs": [
            "The user's token account for quote tokens (tokens being sold)",
            "Will be debited for the input amount"
          ],
          "writable": true
        },
        {
          "name": "baseVault",
          "docs": [
            "The pool's vault for base tokens",
            "Will be debited to send tokens to the user"
          ],
          "writable": true
        },
        {
          "name": "quoteVault",
          "docs": [
            "The pool's vault for quote tokens",
            "Will receive the input tokens from the user"
          ],
          "writable": true
        },
        {
          "name": "baseTokenMint",
          "docs": [
            "The mint of the base token",
            "Used for transfer fee calculations if applicable"
          ]
        },
        {
          "name": "quoteTokenMint",
          "docs": [
            "The mint of the quote token",
            "Used for transfer fee calculations if applicable"
          ]
        },
        {
          "name": "baseTokenProgram",
          "docs": [
            "Token program owning the base token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "quoteTokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "amountIn",
          "type": "u64"
        },
        {
          "name": "minimumAmountOut",
          "type": "u64"
        },
        {
          "name": "shareFeeRate",
          "type": "u64"
        }
      ]
    },
    {
      "name": "buyExactOut",
      "docs": [
        "Use quote tokens to purchase the given amount of base tokens.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `amount_out` - Amount of base token to receive",
        "* `maximum_amount_in` - Maximum amount of quote token to purchase (slippage protection)",
        "* `share_fee_rate` - Fee rate for the share"
      ],
      "discriminator": [
        24,
        211,
        116,
        40,
        105,
        3,
        153,
        56
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "The user performing the swap operation",
            "Must sign the transaction and pay for fees"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global configuration account containing protocol-wide settings",
            "Used to read protocol fee rates and curve type"
          ]
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform configuration account containing platform-wide settings",
            "Used to read platform fee rate"
          ]
        },
        {
          "name": "poolState",
          "docs": [
            "The pool state account where the swap will be performed",
            "Contains current pool parameters and balances"
          ],
          "writable": true
        },
        {
          "name": "userBaseToken",
          "docs": [
            "The user's token account for base tokens (tokens being bought)",
            "Will receive the output tokens after the swap"
          ],
          "writable": true
        },
        {
          "name": "userQuoteToken",
          "docs": [
            "The user's token account for quote tokens (tokens being sold)",
            "Will be debited for the input amount"
          ],
          "writable": true
        },
        {
          "name": "baseVault",
          "docs": [
            "The pool's vault for base tokens",
            "Will be debited to send tokens to the user"
          ],
          "writable": true
        },
        {
          "name": "quoteVault",
          "docs": [
            "The pool's vault for quote tokens",
            "Will receive the input tokens from the user"
          ],
          "writable": true
        },
        {
          "name": "baseTokenMint",
          "docs": [
            "The mint of the base token",
            "Used for transfer fee calculations if applicable"
          ]
        },
        {
          "name": "quoteTokenMint",
          "docs": [
            "The mint of the quote token",
            "Used for transfer fee calculations if applicable"
          ]
        },
        {
          "name": "baseTokenProgram",
          "docs": [
            "Token program owning the base token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "quoteTokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "amountOut",
          "type": "u64"
        },
        {
          "name": "maximumAmountIn",
          "type": "u64"
        },
        {
          "name": "shareFeeRate",
          "type": "u64"
        }
      ]
    },
    {
      "name": "claimCreatorFee",
      "docs": [
        "Claim the fee from the exclusive creator fee vault.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        26,
        97,
        138,
        203,
        132,
        171,
        141,
        252
      ],
      "accounts": [
        {
          "name": "creator",
          "docs": [
            "The pool creator"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "feeVaultAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  111,
                  114,
                  95,
                  102,
                  101,
                  101,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "creatorFeeVault",
          "docs": [
            "The creator fee vault, current address:",
            "[CREATOR_FEE_VAULT_SEED, creator, quote_mint].",
            "The legacy address [creator, quote_mint] is not support for now."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  111,
                  114,
                  95,
                  102,
                  101,
                  101,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "creator"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "recipientTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "creator"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint for the quote token"
          ]
        },
        {
          "name": "tokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "docs": [
            "Required for associated token program"
          ],
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": []
    },
    {
      "name": "claimPlatformFee",
      "docs": [
        "Claim platform fee",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        156,
        39,
        208,
        135,
        76,
        237,
        61,
        72
      ],
      "accounts": [
        {
          "name": "platformFeeWallet",
          "docs": [
            "Only the wallet stored in platform_config can collect platform fees"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault and mint operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Account that stores the pool's state and parameters",
            "PDA generated using POOL_SEED and both token mints"
          ],
          "writable": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config account"
          ]
        },
        {
          "name": "quoteVault",
          "writable": true
        },
        {
          "name": "recipientTokenAccount",
          "docs": [
            "The address that receives the collected quote token fees"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "platformFeeWallet"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint of quote token vault"
          ]
        },
        {
          "name": "tokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "docs": [
            "Required for associated token program"
          ],
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": []
    },
    {
      "name": "claimPlatformFeeFromVault",
      "docs": [
        "Claim the fee from the exclusive platform fee vault.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        117,
        241,
        198,
        168,
        248,
        218,
        80,
        29
      ],
      "accounts": [
        {
          "name": "platformFeeWallet",
          "docs": [
            "Only the wallet stored in platform_config can collect platform fees"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "feeVaultAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  102,
                  101,
                  101,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config account"
          ]
        },
        {
          "name": "platformFeeVault",
          "docs": [
            "The platform fee vault, current address:",
            "[PLATFORM_FEE_VAULT_SEED, platform_config, quote_mint].",
            "The legacy address [platform_config, quote_mint] is not support for mow."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  102,
                  101,
                  101,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "platformConfig"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "recipientTokenAccount",
          "docs": [
            "The address that receives the collected quote token fees"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "platformFeeWallet"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint of quote token vault"
          ]
        },
        {
          "name": "tokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "docs": [
            "Required for associated token program"
          ],
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": []
    },
    {
      "name": "claimVestedToken",
      "docs": [
        "Claim vested token",
        "# Arguments"
      ],
      "discriminator": [
        49,
        33,
        104,
        30,
        189,
        157,
        79,
        35
      ],
      "accounts": [
        {
          "name": "beneficiary",
          "docs": [
            "The beneficiary of the vesting account"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault and mint operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Account that stores the pool's state and parameters",
            "PDA generated using POOL_SEED and both token mints"
          ],
          "writable": true
        },
        {
          "name": "vestingRecord",
          "docs": [
            "The vesting record account"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  101,
                  115,
                  116,
                  105,
                  110,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "beneficiary"
              }
            ]
          }
        },
        {
          "name": "baseVault",
          "docs": [
            "The pool's vault for base tokens",
            "Will be debited to send tokens to the user"
          ],
          "writable": true
        },
        {
          "name": "userBaseToken",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "beneficiary"
              },
              {
                "kind": "account",
                "path": "baseTokenProgram"
              },
              {
                "kind": "account",
                "path": "baseTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "baseTokenMint",
          "docs": [
            "The mint for the base token (token being sold)",
            "Created in this instruction with specified decimals"
          ]
        },
        {
          "name": "baseTokenProgram",
          "docs": [
            "SPL Token program or Token-2022 program for the base token",
            "Bound to the base mint's owner via `base_token_mint.mint::token_program`"
          ]
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "docs": [
            "Required for associated token program"
          ],
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": []
    },
    {
      "name": "closePlatformAllowConfig",
      "docs": [
        "Stop allowing the global config to be used to create pools with the platform config",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        82,
        205,
        36,
        216,
        16,
        6,
        240,
        215
      ],
      "accounts": [
        {
          "name": "platformAdmin",
          "docs": [
            "The owner of the platform config, it receives the rent of the closed account"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config the global config was allowed for"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "platformAdmin"
              }
            ]
          }
        },
        {
          "name": "globalConfig",
          "docs": [
            "The global config the platform no longer allows"
          ]
        },
        {
          "name": "platformAllowConfig",
          "docs": [
            "The account that records the allowed global config"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  97,
                  108,
                  108,
                  111,
                  119,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "platformConfig"
              },
              {
                "kind": "account",
                "path": "globalConfig"
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "closePlatformCurveRule",
      "docs": [
        "Close the launch param rule of the global config, the platform then no longer",
        "restricts the launch params of the global config",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        194,
        114,
        82,
        45,
        136,
        88,
        169,
        159
      ],
      "accounts": [
        {
          "name": "curveRuleAuthority",
          "docs": [
            "The curve rule manager of the platform config or the platform admin itself,",
            "it receives the rent of the closed account, see PlatformConfig::curve_rule_manager"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config the rule belongs to, it can only be managed by the dedicated",
            "curve rule manager wallet or by the platform admin"
          ]
        },
        {
          "name": "globalConfig",
          "docs": [
            "The global config the rule applies to"
          ]
        },
        {
          "name": "platformCurveRule",
          "docs": [
            "The launch param rule to be closed"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  99,
                  117,
                  114,
                  118,
                  101,
                  95,
                  114,
                  117,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "platformConfig"
              },
              {
                "kind": "account",
                "path": "globalConfig"
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "collectExcessLamports",
      "docs": [
        "Collect excess lamports, including the token accounts and mints owned by the",
        "program authorities and the program pda accounts.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        28,
        189,
        19,
        40,
        164,
        176,
        118,
        17
      ],
      "accounts": [
        {
          "name": "collectLamportsWallet",
          "docs": [
            "Only admin or collect_lamports can collect lamports"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "authority",
          "docs": [
            "authority, the platform fee vault authority or the creator fee vault authority"
          ]
        },
        {
          "name": "tokenProgram",
          "docs": [
            "The SPL program to perform token transfers"
          ],
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "tokenProgram2022",
          "docs": [
            "The SPL program 2022 to perform token transfers"
          ],
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        }
      ],
      "args": []
    },
    {
      "name": "collectFee",
      "docs": [
        "Collects accumulated fees from the pool",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        60,
        173,
        247,
        103,
        4,
        93,
        130,
        48
      ],
      "accounts": [
        {
          "name": "owner",
          "docs": [
            "Only protocol_fee_owner saved in global_config can collect protocol fee now"
          ],
          "signer": true
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Pool state stores accumulated protocol fee amount"
          ],
          "writable": true
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global config account stores owner"
          ]
        },
        {
          "name": "quoteVault",
          "docs": [
            "The address that holds pool tokens for quote token"
          ],
          "writable": true
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint of quote token vault"
          ]
        },
        {
          "name": "recipientTokenAccount",
          "docs": [
            "The address that receives the collected quote token fees"
          ],
          "writable": true
        },
        {
          "name": "tokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        }
      ],
      "args": []
    },
    {
      "name": "collectMigrateFee",
      "docs": [
        "Collects  migrate fees from the pool",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        255,
        186,
        150,
        223,
        235,
        118,
        201,
        186
      ],
      "accounts": [
        {
          "name": "owner",
          "docs": [
            "Only migrate_fee_owner saved in global_config can collect migrate fee now"
          ],
          "signer": true
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Pool state stores accumulated protocol fee amount"
          ],
          "writable": true
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global config account stores owner"
          ]
        },
        {
          "name": "quoteVault",
          "docs": [
            "The address that holds pool tokens for quote token"
          ],
          "writable": true
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint of quote token vault"
          ]
        },
        {
          "name": "recipientTokenAccount",
          "docs": [
            "The address that receives the collected quote token fees"
          ],
          "writable": true
        },
        {
          "name": "tokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        }
      ],
      "args": []
    },
    {
      "name": "createConfig",
      "docs": [
        "Creates a new configuration",
        "# Arguments",
        "",
        "* `ctx` - The accounts needed by instruction",
        "* `curve_type` - The type of bonding curve (0: ConstantProduct)",
        "* `index` - The index of config, there may be multiple config with the same curve type.",
        "* `trade_fee_rate` - Trade fee rate, must be less than RATE_DENOMINATOR_VALUE",
        ""
      ],
      "discriminator": [
        201,
        207,
        243,
        114,
        75,
        111,
        47,
        189
      ],
      "accounts": [
        {
          "name": "owner",
          "docs": [
            "The protocol owner/admin account",
            "Must match the predefined admin address or the create config authority",
            "Has authority to create and modify protocol configurations"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global configuration account that stores protocol-wide settings",
            "PDA generated using GLOBAL_CONFIG_SEED, quote token mint, and curve type",
            "Stores fee rates and protocol parameters"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "quoteTokenMint"
              },
              {
                "kind": "arg",
                "path": "curveType"
              },
              {
                "kind": "arg",
                "path": "index"
              }
            ]
          }
        },
        {
          "name": "quoteTokenMint",
          "docs": [
            "The mint address of the quote token (token used for buying)",
            "This will be the standard token used for all pools with this config",
            "May be owned by either the SPL Token program or the Token-2022 program"
          ]
        },
        {
          "name": "protocolFeeOwner",
          "docs": [
            "Account that will receive protocol fees"
          ]
        },
        {
          "name": "migrateFeeOwner",
          "docs": [
            "Account that will receive migrate fees"
          ]
        },
        {
          "name": "migrateToAmmWallet",
          "docs": [
            "The control wallet address for migrating to amm"
          ]
        },
        {
          "name": "migrateToCpswapWallet",
          "docs": [
            "The control wallet address for migrating to cpswap"
          ]
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "curveType",
          "type": "u8"
        },
        {
          "name": "index",
          "type": "u16"
        },
        {
          "name": "migrateFee",
          "type": "u64"
        },
        {
          "name": "tradeFeeRate",
          "type": "u64"
        }
      ]
    },
    {
      "name": "createPlatformAllowConfig",
      "docs": [
        "Allow the global config to be used to create pools with the platform config,",
        "it takes effect only when platform_config.restrict_global_config is 1",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        69,
        71,
        168,
        7,
        214,
        250,
        107,
        102
      ],
      "accounts": [
        {
          "name": "platformAdmin",
          "docs": [
            "The owner of the platform config, it pays for the initialization costs"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config the global config is allowed for"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "platformAdmin"
              }
            ]
          }
        },
        {
          "name": "globalConfig",
          "docs": [
            "The global config the platform allows to create pools with"
          ]
        },
        {
          "name": "platformAllowConfig",
          "docs": [
            "The account that records the allowed global config"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  97,
                  108,
                  108,
                  111,
                  119,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "platformConfig"
              },
              {
                "kind": "account",
                "path": "globalConfig"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "createPlatformConfig",
      "docs": [
        "Create platform config account",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "# Fields",
        "* `fee_rate` - Fee rate of the platform",
        "* `name` - Name of the platform",
        "* `web` - Website of the platform",
        "* `img` - Image link of the platform",
        ""
      ],
      "discriminator": [
        176,
        90,
        196,
        175,
        253,
        113,
        220,
        20
      ],
      "accounts": [
        {
          "name": "platformAdmin",
          "docs": [
            "The account paying for the initialization costs"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "platformFeeWallet"
        },
        {
          "name": "platformNftWallet"
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config account"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "platformAdmin"
              }
            ]
          }
        },
        {
          "name": "cpswapConfig"
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "transferFeeExtensionAuthority"
        },
        {
          "name": "platformVestingWallet"
        }
      ],
      "args": [
        {
          "name": "platformParams",
          "type": {
            "defined": {
              "name": "platformParams"
            }
          }
        }
      ]
    },
    {
      "name": "createPlatformCurveRule",
      "docs": [
        "Create an empty launch param rule for the global config, the check groups are",
        "added with the `update_platform_curve_rule` instruction. It is signed by the",
        "curve rule manager wallet or by the platform admin.",
        "It takes effect only when platform_config.restrict_curve_param is 1",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        148,
        71,
        180,
        136,
        122,
        144,
        59,
        21
      ],
      "accounts": [
        {
          "name": "curveRuleAuthority",
          "docs": [
            "The curve rule manager of the platform config or the platform admin itself,",
            "it pays for the initialization costs, see PlatformConfig::curve_rule_manager"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config the rule belongs to, it can only be managed by the dedicated",
            "curve rule manager wallet or by the platform admin"
          ]
        },
        {
          "name": "globalConfig",
          "docs": [
            "The global config the rule applies to"
          ]
        },
        {
          "name": "platformCurveRule",
          "docs": [
            "The account that records the launch param check groups of the global config"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  99,
                  117,
                  114,
                  118,
                  101,
                  95,
                  114,
                  117,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "platformConfig"
              },
              {
                "kind": "account",
                "path": "globalConfig"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "createPlatformVestingAccount",
      "docs": [
        "Create vesting account",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `share` - The share amount of base token to be vested",
        ""
      ],
      "discriminator": [
        146,
        71,
        173,
        69,
        98,
        19,
        15,
        106
      ],
      "accounts": [
        {
          "name": "platformVestingWallet",
          "docs": [
            "The account paying for the initialization costs",
            "This can be any account with sufficient SOL to cover the transaction"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "beneficiary",
          "docs": [
            "The beneficiary is used to receive the allocated linear release of tokens.",
            "Once this account is set, it cannot be modified, so please ensure the validity of this account,",
            "otherwise, the unlocked tokens will not be claimable."
          ],
          "writable": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform config account to be changed"
          ]
        },
        {
          "name": "poolState",
          "docs": [
            "The pool state account"
          ],
          "writable": true
        },
        {
          "name": "platformVestingRecord",
          "docs": [
            "The vesting record account"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  101,
                  115,
                  116,
                  105,
                  110,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "beneficiary"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "createVestingAccount",
      "docs": [
        "Create vesting account",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `share` - The share amount of base token to be vested",
        ""
      ],
      "discriminator": [
        129,
        178,
        2,
        13,
        217,
        172,
        230,
        218
      ],
      "accounts": [
        {
          "name": "creator",
          "docs": [
            "The account paying for the initialization costs",
            "This can be any account with sufficient SOL to cover the transaction"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "beneficiary",
          "docs": [
            "The beneficiary is used to receive the allocated linear release of tokens.",
            "Once this account is set, it cannot be modified, so please ensure the validity of this account,",
            "otherwise, the unlocked tokens will not be claimable."
          ],
          "writable": true
        },
        {
          "name": "poolState",
          "docs": [
            "The pool state account"
          ],
          "writable": true
        },
        {
          "name": "vestingRecord",
          "docs": [
            "The vesting record account"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  101,
                  115,
                  116,
                  105,
                  110,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "beneficiary"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "shareAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "initialize",
      "docs": [
        "Deprecated, it always fails with `NotApproved`, use `initialize_v2`",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts containing pool and token information",
        ""
      ],
      "discriminator": [
        175,
        175,
        109,
        31,
        13,
        152,
        155,
        237
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "The account paying for the initialization costs",
            "This can be any account with sufficient SOL to cover the transaction"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "creator"
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global configuration account containing protocol-wide settings",
            "Includes settings like quote token mint and fee parameters"
          ]
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform configuration account containing platform info",
            "Includes settings like the fee_rate, name, web, img of the platform"
          ]
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault and mint operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Account that stores the pool's state and parameters",
            "PDA generated using POOL_SEED and both token mints"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "baseMint"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "baseMint",
          "docs": [
            "The mint for the base token (token being sold)",
            "Created in this instruction with specified decimals"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint for the quote token (token used to buy)",
            "Must match the quote_mint specified in global config"
          ]
        },
        {
          "name": "baseVault",
          "docs": [
            "Token account that holds the pool's base tokens",
            "PDA generated using POOL_VAULT_SEED"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "baseMint"
              }
            ]
          }
        },
        {
          "name": "quoteVault",
          "docs": [
            "Token account that holds the pool's quote tokens",
            "PDA generated using POOL_VAULT_SEED"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "metadataAccount",
          "docs": [
            "Account to store the base token's metadata",
            "Created using Metaplex metadata program"
          ],
          "writable": true
        },
        {
          "name": "baseTokenProgram",
          "docs": [
            "SPL Token program for the base token",
            "Must be the standard Token program"
          ],
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "quoteTokenProgram",
          "docs": [
            "SPL Token program for the quote token"
          ],
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "metadataProgram",
          "docs": [
            "Metaplex Token Metadata program",
            "Used to create metadata for the base token"
          ],
          "address": "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rentProgram",
          "docs": [
            "Required for rent exempt calculations"
          ],
          "address": "SysvarRent111111111111111111111111111111111"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "baseMintParam",
          "type": {
            "defined": {
              "name": "mintParams"
            }
          }
        },
        {
          "name": "curveParam",
          "type": {
            "defined": {
              "name": "curveParams"
            }
          }
        },
        {
          "name": "vestingParam",
          "type": {
            "defined": {
              "name": "vestingParams"
            }
          }
        }
      ]
    },
    {
      "name": "initializeV2",
      "docs": [
        "Initializes a new trading pool,",
        "pool created by this instruction must be migrated to cpswap after fundraising ends, i.e., curve_param.migrate_type = 1",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts containing pool and token information",
        ""
      ],
      "discriminator": [
        67,
        153,
        175,
        39,
        218,
        16,
        38,
        32
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "The account paying for the initialization costs",
            "This can be any account with sufficient SOL to cover the transaction"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "creator"
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global configuration account containing protocol-wide settings",
            "Includes settings like quote token mint and fee parameters"
          ]
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform configuration account containing platform info",
            "Includes settings like the fee_rate, name, web, img of the platform"
          ]
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault and mint operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Account that stores the pool's state and parameters",
            "PDA generated using POOL_SEED and both token mints"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "baseMint"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "baseMint",
          "docs": [
            "The mint for the base token (token being sold)",
            "Created in this instruction with specified decimals"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint for the quote token (token used to buy)",
            "Must match the quote_mint specified in global config"
          ]
        },
        {
          "name": "baseVault",
          "docs": [
            "Token account that holds the pool's base tokens",
            "PDA generated using POOL_VAULT_SEED"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "baseMint"
              }
            ]
          }
        },
        {
          "name": "quoteVault",
          "docs": [
            "Token account that holds the pool's quote tokens",
            "PDA generated using POOL_VAULT_SEED"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "metadataAccount",
          "docs": [
            "Account to store the base token's metadata",
            "Created using Metaplex metadata program"
          ],
          "writable": true
        },
        {
          "name": "baseTokenProgram",
          "docs": [
            "SPL Token program for the base token",
            "Must be the standard Token program"
          ],
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "quoteTokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "metadataProgram",
          "docs": [
            "Metaplex Token Metadata program",
            "Used to create metadata for the base token"
          ],
          "address": "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rentProgram",
          "docs": [
            "Required for rent exempt calculations"
          ],
          "address": "SysvarRent111111111111111111111111111111111"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "baseMintParam",
          "type": {
            "defined": {
              "name": "mintParams"
            }
          }
        },
        {
          "name": "curveParam",
          "type": {
            "defined": {
              "name": "curveParams"
            }
          }
        },
        {
          "name": "vestingParam",
          "type": {
            "defined": {
              "name": "vestingParams"
            }
          }
        },
        {
          "name": "ammFeeOn",
          "type": {
            "defined": {
              "name": "ammCreatorFeeOn"
            }
          }
        }
      ]
    },
    {
      "name": "initializeWithToken2022",
      "docs": [
        "Initializes a new trading pool with base token belongs to spl-token-2022,",
        "pool created by this instruction must be migrated to cpswap after fundraising ends, i.e., curve_param.migrate_type = 1",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts containing pool and token information",
        ""
      ],
      "discriminator": [
        37,
        190,
        126,
        222,
        44,
        154,
        171,
        17
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "The account paying for the initialization costs",
            "This can be any account with sufficient SOL to cover the transaction"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "creator"
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global configuration account containing protocol-wide settings",
            "Includes settings like quote token mint and fee parameters"
          ]
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform configuration account containing platform info",
            "Includes settings like the fee_rate, name, web, img of the platform"
          ]
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault and mint operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Account that stores the pool's state and parameters",
            "PDA generated using POOL_SEED and both token mints"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "baseMint"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "baseMint",
          "docs": [
            "The mint for the base token (token being sold)",
            "Created in this instruction with specified decimals"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint for the quote token (token used to buy)",
            "Must match the quote_mint specified in global config"
          ]
        },
        {
          "name": "baseVault",
          "docs": [
            "Token account that holds the pool's base tokens",
            "PDA generated using POOL_VAULT_SEED"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "baseMint"
              }
            ]
          }
        },
        {
          "name": "quoteVault",
          "docs": [
            "Token account that holds the pool's quote tokens",
            "PDA generated using POOL_VAULT_SEED"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "poolState"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "baseTokenProgram",
          "docs": [
            "SPL Token program for the base token"
          ],
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "quoteTokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "baseMintParam",
          "type": {
            "defined": {
              "name": "mintParams"
            }
          }
        },
        {
          "name": "curveParam",
          "type": {
            "defined": {
              "name": "curveParams"
            }
          }
        },
        {
          "name": "vestingParam",
          "type": {
            "defined": {
              "name": "vestingParams"
            }
          }
        },
        {
          "name": "ammFeeOn",
          "type": {
            "defined": {
              "name": "ammCreatorFeeOn"
            }
          }
        },
        {
          "name": "transferFeeExtensionParam",
          "type": {
            "option": {
              "defined": {
                "name": "transferFeeExtensionParams"
              }
            }
          }
        }
      ]
    },
    {
      "name": "migrateFeeVault",
      "docs": [
        "Move the whole balance of a legacy fee vault to its new address and close it.",
        "The new vault is created with the admin as payer when it does not exist yet.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        152,
        164,
        119,
        240,
        213,
        235,
        252,
        21
      ],
      "accounts": [
        {
          "name": "admin",
          "docs": [
            "Either the fee vault migration admin or the launchpad admin can migrate",
            "fee vaults; the launchpad admin check is what makes the instruction",
            "testable on the test validator."
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "feeOwner",
          "docs": [
            "vault addresses are checked in the handler"
          ]
        },
        {
          "name": "feeVaultAuthority",
          "docs": [
            "checked in the handler"
          ]
        },
        {
          "name": "oldFeeVault",
          "docs": [
            "The legacy fee vault, derived from [fee_owner, quote_mint]"
          ],
          "writable": true
        },
        {
          "name": "newFeeVault",
          "docs": [
            "created here with the admin as payer when it does not exist yet"
          ],
          "writable": true
        },
        {
          "name": "quoteMint",
          "docs": [
            "The quote mint of the fee vaults, writable when its withheld fees are",
            "harvested to the mint pool"
          ],
          "writable": true
        },
        {
          "name": "tokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required to create the new fee vault"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "migrateToAmm",
      "docs": [
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        207,
        82,
        192,
        145,
        254,
        207,
        145,
        223
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "Only migrate_to_amm_wallet can migrate to cpswap pool",
            "This signer must match the migrate_to_amm_wallet saved in global_config"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "baseMint",
          "docs": [
            "The mint for the base token (token being sold)"
          ]
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint for the quote token (token used to buy)"
          ]
        },
        {
          "name": "market",
          "docs": [
            "Account created and asigned to openbook_program but not been initialized"
          ],
          "writable": true
        },
        {
          "name": "ammProgram",
          "address": "675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8"
        },
        {
          "name": "ammPool",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "ammProgram"
              },
              {
                "kind": "account",
                "path": "market"
              },
              {
                "kind": "const",
                "value": [
                  97,
                  109,
                  109,
                  95,
                  97,
                  115,
                  115,
                  111,
                  99,
                  105,
                  97,
                  116,
                  101,
                  100,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "ammProgram"
            }
          }
        },
        {
          "name": "ammAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  109,
                  109,
                  32,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "ammProgram"
            }
          }
        },
        {
          "name": "ammLpMint",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "ammProgram"
              },
              {
                "kind": "account",
                "path": "market"
              },
              {
                "kind": "const",
                "value": [
                  108,
                  112,
                  95,
                  109,
                  105,
                  110,
                  116,
                  95,
                  97,
                  115,
                  115,
                  111,
                  99,
                  105,
                  97,
                  116,
                  101,
                  100,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "ammProgram"
            }
          }
        },
        {
          "name": "ammBaseVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "ammProgram"
              },
              {
                "kind": "account",
                "path": "market"
              },
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  105,
                  110,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  115,
                  115,
                  111,
                  99,
                  105,
                  97,
                  116,
                  101,
                  100,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "ammProgram"
            }
          }
        },
        {
          "name": "ammQuoteVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "ammProgram"
              },
              {
                "kind": "account",
                "path": "market"
              },
              {
                "kind": "const",
                "value": [
                  112,
                  99,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  115,
                  115,
                  111,
                  99,
                  105,
                  97,
                  116,
                  101,
                  100,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "ammProgram"
            }
          }
        },
        {
          "name": "ammTargetOrders",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "ammProgram"
              },
              {
                "kind": "account",
                "path": "market"
              },
              {
                "kind": "const",
                "value": [
                  116,
                  97,
                  114,
                  103,
                  101,
                  116,
                  95,
                  97,
                  115,
                  115,
                  111,
                  99,
                  105,
                  97,
                  116,
                  101,
                  100,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "ammProgram"
            }
          }
        },
        {
          "name": "ammConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  109,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103,
                  95,
                  97,
                  99,
                  99,
                  111,
                  117,
                  110,
                  116,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "ammProgram"
            }
          }
        },
        {
          "name": "ammCreateFeeDestination",
          "writable": true
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault operations",
            "Generated using AUTH_SEED"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Account that stores the pool's state and parameters",
            "PDA generated using POOL_SEED and both token mints"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "baseMint"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global config account stores owner"
          ]
        },
        {
          "name": "baseVault",
          "docs": [
            "The pool's vault for base tokens",
            "Will be fully drained during migration"
          ],
          "writable": true
        },
        {
          "name": "quoteVault",
          "docs": [
            "The pool's vault for quote tokens",
            "Will be fully drained during migration"
          ],
          "writable": true
        },
        {
          "name": "poolLpToken",
          "writable": true
        },
        {
          "name": "splTokenProgram",
          "docs": [
            "SPL Token program for the base token",
            "Must be the standard Token program"
          ],
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "docs": [
            "Program to create an ATA for receiving fee NFT"
          ],
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rentProgram",
          "docs": [
            "Required for rent exempt calculations"
          ],
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "migrateToCpswap",
      "docs": [
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        ""
      ],
      "discriminator": [
        136,
        92,
        200,
        103,
        28,
        218,
        144,
        140
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "Only migrate_to_cpswap_wallet can migrate to cpswap pool",
            "This signer must match the migrate_to_cpswap_wallet saved in global_config"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "baseMint",
          "docs": [
            "The mint for the base token (token being sold)",
            "May be owned by either token program, the instruction picks the matching one"
          ],
          "writable": true
        },
        {
          "name": "quoteMint",
          "docs": [
            "The mint for the quote token (token used to buy)",
            "May be owned by either token program, the instruction picks the matching one"
          ]
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform configuration account containing platform-wide settings",
            "Used to read platform fee rate"
          ]
        },
        {
          "name": "cpswapProgram",
          "address": "CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C"
        },
        {
          "name": "cpswapPool",
          "docs": [
            "PDA account:",
            "seeds = [",
            "b\"pool\",",
            "cpswap_config.key().as_ref(),",
            "token_0_mint.key().as_ref(),",
            "token_1_mint.key().as_ref(),",
            "],",
            "seeds::program = cpswap_program,",
            "",
            "Or random account: must be signed by cli"
          ],
          "writable": true
        },
        {
          "name": "cpswapAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  110,
                  100,
                  95,
                  108,
                  112,
                  95,
                  109,
                  105,
                  110,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "cpswapProgram"
            }
          }
        },
        {
          "name": "cpswapLpMint",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  108,
                  112,
                  95,
                  109,
                  105,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "cpswapPool"
              }
            ],
            "program": {
              "kind": "account",
              "path": "cpswapProgram"
            }
          }
        },
        {
          "name": "cpswapBaseVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "cpswapPool"
              },
              {
                "kind": "account",
                "path": "baseMint"
              }
            ],
            "program": {
              "kind": "account",
              "path": "cpswapProgram"
            }
          }
        },
        {
          "name": "cpswapQuoteVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108,
                  95,
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "cpswapPool"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ],
            "program": {
              "kind": "account",
              "path": "cpswapProgram"
            }
          }
        },
        {
          "name": "cpswapConfig"
        },
        {
          "name": "cpswapCreatePoolFee",
          "writable": true
        },
        {
          "name": "cpswapObservation",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  111,
                  98,
                  115,
                  101,
                  114,
                  118,
                  97,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "cpswapPool"
              }
            ],
            "program": {
              "kind": "account",
              "path": "cpswapProgram"
            }
          }
        },
        {
          "name": "lockProgram",
          "address": "LockrWmn6K5twhz3y9w1dQERbmgSaRkfnTeTKbpofwE"
        },
        {
          "name": "lockAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  111,
                  99,
                  107,
                  95,
                  99,
                  112,
                  95,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ],
            "program": {
              "kind": "account",
              "path": "lockProgram"
            }
          }
        },
        {
          "name": "lockLpVault",
          "writable": true
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault operations",
            "Generated using AUTH_SEED"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "poolState",
          "docs": [
            "Account that stores the pool's state and parameters",
            "PDA generated using POOL_SEED and both token mints"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "baseMint"
              },
              {
                "kind": "account",
                "path": "quoteMint"
              }
            ]
          }
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global config account stores owner"
          ]
        },
        {
          "name": "baseVault",
          "docs": [
            "The pool's vault for base tokens",
            "Will be fully drained during migration"
          ],
          "writable": true
        },
        {
          "name": "quoteVault",
          "docs": [
            "The pool's vault for quote tokens",
            "Will be fully drained during migration"
          ],
          "writable": true
        },
        {
          "name": "poolLpToken",
          "writable": true
        },
        {
          "name": "tokenProgram",
          "docs": [
            "The legacy SPL Token program.",
            "Always required: the cpswap lp mint and the locked liquidity fee NFT live on it, and it",
            "serves the base or quote token whenever that mint is a legacy mint."
          ],
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "tokenProgram2022",
          "docs": [
            "The Token-2022 program, serving the base or quote token when that mint is a",
            "Token-2022 mint. Always required, even when neither mint uses it."
          ],
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "associatedTokenProgram",
          "docs": [
            "Program to create an ATA for receiving fee NFT"
          ],
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required for account creation"
          ],
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rentProgram",
          "docs": [
            "Required for rent exempt calculations"
          ],
          "address": "SysvarRent111111111111111111111111111111111"
        },
        {
          "name": "metadataProgram",
          "docs": [
            "Program to create NFT metadata accunt"
          ],
          "address": "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
        }
      ],
      "args": []
    },
    {
      "name": "removePlatformCurveRule",
      "docs": [
        "Remove one check group of the launch param rule",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `group_id` - The id of the group to remove",
        ""
      ],
      "discriminator": [
        236,
        77,
        154,
        138,
        32,
        145,
        127,
        219
      ],
      "accounts": [
        {
          "name": "curveRuleAuthority",
          "docs": [
            "The curve rule manager of the platform config or the platform admin itself,",
            "it receives the rent the account shrinks by,",
            "see PlatformConfig::curve_rule_manager"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config the rule belongs to, it can only be managed by the dedicated",
            "curve rule manager wallet or by the platform admin"
          ]
        },
        {
          "name": "globalConfig",
          "docs": [
            "The global config the rule applies to"
          ]
        },
        {
          "name": "platformCurveRule",
          "docs": [
            "The launch param rule to be changed"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  99,
                  117,
                  114,
                  118,
                  101,
                  95,
                  114,
                  117,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "platformConfig"
              },
              {
                "kind": "account",
                "path": "globalConfig"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required to settle the rent of the resized account"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "groupId",
          "type": "u16"
        }
      ]
    },
    {
      "name": "sellExactIn",
      "docs": [
        "Use the given amount of base tokens to sell for quote tokens.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `amount_in` - Amount of base token to sell",
        "* `minimum_amount_out` - Minimum amount of quote token to receive (slippage protection)",
        "* `share_fee_rate` - Fee rate for the share",
        ""
      ],
      "discriminator": [
        149,
        39,
        222,
        155,
        211,
        124,
        152,
        26
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "The user performing the swap operation",
            "Must sign the transaction and pay for fees"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global configuration account containing protocol-wide settings",
            "Used to read protocol fee rates and curve type"
          ]
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform configuration account containing platform-wide settings",
            "Used to read platform fee rate"
          ]
        },
        {
          "name": "poolState",
          "docs": [
            "The pool state account where the swap will be performed",
            "Contains current pool parameters and balances"
          ],
          "writable": true
        },
        {
          "name": "userBaseToken",
          "docs": [
            "The user's token account for base tokens (tokens being bought)",
            "Will receive the output tokens after the swap"
          ],
          "writable": true
        },
        {
          "name": "userQuoteToken",
          "docs": [
            "The user's token account for quote tokens (tokens being sold)",
            "Will be debited for the input amount"
          ],
          "writable": true
        },
        {
          "name": "baseVault",
          "docs": [
            "The pool's vault for base tokens",
            "Will be debited to send tokens to the user"
          ],
          "writable": true
        },
        {
          "name": "quoteVault",
          "docs": [
            "The pool's vault for quote tokens",
            "Will receive the input tokens from the user"
          ],
          "writable": true
        },
        {
          "name": "baseTokenMint",
          "docs": [
            "The mint of the base token",
            "Used for transfer fee calculations if applicable"
          ]
        },
        {
          "name": "quoteTokenMint",
          "docs": [
            "The mint of the quote token",
            "Used for transfer fee calculations if applicable"
          ]
        },
        {
          "name": "baseTokenProgram",
          "docs": [
            "Token program owning the base token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "quoteTokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "amountIn",
          "type": "u64"
        },
        {
          "name": "minimumAmountOut",
          "type": "u64"
        },
        {
          "name": "shareFeeRate",
          "type": "u64"
        }
      ]
    },
    {
      "name": "sellExactOut",
      "docs": [
        "Sell base tokens for the given amount of quote tokens.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `amount_out` - Amount of quote token to receive",
        "* `maximum_amount_in` - Maximum amount of base token to purchase (slippage protection)",
        "* `share_fee_rate` - Fee rate for the share",
        ""
      ],
      "discriminator": [
        95,
        200,
        71,
        34,
        8,
        9,
        11,
        166
      ],
      "accounts": [
        {
          "name": "payer",
          "docs": [
            "The user performing the swap operation",
            "Must sign the transaction and pay for fees"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "authority",
          "docs": [
            "PDA that acts as the authority for pool vault operations",
            "Generated using AUTH_SEED"
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  95,
                  115,
                  101,
                  101,
                  100
                ]
              }
            ]
          }
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global configuration account containing protocol-wide settings",
            "Used to read protocol fee rates and curve type"
          ]
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform configuration account containing platform-wide settings",
            "Used to read platform fee rate"
          ]
        },
        {
          "name": "poolState",
          "docs": [
            "The pool state account where the swap will be performed",
            "Contains current pool parameters and balances"
          ],
          "writable": true
        },
        {
          "name": "userBaseToken",
          "docs": [
            "The user's token account for base tokens (tokens being bought)",
            "Will receive the output tokens after the swap"
          ],
          "writable": true
        },
        {
          "name": "userQuoteToken",
          "docs": [
            "The user's token account for quote tokens (tokens being sold)",
            "Will be debited for the input amount"
          ],
          "writable": true
        },
        {
          "name": "baseVault",
          "docs": [
            "The pool's vault for base tokens",
            "Will be debited to send tokens to the user"
          ],
          "writable": true
        },
        {
          "name": "quoteVault",
          "docs": [
            "The pool's vault for quote tokens",
            "Will receive the input tokens from the user"
          ],
          "writable": true
        },
        {
          "name": "baseTokenMint",
          "docs": [
            "The mint of the base token",
            "Used for transfer fee calculations if applicable"
          ]
        },
        {
          "name": "quoteTokenMint",
          "docs": [
            "The mint of the quote token",
            "Used for transfer fee calculations if applicable"
          ]
        },
        {
          "name": "baseTokenProgram",
          "docs": [
            "Token program owning the base token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "quoteTokenProgram",
          "docs": [
            "Token program owning the quote token: either SPL Token or Token-2022"
          ]
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "amountOut",
          "type": "u64"
        },
        {
          "name": "maximumAmountIn",
          "type": "u64"
        },
        {
          "name": "shareFeeRate",
          "type": "u64"
        }
      ]
    },
    {
      "name": "updateConfig",
      "docs": [
        "Updates configuration parameters",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `param` - Parameter to update:",
        "- 0: Update trade_fee_rate",
        "- 1: Update fee owner",
        "* `value` - New value for the selected parameter",
        ""
      ],
      "discriminator": [
        29,
        158,
        252,
        191,
        10,
        83,
        219,
        99
      ],
      "accounts": [
        {
          "name": "owner",
          "docs": [
            "The global config owner or admin"
          ],
          "signer": true
        },
        {
          "name": "globalConfig",
          "docs": [
            "Global config account to be changed"
          ],
          "writable": true
        }
      ],
      "args": [
        {
          "name": "param",
          "type": "u8"
        },
        {
          "name": "value",
          "type": "u64"
        }
      ]
    },
    {
      "name": "updatePlatformConfig",
      "docs": [
        "Update platform config",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `param` - Parameter to update",
        ""
      ],
      "discriminator": [
        195,
        60,
        76,
        129,
        146,
        45,
        67,
        143
      ],
      "accounts": [
        {
          "name": "platformAdmin",
          "docs": [
            "The account paying for the initialization costs"
          ],
          "signer": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "Platform config account to be changed"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "platformAdmin"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "param",
          "type": {
            "defined": {
              "name": "platformConfigParam"
            }
          }
        }
      ]
    },
    {
      "name": "updatePlatformCurveRule",
      "docs": [
        "Add or replace one check group of the launch param rule.",
        "The constraints of a group must all hold together, a launch is allowed when it",
        "satisfies any group, a group with no constraint allows everything.",
        "# Arguments",
        "",
        "* `ctx` - The context of accounts",
        "* `group_id` - The stable id of the group, an existing group with the id is replaced",
        "* `constraints` - The constraints of the group, see `param_field` and `param_op`",
        ""
      ],
      "discriminator": [
        90,
        100,
        206,
        196,
        54,
        117,
        120,
        139
      ],
      "accounts": [
        {
          "name": "curveRuleAuthority",
          "docs": [
            "The curve rule manager of the platform config or the platform admin itself,",
            "it pays the rent the account grows by, and receives the rent it shrinks by,",
            "see PlatformConfig::curve_rule_manager"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "platformConfig",
          "docs": [
            "The platform config the rule belongs to, it can only be managed by the dedicated",
            "curve rule manager wallet or by the platform admin"
          ]
        },
        {
          "name": "globalConfig",
          "docs": [
            "The global config the rule applies to"
          ]
        },
        {
          "name": "platformCurveRule",
          "docs": [
            "The launch param rule to be changed"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  108,
                  97,
                  116,
                  102,
                  111,
                  114,
                  109,
                  95,
                  99,
                  117,
                  114,
                  118,
                  101,
                  95,
                  114,
                  117,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "platformConfig"
              },
              {
                "kind": "account",
                "path": "globalConfig"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "docs": [
            "Required to settle the rent of the resized account"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "groupId",
          "type": "u16"
        },
        {
          "name": "constraints",
          "type": {
            "vec": {
              "defined": {
                "name": "paramConstraint"
              }
            }
          }
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "globalConfig",
      "discriminator": [
        149,
        8,
        156,
        202,
        160,
        252,
        176,
        217
      ]
    },
    {
      "name": "platformAllowConfig",
      "discriminator": [
        248,
        57,
        34,
        138,
        222,
        238,
        186,
        75
      ]
    },
    {
      "name": "platformConfig",
      "discriminator": [
        160,
        78,
        128,
        0,
        248,
        83,
        230,
        160
      ]
    },
    {
      "name": "platformCurveRule",
      "discriminator": [
        12,
        20,
        122,
        169,
        247,
        155,
        104,
        234
      ]
    },
    {
      "name": "poolState",
      "discriminator": [
        247,
        237,
        227,
        245,
        215,
        195,
        222,
        70
      ]
    },
    {
      "name": "vestingRecord",
      "discriminator": [
        106,
        243,
        221,
        205,
        230,
        126,
        85,
        83
      ]
    }
  ],
  "events": [
    {
      "name": "claimVestedEvent",
      "discriminator": [
        21,
        194,
        114,
        87,
        120,
        211,
        226,
        32
      ]
    },
    {
      "name": "createVestingEvent",
      "discriminator": [
        150,
        152,
        11,
        179,
        52,
        210,
        191,
        125
      ]
    },
    {
      "name": "dustFinalizedEvent",
      "discriminator": [
        242,
        102,
        252,
        179,
        53,
        178,
        230,
        75
      ]
    },
    {
      "name": "poolCreateEvent",
      "discriminator": [
        151,
        215,
        226,
        9,
        118,
        161,
        115,
        174
      ]
    },
    {
      "name": "tradeEvent",
      "discriminator": [
        189,
        219,
        127,
        211,
        78,
        230,
        97,
        238
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "notApproved",
      "msg": "Not approved"
    },
    {
      "code": 6001,
      "name": "invalidOwner",
      "msg": "Input account owner is not the program address"
    },
    {
      "code": 6002,
      "name": "invalidInput",
      "msg": "InvalidInput"
    },
    {
      "code": 6003,
      "name": "inputNotMatchCurveConfig",
      "msg": "The input params are not match with curve type in config"
    },
    {
      "code": 6004,
      "name": "exceededSlippage",
      "msg": "Exceeds desired slippage limit"
    },
    {
      "code": 6005,
      "name": "poolFunding",
      "msg": "Pool funding"
    },
    {
      "code": 6006,
      "name": "poolMigrated",
      "msg": "Pool migrated"
    },
    {
      "code": 6007,
      "name": "migrateTypeNotMatch",
      "msg": "Migrate type not match"
    },
    {
      "code": 6008,
      "name": "mathOverflow",
      "msg": "Math overflow"
    },
    {
      "code": 6009,
      "name": "noAssetsToCollect",
      "msg": "No assets to collect"
    },
    {
      "code": 6010,
      "name": "vestingRatioTooHigh",
      "msg": "Vesting ratio too high"
    },
    {
      "code": 6011,
      "name": "vestingSettingEnded",
      "msg": "Vesting setting ended"
    },
    {
      "code": 6012,
      "name": "vestingNotStarted",
      "msg": "Vesting not started"
    },
    {
      "code": 6013,
      "name": "noVestingSchedule",
      "msg": "No vesting schedule"
    },
    {
      "code": 6014,
      "name": "invalidPlatformInfo",
      "msg": "The platform info input is invalid"
    },
    {
      "code": 6015,
      "name": "poolNotMigrated",
      "msg": "Pool not migrated"
    },
    {
      "code": 6016,
      "name": "invalidCpSwapConfig",
      "msg": "The input cp swap config account is invalid"
    },
    {
      "code": 6017,
      "name": "noSupportExtension",
      "msg": "No support extension"
    },
    {
      "code": 6018,
      "name": "notEnoughRemainingAccounts",
      "msg": "Not enough remaining accounts"
    },
    {
      "code": 6019,
      "name": "transferFeeCalculateNotMatch",
      "msg": "TransferFee calculate not match"
    },
    {
      "code": 6020,
      "name": "curveParamIsNotExist",
      "msg": "Curve param is not exist"
    },
    {
      "code": 6021,
      "name": "invalidTotalLockedAmount",
      "msg": "Total locked amount must great or equal to the platform vesting share amount"
    },
    {
      "code": 6022,
      "name": "invalidPlatformAllowConfig",
      "msg": "Invalid platform allow config account"
    },
    {
      "code": 6023,
      "name": "calculateOverflow",
      "msg": "Calculation overflowed"
    },
    {
      "code": 6024,
      "name": "invalidPlatformCurveRule",
      "msg": "Invalid platform curve rule account"
    },
    {
      "code": 6025,
      "name": "curveParamNotMatchPlatformRule",
      "msg": "The curve param does not match any check group of the platform curve rule"
    },
    {
      "code": 6026,
      "name": "curveRuleGroupNotExist",
      "msg": "The curve rule group is not exist"
    },
    {
      "code": 6027,
      "name": "curveRuleGroupsExceeded",
      "msg": "The number of curve rule groups exceeds the limit"
    },
    {
      "code": 6028,
      "name": "invalidCurveRuleConstraint",
      "msg": "The curve rule constraint is invalid"
    },
    {
      "code": 6029,
      "name": "invalidCurveRuleAuthority",
      "msg": "The signer is neither the curve rule manager nor the platform admin"
    },
    {
      "code": 6030,
      "name": "curveRuleFieldNotSupportedByCurve",
      "msg": "The curve rule field is not supported by the curve of the global config"
    },
    {
      "code": 6031,
      "name": "lamportsCalculateError",
      "msg": "Lamports calculate error"
    }
  ],
  "types": [
    {
      "name": "ammCreatorFeeOn",
      "docs": [
        "migrate to cpmm, creator fee on quote token or both token"
      ],
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "quoteToken"
          },
          {
            "name": "bothToken"
          }
        ]
      }
    },
    {
      "name": "claimVestedEvent",
      "docs": [
        "Emitted when vesting token claimed by beneficiary"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "poolState",
            "type": "pubkey"
          },
          {
            "name": "beneficiary",
            "type": "pubkey"
          },
          {
            "name": "claimAmount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "constantCurve",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "supply",
            "type": "u64"
          },
          {
            "name": "totalBaseSell",
            "type": "u64"
          },
          {
            "name": "totalQuoteFundRaising",
            "type": "u64"
          },
          {
            "name": "migrateType",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "createVestingEvent",
      "docs": [
        "Emitted when vest_account created"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "poolState",
            "type": "pubkey"
          },
          {
            "name": "beneficiary",
            "type": "pubkey"
          },
          {
            "name": "shareAmount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "curveParams",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "constant",
            "fields": [
              {
                "name": "data",
                "type": {
                  "defined": {
                    "name": "constantCurve"
                  }
                }
              }
            ]
          },
          {
            "name": "fixed",
            "fields": [
              {
                "name": "data",
                "type": {
                  "defined": {
                    "name": "fixedCurve"
                  }
                }
              }
            ]
          },
          {
            "name": "linear",
            "fields": [
              {
                "name": "data",
                "type": {
                  "defined": {
                    "name": "linearCurve"
                  }
                }
              }
            ]
          }
        ]
      }
    },
    {
      "name": "curveRuleGroup",
      "docs": [
        "A set of constraints that must all hold together, e.g.",
        "`supply = 50W && total_base_sell >= 20W`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "groupId",
            "docs": [
              "The stable id of the group, used to update or remove it"
            ],
            "type": "u16"
          },
          {
            "name": "epoch",
            "docs": [
              "The epoch the group was written"
            ],
            "type": "u64"
          },
          {
            "name": "constraints",
            "docs": [
              "The constraints of the group, an empty list allows everything"
            ],
            "type": {
              "vec": {
                "defined": {
                  "name": "paramConstraint"
                }
              }
            }
          }
        ]
      }
    },
    {
      "name": "dustFinalizedEvent",
      "docs": [
        "Emitted when the remaining base is consumed by the Token-2022 transfer fee,",
        "so the last unit cannot be delivered and the pool is finalized to Migrate",
        "without a trade."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "poolState",
            "type": "pubkey"
          },
          {
            "name": "remainingBase",
            "type": "u64"
          },
          {
            "name": "transferFee",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "fixedCurve",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "supply",
            "type": "u64"
          },
          {
            "name": "totalQuoteFundRaising",
            "type": "u64"
          },
          {
            "name": "migrateType",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "globalConfig",
      "docs": [
        "Holds the current owner of the factory"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "epoch",
            "docs": [
              "Account update epoch"
            ],
            "type": "u64"
          },
          {
            "name": "curveType",
            "docs": [
              "0: Constant Product Curve",
              "1: Fixed Price Curve",
              "2: Linear Price Curve"
            ],
            "type": "u8"
          },
          {
            "name": "index",
            "docs": [
              "Config index"
            ],
            "type": "u16"
          },
          {
            "name": "migrateFee",
            "docs": [
              "The fee of migrate to amm"
            ],
            "type": "u64"
          },
          {
            "name": "tradeFeeRate",
            "docs": [
              "The trade fee rate, denominated in hundredths of a bip (10^-6)"
            ],
            "type": "u64"
          },
          {
            "name": "maxShareFeeRate",
            "docs": [
              "The maximum share fee rate, denominated in hundredths of a bip (10^-6)"
            ],
            "type": "u64"
          },
          {
            "name": "minBaseSupply",
            "docs": [
              "The minimum base supply, the value without decimals"
            ],
            "type": "u64"
          },
          {
            "name": "maxLockRate",
            "docs": [
              "The maximum lock rate, denominated in hundredths of a bip (10^-6)"
            ],
            "type": "u64"
          },
          {
            "name": "minBaseSellRate",
            "docs": [
              "The minimum base sell rate, denominated in hundredths of a bip (10^-6)"
            ],
            "type": "u64"
          },
          {
            "name": "minBaseMigrateRate",
            "docs": [
              "The minimum base migrate rate, denominated in hundredths of a bip (10^-6)"
            ],
            "type": "u64"
          },
          {
            "name": "minQuoteFundRaising",
            "docs": [
              "The minimum quote fund raising, the value with decimals"
            ],
            "type": "u64"
          },
          {
            "name": "quoteMint",
            "docs": [
              "Mint information for quote token"
            ],
            "type": "pubkey"
          },
          {
            "name": "protocolFeeOwner",
            "docs": [
              "Protocol Fee owner"
            ],
            "type": "pubkey"
          },
          {
            "name": "migrateFeeOwner",
            "docs": [
              "Migrate Fee owner"
            ],
            "type": "pubkey"
          },
          {
            "name": "migrateToAmmWallet",
            "docs": [
              "Migrate to amm control wallet"
            ],
            "type": "pubkey"
          },
          {
            "name": "migrateToCpswapWallet",
            "docs": [
              "Migrate to cpswap wallet"
            ],
            "type": "pubkey"
          },
          {
            "name": "paddingAlignment",
            "docs": [
              "padding alignment"
            ],
            "type": {
              "array": [
                "u8",
                8
              ]
            }
          },
          {
            "name": "padding",
            "docs": [
              "padding for future updates"
            ],
            "type": {
              "array": [
                "u64",
                15
              ]
            }
          }
        ]
      }
    },
    {
      "name": "linearCurve",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "supply",
            "type": "u64"
          },
          {
            "name": "totalQuoteFundRaising",
            "type": "u64"
          },
          {
            "name": "migrateType",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "migrateNftInfo",
      "docs": [
        "Represents the parameters for initializing a platform config account(Only support MigrateType::CPSWAP)",
        "# Fields",
        "* `platform_scale` - Scale of the platform liquidity quantity rights will be converted into NFT",
        "* `creator_scale` - Scale of the token creator liquidity quantity rights will be converted into NFT",
        "* `burn_scale` - Scale of liquidity directly to burn",
        "",
        "* platform_scale + creator_scale + burn_scale = RATE_DENOMINATOR_VALUE"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "platformScale",
            "type": "u64"
          },
          {
            "name": "creatorScale",
            "type": "u64"
          },
          {
            "name": "burnScale",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "mintParams",
      "docs": [
        "Represents the parameters for initializing a new token mint",
        "# Fields",
        "* `decimals` - Number of decimal places for the token",
        "* `name` - Name of the token",
        "* `symbol` - Symbol/ticker of the token",
        "* `uri` - URI pointing to token metadata"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "decimals",
            "type": "u8"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "paramConstraint",
      "docs": [
        "A single check on one launch parameter, e.g. `(SUPPLY, GTE, 1_000_000)`.",
        "A range check is expressed with two constraints(`GTE` + `LTE`) in the same group."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "field",
            "docs": [
              "The parameter this constraint applies to, see `param_field`"
            ],
            "type": "u8"
          },
          {
            "name": "op",
            "docs": [
              "The comparison operator, see `param_op`"
            ],
            "type": "u8"
          },
          {
            "name": "value",
            "docs": [
              "The value to compare the actual launch parameter with"
            ],
            "type": "u128"
          }
        ]
      }
    },
    {
      "name": "platformAllowConfig",
      "docs": [
        "The existence of this account means the platform allows the global config to be used",
        "with its platform config, it is only checked when the platform restricts the global",
        "config, see PlatformConfig::restrict_global_config"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "platformConfig",
            "type": "pubkey"
          },
          {
            "name": "globalConfig",
            "type": "pubkey"
          },
          {
            "name": "padding",
            "docs": [
              "padding for future updates"
            ],
            "type": {
              "array": [
                "u64",
                8
              ]
            }
          }
        ]
      }
    },
    {
      "name": "platformConfig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "epoch",
            "docs": [
              "The epoch for update interval"
            ],
            "type": "u64"
          },
          {
            "name": "platformFeeWallet",
            "docs": [
              "The platform fee wallet"
            ],
            "type": "pubkey"
          },
          {
            "name": "platformNftWallet",
            "docs": [
              "The platform nft wallet to receive the platform NFT after migration if platform_scale is not 0(Only support MigrateType::CPSWAP)"
            ],
            "type": "pubkey"
          },
          {
            "name": "platformScale",
            "docs": [
              "Scale of the platform liquidity quantity rights will be converted into NFT(Only support MigrateType::CPSWAP)"
            ],
            "type": "u64"
          },
          {
            "name": "creatorScale",
            "docs": [
              "Scale of the token creator liquidity quantity rights will be converted into NFT(Only support MigrateType::CPSWAP)"
            ],
            "type": "u64"
          },
          {
            "name": "burnScale",
            "docs": [
              "Scale of liquidity directly to burn"
            ],
            "type": "u64"
          },
          {
            "name": "feeRate",
            "docs": [
              "The platform fee rate"
            ],
            "type": "u64"
          },
          {
            "name": "name",
            "docs": [
              "The platform name"
            ],
            "type": {
              "array": [
                "u8",
                64
              ]
            }
          },
          {
            "name": "web",
            "docs": [
              "The platform website"
            ],
            "type": {
              "array": [
                "u8",
                256
              ]
            }
          },
          {
            "name": "img",
            "docs": [
              "The platform img link"
            ],
            "type": {
              "array": [
                "u8",
                256
              ]
            }
          },
          {
            "name": "cpswapConfig",
            "docs": [
              "The platform specifies the trade fee rate after migration to cp swap"
            ],
            "type": "pubkey"
          },
          {
            "name": "creatorFeeRate",
            "docs": [
              "Creator fee rate"
            ],
            "type": "u64"
          },
          {
            "name": "transferFeeExtensionAuth",
            "docs": [
              "If the base token belongs to token2022, then you can choose to support the transferfeeConfig extension, which includes permissions such as `transfer_fee_config_authority`` and `withdraw_withheld_authority`.",
              "When initializing mint, `withdraw_withheld_authority` and `transfer_fee_config_authority` both belongs to the contract.",
              "Once the token is migrated to AMM, the authorities will be reset to this value"
            ],
            "type": "pubkey"
          },
          {
            "name": "platformVestingWallet",
            "type": "pubkey"
          },
          {
            "name": "platformVestingScale",
            "type": "u64"
          },
          {
            "name": "platformCpCreator",
            "docs": [
              "If a valid platform_cp_creator is configured for the platform,",
              "it will be used as the creator for the AMM pool during migration to cpswap pool."
            ],
            "type": "pubkey"
          },
          {
            "name": "restrictGlobalConfig",
            "docs": [
              "Whether the platform restricts the global config used to create pools with this",
              "platform config, 0: no restriction, 1: only the allowed global config can be used,"
            ],
            "type": "u8"
          },
          {
            "name": "restrictCurveParam",
            "docs": [
              "Whether the platform restricts the launch params of the pools created with this",
              "platform config, 0: no restriction, 1: the launch params must satisfy the",
              "`PlatformCurveRule` account of the used global config"
            ],
            "type": "u8"
          },
          {
            "name": "curveRuleManager",
            "docs": [
              "The wallet allowed to manage the `PlatformCurveRule` accounts of this platform",
              "config, the platform admin is often a multisig wallet which is inconvenient for",
              "the day to day rule changes. The platform admin can always manage the rules too,",
              "and it is the only one that can set this wallet."
            ],
            "type": "pubkey"
          },
          {
            "name": "padding",
            "docs": [
              "padding for future updates. The last 4 bytes were the length prefix of the removed",
              "`curve_params` vec, the migration left them zeroed, so the layout keeps exactly the",
              "byte count every platform config already has."
            ],
            "type": {
              "array": [
                "u8",
                78
              ]
            }
          }
        ]
      }
    },
    {
      "name": "platformConfigInfo",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "feeWallet",
            "type": "pubkey"
          },
          {
            "name": "nftWallet",
            "type": "pubkey"
          },
          {
            "name": "migrateNftInfo",
            "type": {
              "defined": {
                "name": "migrateNftInfo"
              }
            }
          },
          {
            "name": "feeRate",
            "type": "u64"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "web",
            "type": "string"
          },
          {
            "name": "img",
            "type": "string"
          },
          {
            "name": "transferFeeExtensionAuth",
            "type": "pubkey"
          },
          {
            "name": "creatorFeeRate",
            "type": "u64"
          },
          {
            "name": "platformVestingScale",
            "type": "u64"
          },
          {
            "name": "vestingWallet",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "platformConfigParam",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "feeWallet",
            "fields": [
              "pubkey"
            ]
          },
          {
            "name": "nftWallet",
            "fields": [
              "pubkey"
            ]
          },
          {
            "name": "migrateNftInfo",
            "fields": [
              {
                "defined": {
                  "name": "migrateNftInfo"
                }
              }
            ]
          },
          {
            "name": "feeRate",
            "fields": [
              "u64"
            ]
          },
          {
            "name": "name",
            "fields": [
              "string"
            ]
          },
          {
            "name": "web",
            "fields": [
              "string"
            ]
          },
          {
            "name": "img",
            "fields": [
              "string"
            ]
          },
          {
            "name": "cpSwapConfig"
          },
          {
            "name": "allInfo",
            "fields": [
              {
                "defined": {
                  "name": "platformConfigInfo"
                }
              }
            ]
          },
          {
            "name": "vestingWallet",
            "fields": [
              "pubkey"
            ]
          },
          {
            "name": "platformVestingScale",
            "fields": [
              "u64"
            ]
          },
          {
            "name": "platformCpCreator",
            "fields": [
              "pubkey"
            ]
          },
          {
            "name": "restrictGlobalConfig",
            "fields": [
              "u64"
            ]
          },
          {
            "name": "restrictCurveParam",
            "fields": [
              "u64"
            ]
          },
          {
            "name": "curveRuleManager",
            "fields": [
              "pubkey"
            ]
          }
        ]
      }
    },
    {
      "name": "platformCurveRule",
      "docs": [
        "The platform launch parameter rule for one global config.",
        "",
        "The existence of this account is only checked when the platform restricts the launch",
        "parameters, see `PlatformConfig::restrict_curve_param`. It narrows the launch parameters",
        "down from what the global config allows, it can never loosen them."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "version",
            "docs": [
              "The layout version of the account"
            ],
            "type": "u8"
          },
          {
            "name": "platformConfig",
            "docs": [
              "The platform config the rule belongs to"
            ],
            "type": "pubkey"
          },
          {
            "name": "globalConfig",
            "docs": [
              "The global config the rule applies to"
            ],
            "type": "pubkey"
          },
          {
            "name": "epoch",
            "docs": [
              "The epoch of the last update"
            ],
            "type": "u64"
          },
          {
            "name": "padding",
            "docs": [
              "padding for future updates"
            ],
            "type": {
              "array": [
                "u64",
                8
              ]
            }
          },
          {
            "name": "groups",
            "docs": [
              "The check groups, a launch is allowed when it satisfies any of them.",
              "An empty list means the platform does not restrict the launch parameters of",
              "this global config."
            ],
            "type": {
              "vec": {
                "defined": {
                  "name": "curveRuleGroup"
                }
              }
            }
          }
        ]
      }
    },
    {
      "name": "platformParams",
      "docs": [
        "Represents the parameters for initializing a platform config account",
        "# Fields",
        "* `migrate_nft_info` - The platform configures liquidity info during migration(Only support MigrateType::CPSWAP)",
        "* `fee_rate` - Fee rate of the platform",
        "* `name` - Name of the platform",
        "* `web` - Website of the platform",
        "* `img` - Image link of the platform",
        "/// * `creator_fee_rate` - The fee rate charged by the creator for each transaction."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "migrateNftInfo",
            "type": {
              "defined": {
                "name": "migrateNftInfo"
              }
            }
          },
          {
            "name": "feeRate",
            "type": "u64"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "web",
            "type": "string"
          },
          {
            "name": "img",
            "type": "string"
          },
          {
            "name": "creatorFeeRate",
            "type": "u64"
          },
          {
            "name": "platformVestingScale",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "poolCreateEvent",
      "docs": [
        "Emitted when pool created"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "poolState",
            "type": "pubkey"
          },
          {
            "name": "creator",
            "type": "pubkey"
          },
          {
            "name": "config",
            "type": "pubkey"
          },
          {
            "name": "baseMintParam",
            "type": {
              "defined": {
                "name": "mintParams"
              }
            }
          },
          {
            "name": "curveParam",
            "type": {
              "defined": {
                "name": "curveParams"
              }
            }
          },
          {
            "name": "vestingParam",
            "type": {
              "defined": {
                "name": "vestingParams"
              }
            }
          },
          {
            "name": "ammFeeOn",
            "type": {
              "defined": {
                "name": "ammCreatorFeeOn"
              }
            }
          }
        ]
      }
    },
    {
      "name": "poolState",
      "docs": [
        "Represents the state of a trading pool in the protocol",
        "Stores all essential information about pool balances, fees, and configuration"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "epoch",
            "docs": [
              "Account update epoch"
            ],
            "type": "u64"
          },
          {
            "name": "authBump",
            "docs": [
              "Bump seed used for PDA address derivation"
            ],
            "type": "u8"
          },
          {
            "name": "status",
            "docs": [
              "Current status of the pool",
              "* 0: Pool is funding",
              "* 1: Pool funding is end, waiting for migration",
              "* 2: Pool migration is done"
            ],
            "type": "u8"
          },
          {
            "name": "baseDecimals",
            "docs": [
              "Decimals of the pool base token"
            ],
            "type": "u8"
          },
          {
            "name": "quoteDecimals",
            "docs": [
              "Decimals of the pool quote token"
            ],
            "type": "u8"
          },
          {
            "name": "migrateType",
            "docs": [
              "Migrate to AMM or CpSwap, 0: amm， 1: cpswap"
            ],
            "type": "u8"
          },
          {
            "name": "supply",
            "docs": [
              "Supply of the pool base token"
            ],
            "type": "u64"
          },
          {
            "name": "totalBaseSell",
            "docs": [
              "Total sell amount of the base token"
            ],
            "type": "u64"
          },
          {
            "name": "virtualBase",
            "docs": [
              "For different curves, virtual_base and virtual_quote have different meanings",
              "For constant product curve, virtual_base and virtual_quote are virtual liquidity, virtual_quote/virtual_base is the initial price",
              "For linear price curve, virtual_base and virtual_quote are the low and high 64 bits of the Q128.128 price slope a",
              "For fixed price curve, virtual_quote/virtual_base is the initial price"
            ],
            "type": "u64"
          },
          {
            "name": "virtualQuote",
            "type": "u64"
          },
          {
            "name": "realBase",
            "docs": [
              "Actual base token amount in the pool",
              "Represents the real tokens available for trading"
            ],
            "type": "u64"
          },
          {
            "name": "realQuote",
            "docs": [
              "Actual quote token amount in the pool",
              "Represents the real tokens available for trading"
            ],
            "type": "u64"
          },
          {
            "name": "totalQuoteFundRaising",
            "docs": [
              "The total quote fund raising of the pool"
            ],
            "type": "u64"
          },
          {
            "name": "quoteProtocolFee",
            "docs": [
              "Accumulated trading fees in quote tokens",
              "Can be collected by the protocol fee owner"
            ],
            "type": "u64"
          },
          {
            "name": "platformFee",
            "docs": [
              "Accumulated platform fees in quote tokens",
              "Can be collected by the platform wallet stored in platform config"
            ],
            "type": "u64"
          },
          {
            "name": "migrateFee",
            "docs": [
              "The fee of migrate to amm"
            ],
            "type": "u64"
          },
          {
            "name": "vestingSchedule",
            "docs": [
              "Vesting schedule for the base token"
            ],
            "type": {
              "defined": {
                "name": "vestingSchedule"
              }
            }
          },
          {
            "name": "globalConfig",
            "docs": [
              "Public key of the global configuration account",
              "Contains protocol-wide settings this pool adheres to"
            ],
            "type": "pubkey"
          },
          {
            "name": "platformConfig",
            "docs": [
              "Public key of the platform configuration account",
              "Contains platform-wide settings this pool adheres to"
            ],
            "type": "pubkey"
          },
          {
            "name": "baseMint",
            "docs": [
              "Public key of the base mint address"
            ],
            "type": "pubkey"
          },
          {
            "name": "quoteMint",
            "docs": [
              "Public key of the quote mint address"
            ],
            "type": "pubkey"
          },
          {
            "name": "baseVault",
            "docs": [
              "Public key of the base token vault",
              "Holds the actual base tokens owned by the pool"
            ],
            "type": "pubkey"
          },
          {
            "name": "quoteVault",
            "docs": [
              "Public key of the quote token vault",
              "Holds the actual quote tokens owned by the pool"
            ],
            "type": "pubkey"
          },
          {
            "name": "creator",
            "docs": [
              "The creator of base token"
            ],
            "type": "pubkey"
          },
          {
            "name": "tokenProgramFlag",
            "docs": [
              "token program bits",
              "bit0: base token program flag",
              "0: spl_token_program",
              "1: token_program_2022",
              "",
              "bit1: quote token program flag",
              "0: spl_token_program",
              "1: token_program_2022"
            ],
            "type": "u8"
          },
          {
            "name": "ammCreatorFeeOn",
            "docs": [
              "migrate to cpmm, creator fee on quote token or both token"
            ],
            "type": {
              "defined": {
                "name": "ammCreatorFeeOn"
              }
            }
          },
          {
            "name": "platformVestingShare",
            "docs": [
              "platform vesting token amount"
            ],
            "type": "u64"
          },
          {
            "name": "padding",
            "docs": [
              "padding for future updates"
            ],
            "type": {
              "array": [
                "u8",
                54
              ]
            }
          }
        ]
      }
    },
    {
      "name": "poolStatus",
      "docs": [
        "Represents the different states a pool can be in",
        "* Fund - Initial state where pool is accepting funds",
        "* Migrate - Pool funding has ended and waiting for migration",
        "* Trade - Pool migration is complete and amm trading is enabled"
      ],
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "fund"
          },
          {
            "name": "migrate"
          },
          {
            "name": "trade"
          }
        ]
      }
    },
    {
      "name": "tradeDirection",
      "docs": [
        "Specifies the direction of a trade in the bonding curve",
        "This is important because curves can treat tokens differently through weights or offsets"
      ],
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "buy"
          },
          {
            "name": "sell"
          }
        ]
      }
    },
    {
      "name": "tradeEvent",
      "docs": [
        "Emitted when trade process"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "poolState",
            "type": "pubkey"
          },
          {
            "name": "totalBaseSell",
            "type": "u64"
          },
          {
            "name": "virtualBase",
            "type": "u64"
          },
          {
            "name": "virtualQuote",
            "type": "u64"
          },
          {
            "name": "realBaseBefore",
            "type": "u64"
          },
          {
            "name": "realQuoteBefore",
            "type": "u64"
          },
          {
            "name": "realBaseAfter",
            "type": "u64"
          },
          {
            "name": "realQuoteAfter",
            "type": "u64"
          },
          {
            "name": "amountIn",
            "type": "u64"
          },
          {
            "name": "amountOut",
            "type": "u64"
          },
          {
            "name": "protocolFee",
            "type": "u64"
          },
          {
            "name": "platformFee",
            "type": "u64"
          },
          {
            "name": "creatorFee",
            "type": "u64"
          },
          {
            "name": "shareFee",
            "type": "u64"
          },
          {
            "name": "tradeDirection",
            "type": {
              "defined": {
                "name": "tradeDirection"
              }
            }
          },
          {
            "name": "poolStatus",
            "type": {
              "defined": {
                "name": "poolStatus"
              }
            }
          },
          {
            "name": "exactIn",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "transferFeeExtensionParams",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "transferFeeBasisPoints",
            "docs": [
              "denominator is 10000, currently, this value cannot exceed 5%, which is 500."
            ],
            "type": "u16"
          },
          {
            "name": "maximumFee",
            "docs": [
              "Maximum fee on each transfers, the value must exceed supply * transfer_fee_basis_points / 10000"
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "vestingParams",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "totalLockedAmount",
            "type": "u64"
          },
          {
            "name": "cliffPeriod",
            "type": "u64"
          },
          {
            "name": "unlockPeriod",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "vestingRecord",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "epoch",
            "docs": [
              "Account update epoch"
            ],
            "type": "u64"
          },
          {
            "name": "pool",
            "docs": [
              "The pool state account"
            ],
            "type": "pubkey"
          },
          {
            "name": "beneficiary",
            "docs": [
              "The beneficiary of the vesting account"
            ],
            "type": "pubkey"
          },
          {
            "name": "claimedAmount",
            "docs": [
              "The amount of tokens claimed"
            ],
            "type": "u64"
          },
          {
            "name": "tokenShareAmount",
            "docs": [
              "The share amount of the token to be vested"
            ],
            "type": "u64"
          },
          {
            "name": "padding",
            "docs": [
              "padding for future updates"
            ],
            "type": {
              "array": [
                "u64",
                8
              ]
            }
          }
        ]
      }
    },
    {
      "name": "vestingSchedule",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "totalLockedAmount",
            "type": "u64"
          },
          {
            "name": "cliffPeriod",
            "type": "u64"
          },
          {
            "name": "unlockPeriod",
            "type": "u64"
          },
          {
            "name": "startTime",
            "type": "u64"
          },
          {
            "name": "allocatedShareAmount",
            "docs": [
              "Total allocated share amount of the base token, not greater than total_locked_amount"
            ],
            "type": "u64"
          }
        ]
      }
    }
  ]
};
