---
description: Protect existing UX flows, routing, RFQ prefill, media contracts, data modules, and [VERIFY 2026] flags during UI/design changes.
---

# Design Change & UX Flow Guardrails (indoboiler-web)

When modifying the UI, layout, styling, or visual design of this project, **keep existing UX flows intact**. If a requested design change would break, remove, bypass, or obscure any flow below, **stop and warn the user clearly before making the edit** (explaining what would break and offering a flow-safe alternative).

## Protected Flows & Contracts

1. **SPA Routing & Navigation**
   - Preserve all existing client-side routes in `src/layouts/MobileLayout.tsx` (`/`, `/tentang/*`, `/layanan/*`, `/keseriusan-kami`, `/reverse-osmosis`, `/proyek`, `/pelanggan`, `/lokasi`).
   - Keep working navigation paths across `Header`, `SideDrawer`, `TentangSubNav`, `Footer`, and page back/explore CTAs.

2. **Global RFQ Conversion Flow (`RfqModal`)**
   - Preserve `RfqModal` triggers from Header, Hero, and service/detail views (including `initialService` pre-selection).
   - Keep both prefilled `mailto:` and WhatsApp (`wa.me`) action links functional.

3. **Data Separation & Verification Flags**
   - Keep content and copy inside `src/data/*` and types inside `src/types/*` decoupled from presentation components.
   - Do not silently remove or alter `[VERIFY 2026]` flags or unverified data placeholders.

4. **Media & Slider Contracts**
   - Render images through `SafeImage` (and `ImageSlider` for multi-image slots) so missing assets fall back cleanly without broken image icons or blank boxes.
   - Keep temporary dummy assets clearly marked as `DUMMY` in `public/images/MANIFEST.md`.

5. **Responsive & Overflow Baseline**
   - Verify no unintended horizontal overflow on `390px` mobile viewports (`min-w-0`, hidden scrollbars where horizontal strips are intentional).
