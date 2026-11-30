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

## 5. Zero-Flash / Anti-0.3s Old-Web-UI Flicker Mandate (ALWAYS CHECK!)
- **NEVER allow the old desktop web UI to flash for 0.1s–0.3s** before the mobile layout appears on ANY page or route.
- Core CSS (`beforeLoadJs`) MUST keep `html:not(.idrak-v2-ready) body { opacity: 0 !important; visibility: hidden !important; }` with soft `#F4F6FB` canvas on `html` BEFORE first paint.
- `afterLoadJs` MUST NEVER synchronously add `idrak-v2-ready` before module CSS & DOM transforms finish — always wait for module CSS injection + DOM shell build + settle (`~95ms` + double `requestAnimationFrame`), with a safety cap (`1600ms`) in `beforeLoadJs`.
- Whenever adding a **new module or custom role home page**, ALSO add its route class (`idrak-<module>-route`) in `beforeLoadJs` and hide raw desktop containers via CSS BEFORE first paint so users ONLY ever see the clean native-grade mobile UI.

## 6. Organizational Structure ("Təşkilati Struktur") Module Standard
- **Covers**: `/panel/structure/structures`, `/panel/structure/positions`, `/panel/structure/staffing_tables`.
- **Segmented Quick Tabs**: Built-in 3-tab quick switcher in the curved Midnight Navy header (`[ 🏛️ Strukturlar | 💼 Vəzifələr | 📊 Ştat Cədvəli ]`) for rapid one-tap navigation.
- **Organization Chart Viewer**: Replaces 1350px wide horizontal desktop tree with a mobile-first responsive vertical accordion hierarchy (Founder -> Strategy Wing -> 8 Departments -> Director & Academic Wing).
- **All Modals Mobile-Adapted**: Employees list, Connections manager, Staffing report, and Form Right Modal converted to touch-friendly bottom sheets with safe-area clearance.

## 7. Contracts and Documents ("Müqavilə və Sənədlər") Module Standard
- **Covers**: `/panel/contracts`, `/panel/employee_documents`, `/panel/employee_documents/preview/*`, `/panel/document_types`, `/panel/document_templates`.
- **Seamless Dark Curved Header**: `#idrak-doc-dark-header` (`#081028 → #10204A`, radius `26px`) with 4-tab segmented quick switcher (`[ 📄 Müqavilələr | 📑 Sənədlər | 🏷️ Sənəd Növləri | 📝 Şablonlar ]`), live card search, filter drawer toggle, and contextual primary action button.
- **High-Density Native Cards**: Desktop tables `#contracts`, `#employeeDocuments`, `#document_types`, `#document_templates` transformed into responsive touch-feedback cards with status pill badges, employee avatar/code, salary highlight, and action bars.
- **Full-Screen Document & PDF Viewer**: On `/preview/*`, replaces cramped desktop iframe with a native mobile preview top bar (Back, Title, Share API, Print), full-width responsive PDF & image containers with touch zoom, and downloadable Word template buttons.
- **Touch-Friendly Modals**: Bottom-sheet adapter for `#employeeDocumentsModal` (employee document type picker) and full-height sliding drawer for `#cerate-modal` with safe-area bottom clearance.

## 8. Attendance and Calendar ("Davamiyyət Təqvimi") Module Standard
- **Covers**: `/panel/attendances`, `/panel/teqvims`, `/panel/teqvim_days`, `/panel/teqvims/days`.
- **Seamless Dark Curved Header**: `#idrak-att-dark-header` (`#081028 → #10204A`, radius `26px`) with Month/Year navigator (`< Noyabr 2026 >`), Month Lock/Unlock status proxy, Excel export/import triggers, and 3-tab quick switcher (`[ 📋 Davamiyyət | 📆 Təqvimlər | 📌 Təqvim Günləri ]`).
- **Interactive Dual View Mode**:
  - **Employee Attendance Cards (`.idrak-att-card`)**: 4-KPI monthly summary strip (Work Hours, Overtime, Work Days, Total Days) + 31-day color-coded mini calendar scroll strip with status indicators (W, I, B, S, WE, ME, BL, EZ, XTM).
  - **Compact Matrix Table Mode**: Smooth touch momentum scrolling with sticky employee name column.
- **Native Day Attendance Bottom Sheet (`#iatt-day-modal-overlay`)**: Tapping any day opens a touch-friendly bottom sheet to select work/vacation/sick/holiday status and adjust hours with a +/- stepper, instantly syncing and auto-saving via backend AJAX.
- **Production Calendars & Days**: Native card builders for `#teqvims` and `#teqvimDays` with weekly hours, status badges, and day type indicators.





