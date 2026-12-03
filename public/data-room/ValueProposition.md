---
document: ValueProposition.md
project: Treazury
version: 1.0.0
lastModified: 2026-12-03
lastEditor: Ignacio del Corro
status: final
priority: high
phase: pre-seed
---

# Value Proposition

## Executive Summary

Treazury is the first non-custodial USDC settlement rail purpose-built for **cross-border logistics services payments** in Latin America. We solve the critical timing gap where service providers (carriers, warehouses, customs brokers, last-mile operators) need to be paid **now** — not in 2-5 days via SWIFT.

## The Core Problem

A container stuck at port costs **$200-500/day** in detention fees. Customs brokers need to pay foreign counterparts **immediately** to release goods. Freight forwarders front warehouse fees to keep cargo moving. Today, all these time-critical B2B service payments route through SWIFT:

- **2-5 days** settlement
- **2.5-4% FX spread** + opaque correspondent fees
- **No visibility** on payment status
- **Zero programmability** for conditional release

## Our Solution

**Direct USDC payments (buyer → seller) on Arc Mainnet (chain 5042)** with:
- **~2 hours** end-to-end settlement
- **0.5-0.8% all-in cost** (Arc gas + 1.5% platform fee)
- **Non-custodial**: funds never touch our contracts
- **Smart contract automation**: PaymentRouter + OrderVault (CREATE2) split fees and trigger document release on-chain
- **Hardware wallet integration**: Tangem cold storage for end-to-end security

## Why Now

1. **Regulatory wedge**: Argentina's SIRA/DJAI blocks USDC for *goods* imports — but **services payments don't require DJAI**. We found the compliant entry point.
2. **Arc Mainnet maturity**: USDC as native gas token (chain 5042), sub-second finality, predictable fees.
3. **Infrastructure ready**: Privy embedded wallets (merchants), wagmi/ConnectKit (buyers), NowPayments onramp, Supabase edge functions for verification.
4. **Traction**: >$80K/month pipeline with logistics operator, 3 partners MX↔US, 2 partners MX↔CN.

## Strategic Positioning

| Layer | Incumbent | Treazury |
|-------|-----------|----------|
| **Goods payments** | SWIFT, letters of credit | Blocked by SIRA/DJAI (Argentina) |
| **Services payments** | SWIFT, manual wire | **Our wedge: 10x faster, 3-5x cheaper** |
| **Document release** | Manual, email, trust | **On-chain, conditional, auditable** |
| **Custody** | Bank/custodian | **Zero — buyer → seller direct** |

## Vision

Become the **default settlement rail for LatAm trade services** — starting with logistics (detention, warehousing, brokerage, last-mile), expanding to insurance, financing, and compliance services. Every payment on Treazury generates a verifiable on-chain receipt and commercial document pack, building the data layer for trade finance 2.0.