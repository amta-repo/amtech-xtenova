# Architecture decisions
- Keep outcome-led offer content in src/lib/growth-offers.ts and reuse GrowthPackages across pages so prices and prepaid calculations remain consistent.
- Keep bilingual articles and business FAQs in src/lib content modules so public answers have explicit sources and no invented performance claims.
- Keep the existing Vite SPA and browser router; do not add an alternate server or migrate frameworks without approval.
