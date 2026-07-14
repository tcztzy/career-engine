# Web3 transition gap check

## metadata
- date: 2026-06-09
- scope: remote / global software roles in Web3, crypto infrastructure, DeFi, wallet, blockchain data, protocol engineering, security, and developer tooling
- local profile reviewed:
  - `/Users/tcztzy/GitHub/career-engine/profile.md`
  - `/Users/tcztzy/GitHub/career-engine/targets/fully-remote-market-gap-2026-06-04.md`
  - `/Users/tcztzy/GitHub/resume/resume.typ`

## current read
Web3 is not one transition target. It splits into several labor markets with different entry barriers.

The user's existing profile is closest to:
- Web3 backend / off-chain infrastructure
- blockchain data / indexing / observability
- SDK / developer tooling
- Rust protocol-adjacent systems work
- AI-agent + crypto developer-interface experiments

The user's current profile is not yet close to:
- senior Solidity smart contract engineer
- DeFi protocol engineer
- smart contract auditor / protocol security engineer
- ZK / applied cryptography role
- senior protocol engineer where prior blockchain client work is a hard screen

The best transition path is not "learn web3 generally." It is to build one or two concrete artifacts that make on-chain/off-chain engineering legible.

## market clusters

### 1. Core protocol / chain infrastructure
Examples:
- [Syndica Senior Software Engineer, Zig/Rust](https://jobs.ashbyhq.com/syndica/15ab4e32-0f32-41a0-b8b0-16b6518158e9): remote; high-performance Solana validator client work; Rust-to-Zig translation, benchmarking, testing, SIMD/performance, code ownership.
- [Linera Software Engineer, Rust](https://jobs.ashbyhq.com/linera.io/c35236e3-bc43-4100-9bbb-584b59f6cd66): remote; Rust blockchain protocol work; distributed systems, cloud infrastructure, cryptography as plus.
- [Movement Senior Software Engineer, Protocol](https://jobs.ashbyhq.com/movement/e0519cea-ad4c-4b0e-b7e7-b236adfcba76/): remote; Rust consensus, state synchronization, mempool, transaction propagation, safe releases, benchmarking.
- [Sigma Prime Cryptographer / Security Engineer](https://jobs.ashbyhq.com/sigp/7c52ea98-82a7-4de2-b1e0-8f2c5e2b6caa): global remote; Rust/Go/Solidity reviews, Ethereum Lighthouse background, cryptography/security reviews.

What they screen for:
- Rust/Go/Zig systems programming
- distributed systems, networking, consensus, mempool, state sync
- performance benchmarking and correctness-sensitive code
- open-source blockchain contribution history
- ability to read large protocol implementations

User fit:
- Strong transferable base: Rust, C/C++, compiler/runtime work, validation harnesses, performance-minded scientific computing.
- Main missing evidence: no visible blockchain client contribution, no consensus/state/RPC/mempool work, no Solana/Ethereum protocol contribution.

### 2. Smart contract / DeFi protocol engineering
Examples:
- [CoW DAO Senior Backend Engineer, Rust](https://jobs.ashbyhq.com/cow-dao/1f12edab-81c8-4cbc-b377-8dfbe71998a5): remote contractor with Europe overlap preference; Rust backend plus interaction with Solidity smart contracts, auction mechanisms, DeFi protocols, MEV.
- [0x Senior Backend Engineer API, Matcha](https://jobs.ashbyhq.com/0x/1b8b57e9-e054-442d-a663-86f21724fc8a): remote; DEX aggregation, tokens across chains, liquidity sources, routing, TypeScript/Node, Rust, AWS/Kubernetes/Kafka/Postgres/Redis/OpenSearch, Grafana.
- [LI.FI Senior Backend Engineer, Intents API](https://jobs.ashbyhq.com/li.fi/afac21b1-912a-4286-8504-5a1c45dd4f4e/): remote EMEA; off-chain coordination service for intents, order lifecycle, EIP-712 signatures, transaction execution flows, on-chain events/logs, WebSockets/Redis Pub/Sub.
- [Binance Senior Web3 and Backend Developer, Stablecoins](https://jobs.lever.co/binance/cef0c4de-0b29-46af-923d-201a26b3e64c): Asia remote/hybrid; DApps, smart contracts, Solidity plus Rust/Move, token standards, smart contract security.

What they screen for:
- Solidity or at least practical smart contract literacy
- EVM transaction lifecycle, ERC standards, EIP-712, contract events/logs
- DeFi primitives: AMM, DEX aggregation, lending, vaults, stablecoins, oracles, settlement, slippage, MEV
- security-first testing: Foundry, Hardhat, fuzzing, invariants, audit fixes
- backend systems that coordinate on-chain and off-chain state

User fit:
- Good backend/systems base.
- yallm and SwarmX show protocol translation, APIs, structured tracing, and tool integration.
- Missing hard proof: no Solidity/Foundry/Hardhat project, no deployed contracts, no DeFi mechanism implementation, no transaction signing / wallet / on-chain event ingestion.

### 3. Wallet / SDK / developer tooling
Examples:
- [Trust Wallet Senior Blockchain Engineer](https://jobs.ashbyhq.com/trust-wallet/d57a6851-0d33-4175-8377-07d6506268a8): global fully remote, but requires right to work in the country of residence; wallet-core library, low-level cryptographic wallet functionality, Rust, EIP specs, web3 concepts.
- [Mysten Labs Senior Software Engineer, TypeScript SDK](https://jobs.ashbyhq.com/mystenlabs/00118801-e05a-477e-bf01-0766da58655d/): USA/Canada remote; TypeScript SDK/API work, developer pain points, DevRel/docs/partnership collaboration, Rust familiarity.
- [Nomic Foundation Senior Technical Product Manager, Hardhat & EDR](https://jobs.ashbyhq.com/nomic.foundation/091981e1-a6d9-456f-8e9d-5af1d3a4236d): remote EMEA/Americas; Ethereum developer tooling, Hardhat, Solidity testing/compilation/deployment stack, EDR runtime.
- [Kraken Founding Developer Relations Lead](https://jobs.ashbyhq.com/kraken.com/914f1f62-1cd2-453a-907a-55a536f68327): U.S. remote; developer platform, APIs/SDKs/CLIs/MCP servers, agent-facing products, adoption metrics.

What they screen for:
- TypeScript, SDK ergonomics, API design, docs, examples
- wallet flows, signing, account abstraction, chain interactions
- ability to work with developer communities and open-source feedback
- technical writing and public artifacts

User fit:
- Strongest transition lane if paired with a web3 artifact.
- Existing MCP/ACP, OpenAI-compatible APIs, desktop tooling, and docs/skill work can translate into developer-platform credibility.
- Missing proof: wallet integration, EVM/Solana SDK usage, signed transaction flows, contract interaction examples, public web3 docs/tutorials.

### 4. Blockchain data / indexing / analytics
Examples:
- [Phantom Backend Engineer, Data Platform](https://jobs.ashbyhq.com/phantom/b7d0a7f7-c1d0-43c3-936f-c97ff46ee72e): remote; streaming blockchain data platform, ETL, data quality, observability, token/price/spam data, Go/Node/TypeScript/Kafka/Redis/PostgreSQL.
- [Binance Java Backend Engineer, Web3 Data](https://jobs.lever.co/binance/eff5ac88-27b8-44bc-bf43-90ad1d19b888): Asia remote; on-chain data parsing, aggregation, EVM/Solana, low-latency APIs, Kafka/Redis/RDS/data lake.
- [Zora Lead Data Engineer](https://job-boards.greenhouse.io/zora/jobs/5722598004): remote; blockchain event logs, on-chain indexing, EVM-compatible chains, billions of trading events.
- [TRM Labs Senior Software Engineer, Graph Analytics](https://job-boards.greenhouse.io/trmlabs/jobs/5412012004): remote; graph systems for cryptocurrency transaction networks.
- [Nansen jobs](https://job-boards.greenhouse.io/nansen/jobs/5397194004): remote Europe / Asia roles around blockchain data and analytics.

What they screen for:
- data pipelines, streaming, ETL, event logs, indexers
- Kafka/Redis/PostgreSQL/data lake or equivalent
- blockchain transaction/event model
- data quality, freshness, observability, reliability
- graph/network analysis for crypto transaction flows

User fit:
- Strong possible lane because computational genomics and scientific computing can be repositioned as data-intensive systems work.
- Existing Jupyter/research workflows and validation harnesses can map to data correctness.
- Missing proof: no on-chain indexer, no event-log parser, no blockchain graph/data pipeline, no production data freshness/quality metric.

### 5. Security / audit / formal verification
Examples:
- [Morpho Protocol Security Engineer](https://jobs.ashbyhq.com/Morpho/5fe4017b-cf6e-4ac8-b6af-b6c687476483): remote US/EU overlap; smart contract audits, bug bounty ownership, Certora/formal verification, EVM, Solidity.
- [Binance Smart Contract Security Engineer](https://jobs.lever.co/binance/0477fd3b-581b-4b1a-a613-264e376d0401): remote; Solidity, common vulnerabilities, transaction analysis, wallet drainers, contract testing/debugging.
- [Chainlink Product Security Engineer](https://jobs.ashbyhq.com/chainlink-labs/f192a8ac-f788-4e9e-88d2-3ad906c5e734/): remote in listed countries; product security, Solidity auditing, Ethereum/EVM tooling.

What they screen for:
- Solidity/EVM depth
- audit reports and vulnerability writeups
- reentrancy, access control, oracle manipulation, sandwich/MEV, upgradeability risk, signature replay, storage-layout issues
- fuzzing, invariants, formal verification, bug bounty triage
- clear vulnerability reporting

User fit:
- Current compiler/validation background helps with rigor.
- But this is not a near-term fit without deliberate security artifacts.
- Need public audit-style writeups before applying seriously.

### 6. DevRel / solutions / integration engineering
Examples:
- [Morpho Solution Architect, APAC](https://jobs.ashbyhq.com/morpho/4c67e5db-c7c5-4a21-a8e2-f365e71bc0a4/): remote APAC; Mandarin + English, 5+ years software development, 3+ years web3/blockchain projects, TypeScript, Solidity, docs/tutorials.
- [Arbitrum Foundation Developer Relations Engineer, LATAM](https://jobs.lever.co/arbitrumfoundation/a1a777f1-3808-45a5-96fc-dcc7f1e0308b): remote; Solidity fundamentals, EVM/L2 understanding, technical content, workshops, open-source contribution.

What they screen for:
- real web3 integration experience
- technical writing and demos
- partner/customer support and clear communication
- ability to read source code and judge technical feasibility
- language/timezone fit

User fit:
- Mandarin + English and developer-tooling background could work for APAC integration roles.
- Missing proof: 3+ years web3 is a hard wall in several postings; need a portfolio before this becomes credible.

## background to add

### must-have web3 literacy
- Ethereum / EVM basics: accounts, transactions, gas, calldata, ABI, events/logs, storage layout, contract deployment, chain forks, block explorers.
- Solidity basics: contracts, modifiers, events, errors, inheritance, libraries, interfaces, storage/memory/calldata, custom errors, upgradeability risk.
- Wallet and signing model: private keys, seed phrases, EOAs, smart accounts, typed data, EIP-712, nonce, replay, account abstraction basics.
- DeFi primitives: ERC-20, ERC-721, ERC-4626, AMM, lending, liquidation, collateral, oracle, DEX aggregation, intents, slippage, MEV.
- On-chain/off-chain boundary: RPC providers, indexers, event ingestion, transaction simulation, settlement, reconciliation.
- Security basics: reentrancy, access control, oracle manipulation, front-running/sandwiching, signature replay, unsafe upgrades, storage collision, invariant design.

### tooling to learn
- Solidity official docs: language, compiler output, ABI, storage layout, security considerations.
- Foundry: forge build/test/script, fuzz tests, invariant tests, fork tests, gas snapshots.
- OpenZeppelin Contracts: ERC implementations, access control, upgradeability patterns, account abstraction utilities.
- Hardhat or Nomic EDR: important for Ethereum developer tooling roles.
- ethers.js or viem: wallet/RPC/ABI interaction from TypeScript.
- One indexing stack: PostgreSQL + event decoder + simple job queue; Kafka/Redis if aiming at data platform roles.
- Optional Solana lane: Solana Rust programs, accounts/CPI/PDAs, Anchor, transaction model.

## recommended proof artifacts

### artifact 1: EVM mini-protocol with security tests
Goal: make Solidity/DeFi/security literacy visible.

Build:
- a small ERC-4626-like vault, AMM, lending vault, or intent-settlement demo
- Foundry tests covering normal flows and failure cases
- fuzz tests and at least 5 invariants, for example solvency, conservation, monotonic accounting, access control, and no unauthorized withdrawal
- a short audit note describing threat model, invariants, and residual risk
- testnet deployment with explorer links

Resume angle:
`Built and tested an EVM vault/settlement demo in Solidity with Foundry fuzz/invariant tests, OpenZeppelin components, explicit threat model, and testnet deployment.`

### artifact 2: on-chain data indexer / backend
Goal: make backend/data transition credible.

Build:
- ingest events from Ethereum/Base/Arbitrum or Solana
- decode contract events and store normalized rows in PostgreSQL
- expose REST or GraphQL API for token transfers, swaps, vault deposits, or address activity
- add freshness metric, backfill mode, retry logic, and structured logs
- optional: simple UI showing indexed event state

Resume angle:
`Built a blockchain event indexer with RPC backfill, event decoding, PostgreSQL models, freshness checks, retry logic, and API access for on-chain activity.`

### artifact 3: wallet + SDK / developer-tooling demo
Goal: connect existing SwarmX/yallm developer-tooling strength to web3.

Build:
- TypeScript SDK or CLI that signs EIP-712 typed data, submits transactions, and reads indexed state
- minimal React/Electron UI using wallet connect or local test wallet
- docs: quickstart, architecture, failure modes, testnet setup
- optional MCP server that exposes wallet/read-only chain/indexer tools for agents

Resume angle:
`Built a TypeScript SDK/CLI for wallet signing, contract interaction, and indexed on-chain state access, with quickstart docs and agent-tool integration.`

### artifact 4: Solana/Rust lane, only if choosing protocol/Rust roles
Goal: use Rust strength in a web3-native way.

Build:
- one Solana native Rust or Anchor program
- tests for account validation, CPI, PDA, authority checks, and failure cases
- writeup comparing Solana account model with EVM contract model
- optional contribution to Solana/Rust infra or validator-client tooling

Resume angle:
`Implemented a Solana Rust program with account validation, PDA/CPI flows, tests, and a writeup on execution/account-model tradeoffs.`

## resume repositioning
Do not claim "Web3 engineer" yet unless at least one artifact exists.

Current honest positioning:
- `Systems / AI infrastructure engineer building toward Web3 infrastructure, developer tooling, and on-chain data systems.`

After artifact 1 and 2:
- `Systems engineer focused on Web3 infrastructure: smart contract testing, on-chain data indexing, developer tooling, and reliable off-chain services.`

Best first resume variant:
- `web3-backend-data-devtools`

Lead with:
- yallm: protocol/schema translation, streaming, structured tracing
- SwarmX/JupyMCP: developer tooling and workflow runtime
- new web3 indexer / SDK artifact
- optional EVM mini-protocol artifact

Do not lead with:
- generic crypto enthusiasm
- token speculation
- vague decentralization language
- unsupported "Solidity expert" or "DeFi protocol engineer" claims

## priority order
1. EVM + Solidity + Foundry basics.
2. Build one contract artifact with tests and invariants.
3. Build one on-chain data/indexer/backend artifact.
4. Add wallet signing / SDK / docs.
5. Then target backend/data/devtools roles first.
6. Only then consider protocol/security roles.

## near-term target fit

### apply earlier
- blockchain data backend roles
- web3 developer tooling / SDK roles
- wallet integration backend roles
- DeFi off-chain coordination backend roles
- APAC solutions/integration roles only after one web3 artifact

### wait until stronger proof
- Solidity smart contract engineer
- DeFi protocol engineer
- protocol security / auditor
- core protocol engineer
- ZK / cryptography engineer

## recruiter-screen questions
- Is this role country-specific remote, global remote, contractor, EOR, or local employment?
- Does the role require existing work authorization in the country of residence?
- Is prior professional web3 experience a hard requirement or can strong systems/backend work plus web3 artifacts pass?
- Is the team mostly building on-chain contracts, off-chain backend, data infrastructure, wallet integrations, or developer tooling?
- Which chain/ecosystem matters most: Ethereum/EVM, Solana, Sui, Cosmos, or multi-chain?
- Does the team expect smart contract deployment ownership or only contract integration?
- What security bar is expected before code reaches mainnet?

## sources
- https://jobs.ashbyhq.com/syndica/15ab4e32-0f32-41a0-b8b0-16b6518158e9
- https://jobs.ashbyhq.com/trust-wallet/d57a6851-0d33-4175-8377-07d6506268a8
- https://jobs.ashbyhq.com/cow-dao/1f12edab-81c8-4cbc-b377-8dfbe71998a5
- https://jobs.ashbyhq.com/0x/1b8b57e9-e054-442d-a663-86f21724fc8a
- https://jobs.ashbyhq.com/linera.io/c35236e3-bc43-4100-9bbb-584b59f6cd66
- https://jobs.ashbyhq.com/movement/e0519cea-ad4c-4b0e-b7e7-b236adfcba76
- https://jobs.ashbyhq.com/sigp/7c52ea98-82a7-4de2-b1e0-8f2c5e2b6caa
- https://jobs.ashbyhq.com/Morpho/5fe4017b-cf6e-4ac8-b6af-b6c687476483
- https://jobs.lever.co/binance/0477fd3b-581b-4b1a-a613-264e376d0401
- https://jobs.ashbyhq.com/phantom/b7d0a7f7-c1d0-43c3-936f-c97ff46ee72e
- https://jobs.lever.co/binance/eff5ac88-27b8-44bc-bf43-90ad1d19b888
- https://job-boards.greenhouse.io/zora/jobs/5722598004
- https://job-boards.greenhouse.io/trmlabs/jobs/5412012004
- https://jobs.ashbyhq.com/morpho/4c67e5db-c7c5-4a21-a8e2-f365e71bc0a4
- https://jobs.ashbyhq.com/mystenlabs/00118801-e05a-477e-bf01-0766da58655d
- https://jobs.ashbyhq.com/kraken.com/914f1f62-1cd2-453a-907a-55a536f68327
- https://docs.solidity.org/en/latest/index.html
- https://getfoundry.sh/forge
- https://www.getfoundry.sh/guides/invariant-testing
- https://docs.openzeppelin.com/contracts
- https://solana.com/docs/programs/rust
