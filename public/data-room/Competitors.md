---
document: Competitors.md
project: Treazury
version: 1.0.0
lastModified: 2026-12-03
lastEditor: Ignacio del Corro
status: final
priority: medium
phase: pre-seed
---

# Competitors

## Competitive Landscape

### Direct Competitors (Same Job)

| Competitor | What They Do | Weakness vs Treazury |
|---|---|---|
| **SWIFT gpi** | Global bank messaging + tracking | 2-5 days, 2.5-4% FX, no programmability, no conditional release |
| **Wise Business** | Cross-border B2B transfers | Consumer-first UX, no trade docs, no on-chain verification, limited LatAm corridors |
| **Payoneer** | Mass payouts to freelancers/SMBs | Not built for trade services, custody model, high FX spread |
| **dLocal** | LatAm payment infrastructure | Single-country focus, no cross-border settlement, no stablecoin rail |

### Indirect Competitors (Adjacent)

| Competitor | What They Do | Weakness vs Treazury |
|---|---|---|
| **Circle USDC (direct)** | Stablecoin infrastructure | No trade-specific layer, no doc automation, merchants must self-custody + self-integrate |
| **Bridge (Stripe)** | Stablecoin payment APIs | US-focused, no LatAm trade corridors, no customs/brokerage workflows |
| **Bitso Business** | MX crypto exchange for business | Mexico-only, custodial, no cross-border trade doc release |
| **Kushki** | LatAm payment gateway | Card/bank rails only, no USDC, no cross-border services specialization |

### Emerging / Watch List

| Competitor | Threat Level | Notes |
|---|---|---|
| **Ripple / RippleNet** | Medium | Bank-focused, slow adoption, regulatory baggage, not merchant-friendly |
| **Stellar / MoneyGram** | Low | Remittance-focused, not B2B trade services |
| **Stripe Crypto** | Medium (future) | If Stripe enters LatAm B2B services with USDC, serious. Not there yet. |
| **Local stablecoin rails (BRL, MXN)** | Medium | Good for domestic, but cross-border still needs USDC bridge |

## Competitive Matrix

| Capability | Treazury | SWIFT | Wise | dLocal | Circle Direct |
|---|---:|---:|---:|---:|---:|
| Settlement speed | ~2 hrs | 2-5 days | 1-2 days | 1 day | Minutes |
| All-in cost | 0.5-0.8% | 2.5-4% | 1-2% | 2-3% | ~0.1% gas only |
| Non-custodial | Yes | No | No | No | Yes (self-managed) |
| Trade doc automation | Yes | No | No | No | No |
| LatAm trade corridors | Yes | Yes | Partial | Single-country | No |
| Conditional release | Yes | No | No | No | Manual |
| Regulatory wedge (SIRA/DJAI) | Yes | N/A | N/A | N/A | No |
| Merchant UX (non-crypto) | Yes | Yes | Yes | Yes | No |

## Our Moat

1. **Regulatory wedge**: Deep understanding of SIRA/DJAI boundary (services vs goods) in Argentina — competitors treat LatAm as monolith.
2. **Trade-specific workflow**: Payment + document release + verification in one flow. Generic rails don't do this.
3. **Partner network**: 3 MX↔US brokers, 2 MX↔CN agents, 1 AR logistics operator (>$80K/mo) — embedded in corridor.
4. **Non-custodial + compliant**: Zero custody = no VASP licensing burden in AR; still delivers on-chain auditability.
5. **Arc Mainnet native**: Built on USDC-gas chain (5042) — predictable fees, no ETH volatility, sub-second finality.