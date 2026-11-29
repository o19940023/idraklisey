/**
 * Mobile Assignments Module (100% Mobile-Only — All Roles: Student, Teacher, Admin, Parent)
 *
 * Transforms:
 *  1) /panel/academic/operations/assignments (Subject Grid + Stats)
 *  2) /panel/academic/operations/assignments/class/{classId}/subject/{subjectId} (Subject Assignments List)
 *  3) /panel/academic/operations/assignments/{id}/submissions (Submission & Grading View)
 *
 * Into a sleek, compact, Apple-Classroom-grade native mobile interface:
 *  - Ultra-compact 1-row mini stat strip (replaces giant 2-row KPI cards)
 *  - Removes bulky web Search / Filter cards
 *  - Preserves ALL role-based buttons (Create, Edit, Grade, Submit, Submissions) cleanly
 */

export const ASSIGNMENTS_MOBILE_CSS = `
  /* =========================================================
     ASSIGNMENTS INDEX (/panel/academic/operations/assignments)
     ========================================================= */

  /* Hide redundant web "Geri" button (native header already has <) */
  .btn-classroom-back {
    display: none !important;
  }

  /* Compact top toolbar for Teacher/Admin (View Toggle + Yeni Tapşırıq) */
  .page-content:has(#assignments-stats-container) .page-title-box,
  .page-content:has(#assignments-list-container) .page-title-box {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 4px 0 8px !important;
    margin-bottom: 4px !important;
  }

  .page-content:has(#assignments-stats-container) .page-title-box h4,
  .page-content:has(#assignments-stats-container) .page-title-box .breadcrumb {
    display: none !important;
  }

  .view-toggle-group {
    display: inline-flex !important;
    background: #E2E8F0 !important;
    padding: 3px !important;
    border-radius: 12px !important;
    gap: 2px !important;
  }

  .view-toggle-btn {
    padding: 6px 10px !important;
    border-radius: 9px !important;
    font-size: 12px !important;
    border: none !important;
  }

  .view-toggle-btn.active {
    background: #FFFFFF !important;
    color: #2563EB !important;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.1) !important;
  }

  #open-create-modal {
    border-radius: 12px !important;
    padding: 7px 13px !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25) !important;
  }

  /* 1. UNIFIED DARK NAVY CURVED HEADER + 1-ROW DARK GLASS KPI STRIP (Index Page) */
  #assignments-stats-container {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    margin: -14px -12px 14px -12px !important;
    padding: 6px 12px 18px 12px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
  }

  #assignments-stats-container > .row {
    display: grid !important;
    grid-template-columns: repeat(5, 1fr) !important;
    gap: 6px !important;
    margin: 0 !important;
    --bs-gutter-x: 0 !important;
    --bs-gutter-y: 0 !important;
  }

  #assignments-stats-container > .row > [class*="col"] {
    width: 100% !important;
    max-width: 100% !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  #assignments-stats-container .card {
    border-radius: 14px !important;
    margin: 0 !important;
    border: 1px solid rgba(255, 255, 255, 0.11) !important;
    border-top-width: 2.5px !important;
    box-shadow: none !important;
    background: rgba(255, 255, 255, 0.07) !important;
  }

  #assignments-stats-container .card-body {
    padding: 8px 3px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 2px !important;
  }

  #assignments-stats-container .card-body > div:first-child {
    margin-bottom: 0 !important;
    gap: 3px !important;
    flex-direction: column !important;
  }

  #assignments-stats-container .card-body i {
    font-size: 11px !important;
  }

  #assignments-stats-container .card-body .avatar-xs,
  #assignments-stats-container .card-body [style*="width: 34px"],
  #assignments-stats-container .card-body [style*="width: 32px"],
  #assignments-stats-container .card-body [style*="width:36px"] {
    width: 22px !important;
    height: 22px !important;
    border-radius: 7px !important;
    font-size: 10px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  #assignments-stats-container .card-body h3,
  #assignments-stats-container .card-body h4,
  #assignments-stats-container .card-body .fw-bold {
    font-size: 15px !important;
    font-weight: 800 !important;
    line-height: 1.1 !important;
    margin: 0 !important;
    color: #FFFFFF !important;
  }

  #assignments-stats-container .card-body small,
  #assignments-stats-container .card-body .text-muted,
  #assignments-stats-container .card-body .stat-label {
    font-size: 8.5px !important;
    font-weight: 700 !important;
    line-height: 1.1 !important;
    letter-spacing: 0.2px !important;
    text-transform: uppercase !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    max-width: 100% !important;
    color: rgba(203, 213, 225, 0.9) !important;
  }

  /* 2. HIDE BULKY SEARCH / FILTER BOXES ON MOBILE (Index + Calendar + Subject List) */
  #grid-view-section > .card:has(#grid-filter-search),
  #calendar-view-section > .card:has(#cal-filter-class),
  .page-content .card:has(#asgn-filter-search) {
    display: none !important;
  }

  /* 3. SLEEK CLASS SECTION HEADER & SUBJECT CARDS (Index Page) */
  .class-section-header {
    padding: 6px 2px 8px !important;
    margin: 4px 0 8px !important;
    border-bottom: 1px solid rgba(15, 23, 42, 0.06) !important;
  }

  #grid-cards-container .subject-card,
  #grid-cards-container .classroom-card,
  #grid-cards-container .card {
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05) !important;
    overflow: hidden !important;
    margin-bottom: 10px !important;
    transition: transform 0.14s ease !important;
  }

  #grid-cards-container .subject-card:active,
  #grid-cards-container .classroom-card:active {
    transform: scale(0.98) !important;
  }

  #grid-cards-container .subject-card-header,
  #grid-cards-container .classroom-card-header {
    padding: 12px 14px !important;
    min-height: auto !important;
  }

  #grid-cards-container .subject-card-body,
  #grid-cards-container .classroom-card-body {
    padding: 10px 14px !important;
  }

  #grid-cards-container .subject-card-footer,
  #grid-cards-container .classroom-card-footer {
    padding: 8px 14px !important;
  }

  /* =========================================================
     SUBJECT ASSIGNMENTS LIST (class_subject_list.blade.php)
     ========================================================= */

  /* Seamless Dark Navy Curved Subject Hero Banner */
  .csl-banner {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    margin: -14px -12px 0 -12px !important;
    padding: 4px 16px 12px 16px !important;
    border-radius: 0 !important;
    min-height: auto !important;
    box-shadow: none !important;
  }

  .csl-banner-bg,
  .csl-banner-pattern {
    display: none !important;
  }

  .csl-banner-content h2,
  .csl-banner-content h3,
  .csl-banner-title {
    font-size: 16px !important;
    font-weight: 800 !important;
    margin-bottom: 6px !important;
    line-height: 1.2 !important;
    color: #FFFFFF !important;
  }

  .csl-banner-meta {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
  }

  .csl-banner-meta > span,
  .csl-banner-meta .badge,
  .csl-meta-pill {
    padding: 3px 9px !important;
    font-size: 11px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
  }

  /* Unified Dark Navy Curved Bottom + 5-Column Dark Glass Stat Strip */
  .stats-strip {
    display: grid !important;
    grid-template-columns: repeat(5, 1fr) !important;
    gap: 6px !important;
    background: linear-gradient(180deg, #10204A 0%, #0F2357 100%) !important;
    margin: 0 -12px 14px -12px !important;
    padding: 6px 12px 18px 12px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
  }

  .stats-strip .stat-box {
    border-radius: 14px !important;
    padding: 8px 3px !important;
    min-width: 0 !important;
    margin: 0 !important;
    border: 1px solid rgba(255, 255, 255, 0.11) !important;
    border-top-width: 2.5px !important;
    box-shadow: none !important;
    background: rgba(255, 255, 255, 0.07) !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    text-align: center !important;
  }

  .stats-strip .stat-box .stat-top,
  .stats-strip .stat-box > div:first-child {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 2px !important;
    margin-bottom: 2px !important;
  }

  .stats-strip .stat-box .stat-icon,
  .stats-strip .stat-box [class*="icon"] {
    width: 22px !important;
    height: 22px !important;
    font-size: 10px !important;
    border-radius: 7px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .stats-strip .stat-box .stat-num {
    font-size: 15px !important;
    font-weight: 800 !important;
    line-height: 1.1 !important;
    color: #FFFFFF !important;
  }

  .stats-strip .stat-box .stat-label {
    font-size: 8.5px !important;
    font-weight: 700 !important;
    line-height: 1.1 !important;
    text-transform: uppercase !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    max-width: 100% !important;
    color: rgba(203, 213, 225, 0.9) !important;
  }

  /* Crisp Native Assignment Cards */
  #assignments-list-container {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
  }

  .asgn-item-card {
    border-radius: 16px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    background: #FFFFFF !important;
    overflow: hidden !important;
    margin-bottom: 0 !important;
    transition: transform 0.14s ease !important;
  }

  .asgn-item-card:active {
    transform: scale(0.985) !important;
  }

  .asgn-item-card .asgn-card-inner {
    padding: 12px 13px !important;
    width: 100% !important;
  }

  .asgn-item-card .asgn-title,
  .asgn-item-card h5,
  .asgn-item-card h6 {
    font-size: 14px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    line-height: 1.3 !important;
  }

  .asgn-item-card .btn {
    border-radius: 10px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    padding: 6px 12px !important;
  }

  /* =========================================================
     ASSIGNMENT SUBMISSIONS & GRADING PAGE (submissions.blade.php)
     ========================================================= */

  .classroom-banner {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    margin: -14px -12px 14px -12px !important;
    padding: 4px 16px 18px 16px !important;
    border-radius: 0 0 26px 26px !important;
    min-height: auto !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
  }

  .classroom-banner-bg,
  .classroom-banner-pattern {
    display: none !important;
  }

  .classroom-banner-content h2,
  .classroom-banner-content h3,
  .classroom-banner-title {
    font-size: 16.5px !important;
    font-weight: 800 !important;
    line-height: 1.25 !important;
    margin-bottom: 6px !important;
  }

  .classroom-banner-meta {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
  }

  .classroom-banner-meta > span,
  .classroom-banner-meta .badge {
    font-size: 11px !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
  }

  /* iOS Segmented Tabs on Submissions Page */
  .classroom-tabs {
    background: #E2E8F0 !important;
    padding: 4px !important;
    border-radius: 14px !important;
    border: none !important;
    display: flex !important;
    gap: 4px !important;
    margin-bottom: 12px !important;
  }

  .classroom-tabs .nav-item {
    flex: 1 !important;
  }

  .classroom-tabs .nav-link {
    width: 100% !important;
    text-align: center !important;
    border: none !important;
    border-radius: 10px !important;
    padding: 8px 10px !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    background: transparent !important;
  }

  .classroom-tabs .nav-link.active {
    background: #FFFFFF !important;
    color: #2563EB !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08) !important;
  }

  .assignment-description-card,
  .info-sidebar-card {
    border-radius: 16px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    padding: 14px !important;
    background: #FFFFFF !important;
    margin-bottom: 10px !important;
  }

  /* Clean mobile spacing for submission forms & buttons */
  #tab-submissions .btn-primary,
  #tab-submissions .btn-success {
    border-radius: 12px !important;
    font-weight: 700 !important;
    padding: 9px 14px !important;
  }
`;

export const ASSIGNMENTS_MOBILE_JS = `
  (function() {
    try {
      var p = window.location.pathname || '';
      if (p.indexOf('/academic/operations/assignments') === -1) return;

      // Shorten verbose 2-word stat labels inside the 5-column mini strip so they fit cleanly on 1 line
      var shortenLabels = function() {
        var map = [
          [/cəmi tapşırıq/i, 'Cəmi'],
          [/təhvil verilmiş/i, 'Təhvil'],
          [/gözləyən.*/i, 'Aktiv'],
          [/müddəti keçmiş/i, 'Keçmiş'],
          [/orta bal/i, 'Orta bal']
        ];
        var els = document.querySelectorAll('#assignments-stats-container small, #assignments-stats-container .text-muted, .stats-strip .stat-label');
        for (var i = 0; i < els.length; i++) {
          var t = (els[i].textContent || '').trim();
          for (var m = 0; m < map.length; m++) {
            if (map[m][0].test(t)) {
              els[i].textContent = map[m][1];
              break;
            }
          }
        }
      };

      shortenLabels();
      setTimeout(shortenLabels, 400);
      setTimeout(shortenLabels, 1200);
    } catch (e) {}
  })();
`;
