---
document: LegalFramework.md
project: Treazury
version: 1.0.0
lastModified: 2026-12-03
lastEditor: Matías Calin
status: final
priority: high
phase: pre-seed
---

# Legal Framework

## Regulatory Position (Argentina)

### The Core Boundary: Goods vs Services

| Category | Regulatory Regime | USDC Settlement? |
|---|---|---|
| **Goods imports** | SIRA/SIRA 2.0 + DJAI (Aduana + BCRA) | **Blocked** — funds cannot release before DJAI approval |
| **Services payments** | BCRA Communication "A" 7000 series (current account) | **Permitted** — no DJAI required, subject to reporting |

**Treazury operates exclusively in the services wedge today.** Our merchandise payment technology (PaymentRouter + OrderVault) is built and audited but intentionally not activated for goods in Argentina until regulatory clarity exists.

### Why Non-Custodial Matters

- **No VASP/PSAV license required**: We never hold, custody, or control user funds. Buyer → seller direct on-chain.
- **No money transmission**: We do not transmit funds; we provide software tooling (payment links, verification, doc release).
- **Fee collection**: Platform fee (1%) split atomically in the same on-chain transaction — not a separate custody event.

### Applicable Argentine Regulations

| Regulation | Relevance | Our Posture |
|---|---|---|
| BCRA "A" 7000 (FX & cross-border) | Services payments reporting | Merchants remain responsible for FX reporting; we provide exportable records |
| Ley 27.739 (Crypto Assets) | VASP registration | Non-custodial software provider — monitor CNV guidance, prepared to register if required |
| UIF / AML (Ley 25.246) | KYC/AML obligations | Tiered KYC for merchants; transaction monitoring; no anonymous flows |
| Ley 25.326 (Data Privacy) | Personal data handling | Minimal PII, Supabase RLS, data retention policy |
| AFIP / Tax | Invoice & tax reporting | Commercial docs generated; merchants responsible for fiscal filing |

## Multi-Jurisdiction Outlook

| Country | Services Payments | Goods via Stablecoin | Priority |
|---|---|---|---|
| **Argentina** | Open (current account) | Blocked (SIRA/DJAI) | Live |
| **Mexico** | Open (Fintech Law) | Gray area | Q1 2027 |
| **United States** | Open (state-by-state MSB) | Open | Q1 2027 (partner-side) |
| **China** | Restricted (capital controls) | Blocked | Pilot only, via HK entities |
| **Colombia** | Open (Sandbox + DIAN) | Gray area | Q3 2027 |
| **Chile** | Open (Fintech Law pending) | Gray area | Q3 2027 |

## Compliance Roadmap

| Milestone | Timeline | Status |
|---|---|---|
| Tiered KYC (email + business ID) | Q4 2026 | Built |
| Transaction monitoring rules | Q1 2027 | In progress |
| External legal opinion (AR non-custodial) | Q1 2027 | Planned |
| CNV VASP registration assessment | Q2 2027 | Planned |
| MX Fintech Law compliance review | Q2 2027 | Planned |
| Smart contract audit (OpenZeppelin/Trail of Bits) | Q2 2027 | Planned |

## Risk Disclosures

- **Regulatory change**: Argentina or other jurisdictions may reclassify non-custodial software as VASP. We monitor and will adapt.
- **SIRA/DJAI evolution**: If goods payments open up, our deep-tech stack is ready — but we will not front-run regulation.
- **Not legal/financial advice**: Treazury provides software tools. Merchants are responsible for their own tax, FX, and customs compliance.

*This document is informational, not legal advice. Reviewed internally by CLO; external counsel opinion planned Q1 2027.*