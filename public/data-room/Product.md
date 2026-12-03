---
document: Product.md
project: Treazury
version: 1.0.0
lastModified: 2026-12-03
lastEditor: Joaquín Cortéz
status: final
priority: high
phase: pre-seed
---

# Product

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      TREAZURY PLATFORM                          │
├─────────────────────────────────────────────────────────────────┤
│  Frontend (React + Vite + Tailwind)                            │
│  ├── Landing Page (treazury.xyz)                               │
│  ├── Pitch Deck (/pitchdeck)                                   │
│  ├── Data Room (/dataroom)                                     │
│  └── Dashboard (merchant/buyer portals)                        │
├─────────────────────────────────────────────────────────────────┤
│  Smart Contracts (Arc Mainnet - Chain 5042)                    │
│  ├── PaymentRouter.sol — Fee splitting, order creation         │
│  ├── OrderVault.sol (CREATE2) — Per-order escrow, deposit()    │
│  └── USDC (0x3600...0000) — 6 decimals, native gas token      │
├─────────────────────────────────────────────────────────────────┤
│  Backend (Supabase + Edge Functions)                           │
│  ├── verify-payment — On-chain verification → order status     │
│  ├── check-payment — Polling fallback for verification         │
│  ├── circle-wallet — Wallet management                         │
│  └── register-payout-address — Merchant onboarding             │
├─────────────────────────────────────────────────────────────────┤
│  Integrations                                                  │
│  ├── Privy — Embedded wallets (merchants)                      │
│  ├── wagmi v2 + ConnectKit — Wallet connectors (buyers)        │
│  ├── NowPayments — Invoice payments + onramp                   │
│  ├── Tangem — Hardware wallet cold storage                     │
│  └── Arc Studio — Generated onchain facts (onchain-facts.ts)   │
└─────────────────────────────────────────────────────────────────┘
```

## Core User Flows

### 1. Merchant Onboarding
1. Merchant signs up → Privy embedded wallet created (EOA, non-custodial)
2. Merchant completes KYC (email, business details, tax ID)
3. Payout address registered via `register-payout-address` edge function
4. Merchant receives dashboard access + payment link generator

### 2. Payment Link Creation
1. Merchant creates charge: amount, currency, description, metadata
2. System generates `PaymentRouter.createOrder()` transaction (signed by router owner key)
3. Per-order `OrderVault` deployed via CREATE2 (deterministic address)
4. Payment link generated: `https://pay.treazury.xyz/?vault=<address>&amount=<USDC>`
5. Link shared via WhatsApp, email, or dashboard

### 3. Buyer Payment
1. Buyer opens link → PaymentPage loads vault address + amount
2. Buyer connects wallet (wagmi/ConnectKit: MetaMask, WalletConnect, Coinbase, etc.)
3. Buyer executes `depositWithPermit()` or `deposit()` on OrderVault
4. USDC moves **directly buyer → seller vault** (non-custodial)
5. Platform fee (1%) + dev fee (0.5%) split automatically in same transaction

### 4. Verification & Document Release
1. Supabase edge function `verify-payment` polls Arc RPC for `Deposit` event
2. On confirmation → `orders.status = 'paid'` in Supabase
3. Commercial documents (invoice, packing list) released: `draft → released`
4. PDF/CSV export available in dashboard
5. Buyer + merchant notified

## Smart Contract Details

### PaymentRouter.sol
- **Owner**: Router owner key (VITE_ROUTER_OWNER_KEY) — signs `createOrder`
- **Fees**: `platformFeeBps = 100` (1%), `devFeeBps = 50` (0.5%)
- **Functions**:
  - `createOrder(amount, merchant, metadata)` → deploys OrderVault via CREATE2
  - `computeVaultAddress(salt, merchant)` → deterministic vault address
  - `withdrawFees()` → owner withdraws accumulated fees

### OrderVault.sol (per-order, CREATE2)
- **Immutable**: merchant address, amount, order ID
- **Functions**:
  - `deposit()` — buyer sends USDC directly
  - `depositWithPermit()` — gasless permit flow
  - `withdraw()` — merchant withdraws after verification
  - `emergencyWithdraw()` — fallback if router fails
- **Events**: `Deposited`, `Withdrawn`, `FeesSplit`

### Fee Flow (Single Transaction)
```
Buyer USDC → OrderVault
    ├── 98.5% → Merchant (withdrawable after verification)
    ├── 1.0%  → Platform fee collector
    └── 0.5%  → Dev fee collector
```

## Security Model

| Layer | Protection |
|-------|------------|
| **Custody** | Zero — buyer → seller direct. Contracts only split fees. |
| **Private Keys** | Router owner key only (testnet dust balance). Merchant keys in Privy (encrypted, user-controlled). |
| **Replay Protection** | CREATE2 salt = orderId + nonce. Each vault unique. |
| **Verification** | On-chain event listening (Deposit) + edge function confirmation. No oracle dependency. |
| **Upgradeability** | Contracts **not upgradeable**. New versions = new deployments. |
| **Audit** | Planned pre-Series A (OpenZeppelin / Trail of Bits) |

## Generated Onchain Facts

`src/onchain-facts.ts` and `src/onchain-money.ts` are **generated by Arc Studio** — never hand-edited. They contain:
- Chain configs (Arc Mainnet 5042, testnets, Ethereum, etc.)
- USDC addresses & decimals per chain
- Native currency facts (gas token = USDC on Arc, 18 decimals)
- RPC URLs, explorer URLs, contract addresses

**Critical**: On Arc, gas token = USDC (18 decimals) ≠ ERC-20 USDC (6 decimals). Mixing them = 10^12 error. `onchain-money.ts` handles this.

## Current Deployment Status

| Component | Status | Network |
|-----------|--------|---------|
| PaymentRouter | ✅ Deployed | Arc Mainnet (5042) |
| OrderVault (per-order) | ✅ CREATE2 factory | Arc Mainnet |
| USDC | ✅ Native | Arc Mainnet (0x3600...0000) |
| verify-payment edge fn | ✅ Live | Supabase |
| check-payment edge fn | ✅ Live | Supabase |
| Privy embedded wallets | ✅ Live | Mainnet |
| NowPayments integration | 🔄 In progress | Mainnet |
| Tangem integration | 🔄 Promo code active | N/A |

## Roadmap (Next 6 Months)

| Quarter | Milestone |
|---------|-----------|
| Q4 2026 | Commercial docs PDF/CSV export, status='released' guard |
| Q1 2027 | Multi-jurisdiction fiscal modules (AR, MX, VE), partner referral program |
| Q1 2027 | Mobile PWA, offline-first dashboard |
| Q2 2027 | Bank partnership for direct offramp (ARS/MXN/COP), Vaca Muerta pilot |