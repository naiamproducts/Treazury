---
document: FAQ.md
project: Treazury
version: 1.0.0
lastModified: 2026-12-03
lastEditor: Ignacio del Corro
status: final
priority: medium
phase: pre-seed
---

# FAQ

## Product & Technology

**Q: Is Treazury custodial?**
A: No. Buyer pays seller directly on-chain (USDC ERC-20 on Arc Mainnet). Our smart contracts only split fees and emit verification events. We never hold user funds.

**Q: What chain do you use?**
A: Arc Mainnet (chain ID 5042). USDC is the native gas token — no ETH needed, predictable fees, sub-second finality.

**Q: What if a payment fails or gets stuck?**
A: OrderVault has `emergencyWithdraw()`. Edge functions retry verification. If on-chain deposit never confirms, no funds moved — buyer keeps USDC.

**Q: Do merchants need crypto experience?**
A: No. Privy creates embedded wallets (email login). Buyers can connect any wallet via ConnectKit. We target non-crypto-native brokers.

**Q: How do you handle FX?**
A: Settlement is in USDC. Offramp to ARS/MXN/COP via NowPayments (now) and bank partners (planned Q2 2027). Merchants choose when to convert.

## Regulatory

**Q: Is this legal in Argentina?**
A: For cross-border *services* payments, yes — they fall under BCRA current account rules, not SIRA/DJAI goods import regime. We do not facilitate goods payments in Argentina today.

**Q: Do you need a VASP license?**
A: We are non-custodial software. Under current Ley 27.739 / CNV guidance, non-custodial providers have lighter obligations. We monitor and will register if required.

**Q: What about AML/KYC?**
A: Tiered KYC for merchants (email, business ID, tax ID). Transaction monitoring. No anonymous flows. Commercial docs generated for every paid order.

## Business

**Q: How do you make money?**
A: 1.5% transaction fee (blended), split on-chain (1% platform, 0.5% dev/partner). Future: SaaS tiers, offramp spread share.

**Q: Who are your customers?**
A: Logistics operators, customs brokers, freight forwarders paying cross-border services (detention, warehousing, brokerage, last-mile).

**Q: What's your traction?**
A: $80K/mo pipeline (1 logistics operator closing), 6 pilot partners across MX↔US, MX↔CN, AR→World. Deployed on Arc Mainnet.

**Q: Why not just use SWIFT?**
A: SWIFT: 2-5 days, 2.5-4% FX spread, no visibility. Treazury: ~2 hours, 0.5-0.8% all-in, on-chain verification, automated doc release.

**Q: Why not just use Circle directly?**
A: Circle provides USDC rails. We provide the trade-specific layer: payment links, fee splitting, doc generation, verification, merchant dashboard, compliance workflows.

## Fundraising

**Q: How much are you raising?**
A: $250K pre-seed, SAFE post-money, $2.5M cap, $25K minimum check.

**Q: What will you use the funds for?**
A: 40% product, 35% growth/sales, 15% legal/compliance, 10% security/audit.

**Q: What's the exit path?**
A: Strategic acquisition (Circle, Stripe, dLocal, Wise, regional bank) or Series A → B → growth. Trade payments infrastructure is a proven M&A category.