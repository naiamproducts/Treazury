---
document: Problem.md
project: Treazury
version: 1.0.0
lastModified: 2026-12-03
lastEditor: Ignacio del Corro
status: final
priority: high
phase: pre-seed
---

# Problem

## The $200-500/Day Pain Point

When a container is detained at a Latin American port, the clock starts ticking:
- **Demurrage/detention**: $200-500 per container per day
- **Warehouse storage**: $50-150/day after free time expires
- **Customs broker fees**: Must be paid to release the shipment
- **Last-mile carrier**: Won't move cargo without payment confirmation

**Every day of delay = direct cash burn for the importer.**

## Current Payment Rails Are Broken for Services

| Rail | Speed | Cost | Visibility | Programmability |
|------|-------|------|------------|-----------------|
| SWIFT | 2-5 business days | 2.5-4% FX + $25-50 correspondent fees | None until credited | Zero |
| Local wire (SPEI/CoDi/PIX) | Same-day (domestic only) | Low | Limited | Zero |
| Credit card | Instant | 3-4% + FX markup | Good | Limited |
| Crypto (self-custody) | Minutes | ~0.1% gas | Full | Full but complex |

**No existing rail combines: speed + low cost + B2B compliance + programmability.**

## The Argentina Regulatory Trap

Argentina's **SIRA (Sistema de Importaciones de la República Argentina)** and **DJAI (Declaración Jurada Anticipada de Importación)** require:
- Exact commercial invoice **before** funds can leave the country
- Central Bank approval for each goods import payment
- 30-90 day wait times for authorization

**Result**: Pure USDC settlement for *merchandise* is legally blocked. Importers cannot release funds to foreign suppliers until DJAI approves — reintroducing the same timing risk SWIFT has.

## The Services Loophole (Our Wedge)

**Cross-border services payments DON'T require DJAI/SIRA:**
- Freight & detention fees
- Warehousing & storage
- Customs brokerage services
- Last-mile delivery
- Insurance premiums
- Consulting & compliance services

These are **current account services**, not goods imports. They fall under different regulatory treatment (BCRA Communication "A" 7000 series). This is our compliant entry point.

## Market Evidence

- **3 Mexican brokers/forwarders** in live pilots (MX↔US corridor)
- **2 Chinese import agents** in pilot phase (MX↔CN corridor)
- **1 Argentine logistics operator** closing >$80K/mo in services payments
- **550+ Instagram followers** (@treazuryglobal) from trade/logistics sector

## Why Existing Solutions Fail

| Solution | Why It Fails for LatAm Trade Services |
|----------|----------------------------------------|
| Traditional banks | Slow, expensive, no API, no programmability |
| Wise/Remitly | Consumer-focused, no B2B compliance, no conditional release |
| Circle/USDC direct | No trade-specific layer, no document automation, custody concerns |
| Local fintechs | Single-country, no cross-border network, no on-chain verification |
| Blockchain-native | Too complex for non-technical brokers, no regulatory framework |

## The Gap We Fill

**Treazury = Trade-specific compliance layer + Non-custodial USDC rail + Automated document release**

Built for the people who actually move goods: customs brokers, freight forwarders, importers, logistics operators. Not for speculators.