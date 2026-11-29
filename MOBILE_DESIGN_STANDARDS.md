# İdrak Liseyi Mobile V2 — 2026–2027 Flagship Design & Engineering Standards

These rules MUST be followed automatically on EVERY mobile screen and update:

## 1. Strict Mobile-Only Isolation
- **NEVER modify the web portal (`IdrakSchoolManagment`)** for mobile visual/layout changes.
- All mobile UI transformations live strictly inside `IdrakSchoolMobileV2` (`src/components/`, `src/app/`, `src/lib/mobile-injector.ts`, `src/lib/modules/*.ts`).

## 2. Unified 2026–2027 Flagship Visual Language
- **Native Top Bar (`PortalWebViewScreen.tsx`)**: Deep Midnight Navy (`#081028`), light StatusBar, frosted dark-glass squircle buttons (`rgba(255,255,255,0.08)`).
- **Seamless Dark Navy Curved Page Header**: Every module page opens with a continuous `#081028 → #10204A` header block (`border-radius: 0 0 26px 26px`) that merges seamlessly with the native header (zero seam, zero white-on-white double headers).
- **Compact High-Density Data**: KPI strips sit cleanly inside the dark curved header as 1-row dark-glass cards (never giant multi-row desktop blocks).
- **Canvas & Cards**: Soft `#F4F7FC` canvas, `18px` rounded white cards, crisp colored left accent bars, subtle shadows, smooth spring touch feedback (`scale(0.98)`), and Zero-Flash CSS before first paint.
- **Flagship Animations & Craft**: 2026–2027 Apple Wallet / Revolut Ultra quality — 3D flip cards, holographic titanium shimmer, concentric NFC pulse rings, iOS segmented controls, and bottom-sheet modals.

## 3. All Roles & Real Permissions Respected (Student, Parent, Teacher, Admin)
- **Never expose unauthorized routes**: Students & Parents must NEVER see or open Teacher/Admin pages (e.g. `/panel/academic/operations/attendance`). Bottom tabs and shortcuts strictly follow server permissions.
- **Never break or hide Teacher/Admin actions**: On shared pages (Schedule, Assignments, Academic Notes, etc.), role-specific buttons like **"Yeni qeyd əlavə et" (`#btn-add-note`)**, **"Yeni Tapşırıq" (`#open-create-modal`)**, filters, edit/delete/grade actions, and modals (`#addNoteModal`, etc.) MUST remain 100% functional and styled as native mobile controls (floating/header CTA + clean bottom-sheet modal).

## 4. Global Mobile-Only Filter Panels Standard
- **Never leave ugly desktop `.filter-area` forms permanently open** on mobile pages that have a curved dark header — collapse them behind a clean **`Filtr`** toggle button in the dark header.
- **When a filter panel is open** (on ANY page in the entire app), style `.filter-area` strictly for mobile:
  - Clean full-width `100%` Select2 & form inputs (`height: 40px`, `border-radius: 12px`)
  - Compact uppercase labels (`11px`, `#475569`)
  - Clean full-width side-by-side **`Axtar`** (Royal Blue) and **`Təmizlə`** (Soft Slate) buttons (`flex: 1`, `height: 40px`, centered text, zero wrapping).

