---
document: BusinessModel.md
project: Treazury
version: 1.0.0
lastModified: 2026-12-03
lastEditor: Ignacio del Corro
status: final
priority: high
phase: pre-seed
---

# Business Model

## Revenue Streams

### 1. Transaction Fees (Primary, ~80% of revenue)
- **Blended fee**: 1.5% of settled volume (Starter)
- **Split**: 1.0% platform + 0.5% dev/partner (on-chain, automatic)
- **Volume discounts**: 1.2% (Growth), 0.8-1.0% (Enterprise)
- **Charged on**: Successful USDC settlement only (no fee on failed/pending)

### 2. SaaS Platform (Secondary, post-PMF)
- **Starter**: Free (fee-only)
- **Growth**: $99/mo — API, webhooks, multi-user, exports
- **Enterprise**: $499/mo — SLA, dedicated support, custom offramp, compliance reports
- **Timeline**: Introduce Q3 2027 after 50+ active merchants

### 3. Onramp/Offramp Spread (Future)
- **NowPayments integration**: Referral fee on fiat→USDC
- **Bank offramp partners**: 0.3-0.5% spread share on ARS/MXN/COP payouts
- **Timeline**: Q2 2027 (post bank partnership)

### 4. Partner Referral Fees
- **Broker referrals**: 10-20% of platform fee for referred merchant's first 12 months
- **White-label**: Custom rev-share for large forwarder networks

## Unit Economics (Target at Scale)

| Metric | Value | Notes |
|---|---:|---|
| Avg transaction size | $2,500 | Typical service payment (detention, brokerage) |
| Transactions/merchant/mo | 8 | ~2/week |
| Avg monthly volume/merchant | $20,000 | Early stage; grows to $160K at maturity |
| Blended fee | 1.5% | Starter tier |
| Revenue/merchant/mo | $300 | $20K × 1.5% |
| Gross margin | ~85% | Arc gas negligible, Supabase/infra low |
| CAC (founder-led) | ~$200 | Direct sales, partner referrals |
| Payback | <1 month | $300/mo revenue vs $200 CAC |
| LTV (24 mo, 5% churn) | ~$5,400 | $300 × 18 effective months |
| LTV/CAC | ~27x | Strong at early stage |

## Cost Structure

| Category | Pre-Seed Monthly | Notes |
|---|---:|---|
| Infra (Supabase, Vercel, RPC) | $300 | Scales with usage |
| Arc gas / tx costs | <$50 | USDC-gas, sub-cent per tx |
| NowPayments / integrations | Variable | Per-tx, passed through |
| Legal / compliance | $1,500 | Retainer + filings |
| Founder salaries | $0 (pre-seed) | Sweat equity |
| Marketing / events | $500 | MiradorTec, content, travel |
| **Total burn** | **~$2,500/mo** | Very lean |

## Pricing Philosophy

- **No custody = no balance sheet risk** → can run lean
- **Fee on success only** → aligns with merchant
- **Cheaper than SWIFT by design** → 0.5-0.8% all-in vs 2.5-4% is the pitch
- **Transparent on-chain** → fees visible in contract, no hidden spreads

## Financial Projections (Conservative)

| Period | Merchants | Avg Vol/Merchant | Monthly Volume | Revenue (1.5%→1.2%) |
|---|---:|---:|---:|---:|
| Q4 2026 | 5 | $16K | $80K | $1.2K/mo |
| Q2 2027 | 25 | $20K | $500K | $7.5K/mo |
| Q4 2027 | 75 | $40K | $3M | $39K/mo |
| Q4 2028 | 200 | $80K | $16M | $192K/mo |

*Assumes blended fee compresses from 1.5% to 1.2% as volume scales.*