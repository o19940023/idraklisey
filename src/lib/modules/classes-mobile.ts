/**
 * Siniflər & Sinif İdarəetməsi — Native Mobile Redesign
 * (/panel/academic/teachers/classes & /panel/academic/teachers/classes/{id}/manage)
 *
 * Preserves 100% of real class actions (İdarə et, Jurnal, Cədvəl, PDF, Fors-Major, Redaktə, Sil),
 * Bulk Schedule Print filter, stats, grade level filters, and full Class Management tabs
 * (Müəllimlər / Sinif Rəhbəri, Tələbələr, Qruplar / Qrup Yarat, Kurikulum).
 */

export const CLASSES_MOBILE_CSS = `
  /* =========================================================
     1. SİNİFLƏR SİYAHISI (/panel/academic/teachers/classes)
     ========================================================= */
  body.idrak-classes-mobile .page-content {
    padding: 8px 12px 96px 12px !important;
  }

  body.idrak-classes-mobile .clm-hidden-desktop,
  body.idrak-classes-mobile #classes_wrapper,
  body.idrak-classes-mobile .page-title-box,
  body.idrak-classes-mobile .row:has(.stat-card),
  body.idrak-classes-mobile form.filtering_form,
  body.idrak-classes-mobile .card:has(#classes),
  body.idrak-classes-mobile .card:has(#filterFormForClassPdf) {
    display: none !important;
  }

  /* When user toggles Bulk Print panel open */
  body.idrak-classes-mobile.clm-print-open .card:has(#filterFormForClassPdf) {
    display: block !important;
    border-radius: 16px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
    overflow: hidden !important;
  }
  body.idrak-classes-mobile.clm-print-open .card:has(#filterFormForClassPdf) .card-header {
    padding: 10px 14px !important;
  }
  body.idrak-classes-mobile.clm-print-open .card:has(#filterFormForClassPdf) .card-body {
    padding: 12px 14px !important;
  }

  /* ── Top Header Card ── */
  .clm-header-card {
    background: linear-gradient(135deg, #0F172A 0%, #1E3A8A 65%, #2563EB 100%);
    border-radius: 20px;
    padding: 14px 16px;
    margin-bottom: 10px;
    color: #FFFFFF;
    box-shadow: 0 8px 24px rgba(30, 58, 138, 0.25);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .clm-header-left {
    display: flex;
    align-items: center;
    gap: 11px;
    min-width: 0;
  }
  .clm-header-icon {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.22);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 19px;
    color: #FFFFFF;
    flex-shrink: 0;
  }
  .clm-header-title {
    font-size: 16px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin: 0;
  }
  .clm-header-sub {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.78);
    margin-top: 2px;
  }
  .clm-header-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .clm-btn-print-toggle {
    background: rgba(255, 255, 255, 0.16);
    border: 1px solid rgba(255, 255, 255, 0.25);
    color: #FFFFFF;
    border-radius: 11px;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    cursor: pointer;
  }
  .clm-btn-print-toggle.active {
    background: #FFFFFF;
    color: #1E3A8A;
  }
  .clm-btn-add {
    background: #10B981;
    border: none;
    color: #FFFFFF;
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 12.5px;
    font-weight: 800;
    display: flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.35);
    cursor: pointer;
  }
  .clm-btn-add:active {
    transform: scale(0.96);
  }

  /* ── Stat Chips Row (3 items) ── */
  .clm-stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 10px;
  }
  .clm-stat-chip {
    background: #FFFFFF;
    border: 1px solid rgba(15, 23, 42, 0.06);
    border-radius: 14px;
    padding: 9px 10px;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 2px 7px rgba(15, 23, 42, 0.03);
  }
  .clm-stat-icon {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    flex-shrink: 0;
  }
  .clm-stat-info {
    min-width: 0;
    line-height: 1.15;
  }
  .clm-stat-val {
    font-size: 14px;
    font-weight: 800;
    color: #0F172A;
  }
  .clm-stat-lbl {
    font-size: 10px;
    font-weight: 600;
    color: #64748B;
    margin-top: 1px;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }

  /* ── Search & Quick Filters ── */
  .clm-search-wrap {
    position: relative;
    margin-bottom: 8px;
  }
  .clm-search-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #94A3B8;
    font-size: 13px;
    pointer-events: none;
  }
  .clm-search-input {
    width: 100%;
    height: 40px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 13px;
    padding: 0 36px 0 36px;
    font-size: 13px;
    color: #0F172A;
    outline: none;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03);
    box-sizing: border-box;
  }
  .clm-search-input:focus {
    border-color: #2563EB;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
  .clm-search-clear {
    position: absolute;
    right: 11px;
    top: 50%;
    transform: translateY(-50%);
    width: 20px;
    height: 20px;
    border-radius: 10px;
    background: #E2E8F0;
    border: none;
    color: #64748B;
    font-size: 11px;
    display: none;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  /* ── Grade Level Horizontal Scroll Pills ── */
  .clm-grades-wrap {
    margin-bottom: 11px;
    overflow-x: auto;
    white-space: nowrap;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 2px;
    display: flex;
    gap: 6px;
  }
  .clm-grades-wrap::-webkit-scrollbar {
    display: none;
  }
  .clm-grade-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 6px 12px;
    border-radius: 10px;
    font-size: 11.5px;
    font-weight: 700;
    border: 1px solid #E2E8F0;
    background: #FFFFFF;
    color: #475569;
    cursor: pointer;
    flex-shrink: 0;
    transition: all 0.15s ease;
  }
  .clm-grade-pill.active {
    background: #2563EB;
    border-color: #2563EB;
    color: #FFFFFF;
    box-shadow: 0 3px 9px rgba(37, 99, 235, 0.28);
  }

  /* ── Class Cards Grid ── */
  .clm-cards-grid {
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .clm-card {
    background: #FFFFFF;
    border-radius: 16px;
    border: 1px solid rgba(15, 23, 42, 0.06);
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.035);
    padding: 13px 14px;
    position: relative;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .clm-card:active {
    transform: scale(0.99);
  }

  /* Card Header */
  .clm-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 9px;
  }
  .clm-badge-title {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .clm-class-tag {
    background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%);
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 0.3px;
    padding: 4px 10px;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(37, 99, 235, 0.22);
  }
  .clm-year-tag {
    font-size: 10.5px;
    font-weight: 700;
    color: #64748B;
    background: #F1F5F9;
    padding: 3px 7px;
    border-radius: 6px;
  }
  .clm-students-badge {
    background: rgba(16, 185, 129, 0.1);
    color: #059669;
    border: 1px solid rgba(16, 185, 129, 0.25);
    font-size: 11.5px;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 8px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  /* Card Details Rows */
  .clm-card-details {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding-bottom: 9px;
    border-bottom: 1px solid #F1F5F9;
  }
  .clm-detail-row {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12px;
    color: #334155;
  }
  .clm-detail-icon {
    width: 20px;
    height: 20px;
    border-radius: 6px;
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    color: #64748B;
    flex-shrink: 0;
  }
  .clm-detail-label {
    color: #64748B;
    font-size: 11px;
    font-weight: 600;
  }
  .clm-detail-val {
    font-weight: 700;
    color: #0F172A;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .clm-room-chip {
    background: #EFF6FF;
    color: #1D4ED8;
    border: 1px solid #DBEAFE;
    padding: 1.5px 6px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 700;
  }

  /* Card Action Buttons */
  .clm-card-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    padding-top: 9px;
  }
  .clm-act-btn {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    height: 34px;
    border-radius: 10px;
    font-size: 11.5px;
    font-weight: 800;
    border: none;
    text-decoration: none !important;
    cursor: pointer;
    box-sizing: border-box;
    transition: transform 0.15s ease;
  }
  .clm-act-btn:active {
    transform: scale(0.96);
  }
  .clm-btn-manage {
    background: #2563EB;
    color: #FFFFFF !important;
    box-shadow: 0 2px 7px rgba(37, 99, 235, 0.25);
  }
  .clm-btn-journal {
    background: #F8FAFC;
    color: #334155 !important;
    border: 1px solid #CBD5E1;
  }
  .clm-btn-schedule {
    background: #FFFBEB;
    color: #B45309 !important;
    border: 1px solid #FDE68A;
  }
  .clm-btn-more {
    width: 34px;
    flex: 0 0 34px;
    height: 34px;
    background: #F1F5F9;
    color: #475569 !important;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    cursor: pointer;
  }

  /* ── Pagination Bar ── */
  .clm-pagination {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 14px;
    background: #FFFFFF;
    padding: 8px 12px;
    border-radius: 14px;
    border: 1px solid #E2E8F0;
  }
  .clm-page-btn {
    height: 34px;
    padding: 0 14px;
    border-radius: 10px;
    background: #F1F5F9;
    border: none;
    color: #1E293B;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
  }
  .clm-page-btn:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .clm-page-info {
    font-size: 12px;
    font-weight: 800;
    color: #475569;
  }

  /* ── Empty State ── */
  .clm-empty-state {
    text-align: center;
    padding: 38px 20px;
    background: #FFFFFF;
    border-radius: 18px;
    border: 1px dashed #CBD5E1;
    margin-top: 10px;
  }
  .clm-empty-icon {
    width: 52px;
    height: 52px;
    border-radius: 18px;
    background: #F1F5F9;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    color: #94A3B8;
    margin-bottom: 10px;
  }
  .clm-empty-title {
    font-size: 14.5px;
    font-weight: 800;
    color: #1E293B;
    margin-bottom: 4px;
  }
  .clm-empty-sub {
    font-size: 12px;
    color: #64748B;
  }

  /* ── Bottom Sheet (More Actions) ── */
  .clm-sheet-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(15, 23, 42, 0.55);
    z-index: 1050;
    backdrop-filter: blur(2px);
    display: none;
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  .clm-sheet-backdrop.show {
    display: block;
    opacity: 1;
  }
  .clm-sheet {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    background: #FFFFFF;
    border-top-left-radius: 22px;
    border-top-right-radius: 22px;
    padding: 16px 18px 30px 18px;
    z-index: 1060;
    box-shadow: 0 -8px 30px rgba(15, 23, 42, 0.2);
    transform: translateY(100%);
    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .clm-sheet.show {
    transform: translateY(0);
  }
  .clm-sheet-handle {
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: #CBD5E1;
    margin: 0 auto 14px auto;
  }
  .clm-sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid #F1F5F9;
  }
  .clm-sheet-title {
    font-size: 16px;
    font-weight: 800;
    color: #0F172A;
    margin: 0;
  }
  .clm-sheet-close {
    width: 28px;
    height: 28px;
    border-radius: 14px;
    background: #F1F5F9;
    border: none;
    color: #64748B;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    cursor: pointer;
  }
  .clm-sheet-item {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 12px 10px;
    border-radius: 12px;
    background: transparent;
    border: none;
    font-size: 13.5px;
    font-weight: 700;
    color: #1E293B;
    text-align: left;
    cursor: pointer;
    text-decoration: none !important;
  }
  .clm-sheet-item:active {
    background: #F8FAFC;
  }
  .clm-sheet-item-icon {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
  }

  /* =========================================================
     2. SİNİF İDARƏETMƏ SƏHİFƏSİ (/classes/{id}/manage) — NATIVE MOBILE
     ========================================================= */
  body.idrak-class-manage-mobile {
    background: #F4F6FB !important;
  }
  body.idrak-class-manage-mobile .page-content {
    padding: 8px 12px 96px 12px !important;
    background: #F4F6FB !important;
  }

  /* Header box -> Sleek Native Hero Card */
  body.idrak-class-manage-mobile .page-title-box {
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 10px !important;
    background: linear-gradient(135deg, #0F172A 0%, #1E3A8A 65%, #2563EB 100%) !important;
    color: #FFFFFF !important;
    padding: 14px 16px !important;
    border-radius: 20px !important;
    margin-bottom: 12px !important;
    box-shadow: 0 8px 22px rgba(15, 23, 42, 0.2) !important;
  }
  body.idrak-class-manage-mobile .page-title-box h4 {
    color: #FFFFFF !important;
    font-size: 16px !important;
    font-weight: 800 !important;
    margin: 0 !important;
    line-height: 1.25 !important;
  }
  body.idrak-class-manage-mobile .page-title-right {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 7px !important;
    margin: 0 !important;
  }
  body.idrak-class-manage-mobile .page-title-right .btn {
    border-radius: 11px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    padding: 7px 12px !important;
    margin: 0 !important;
    border: none !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
  }
  body.idrak-class-manage-mobile .page-title-right .btn-secondary {
    background: rgba(255, 255, 255, 0.16) !important;
    color: #FFFFFF !important;
    border: 1px solid rgba(255, 255, 255, 0.24) !important;
  }
  body.idrak-class-manage-mobile .page-title-right .btn-outline-danger {
    background: rgba(239, 68, 68, 0.2) !important;
    color: #FCA5A5 !important;
    border: 1px solid rgba(248, 113, 113, 0.35) !important;
  }
  body.idrak-class-manage-mobile .page-title-right .btn-warning {
    background: #F59E0B !important;
    color: #0F172A !important;
  }
  body.idrak-class-manage-mobile .page-title-right .dropdown {
    margin-left: 0 !important;
  }
  body.idrak-class-manage-mobile .page-title-right .dropdown-menu {
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.18) !important;
    padding: 6px !important;
  }
  body.idrak-class-manage-mobile .page-title-right .dropdown-item {
    border-radius: 10px !important;
    padding: 9px 12px !important;
    font-size: 13px !important;
  }

  /* Segmented Scrollable Tabs (#class-manage-tabs) */
  body.idrak-class-manage-mobile #class-manage-tabs {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    gap: 7px !important;
    border-bottom: none !important;
    padding: 2px 0 8px 0 !important;
    margin-bottom: 6px !important;
  }
  body.idrak-class-manage-mobile #class-manage-tabs::-webkit-scrollbar {
    display: none;
  }
  body.idrak-class-manage-mobile #class-manage-tabs .nav-item {
    flex: 0 0 auto !important;
  }
  body.idrak-class-manage-mobile #class-manage-tabs .nav-link {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 13px !important;
    color: #475569 !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    padding: 9px 14px !important;
    white-space: nowrap !important;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.03) !important;
  }
  body.idrak-class-manage-mobile #class-manage-tabs .nav-link.active {
    background: #2563EB !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28) !important;
  }
  body.idrak-class-manage-mobile #class-manage-tabs .nav-link::after {
    display: none !important;
  }

  /* Tab Content Cards -> Clean Native White Cards */
  body.idrak-class-manage-mobile .tab-content {
    padding: 0 !important;
    color: #0F172A !important;
  }
  body.idrak-class-manage-mobile .tab-pane .card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 2px 12px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 12px !important;
    overflow: hidden !important;
  }
  body.idrak-class-manage-mobile .tab-pane .card-header {
    background: #FFFFFF !important;
    color: #0F172A !important;
    border-bottom: 1px solid #F1F5F9 !important;
    padding: 13px 15px !important;
  }
  body.idrak-class-manage-mobile .tab-pane .card-header h5,
  body.idrak-class-manage-mobile .tab-pane .card-header .card-title {
    color: #0F172A !important;
    font-size: 14.5px !important;
    font-weight: 800 !important;
    margin: 0 !important;
  }
  body.idrak-class-manage-mobile .tab-pane .card-header .card-title i {
    color: #2563EB !important;
  }
  body.idrak-class-manage-mobile .tab-pane .card-header #add-subject-teacher-row {
    background: #ECFDF5 !important;
    color: #059669 !important;
    border: 1px solid #A7F3D0 !important;
    border-radius: 10px !important;
    font-weight: 800 !important;
    font-size: 12px !important;
    padding: 6px 11px !important;
  }
  body.idrak-class-manage-mobile .tab-pane .card-body {
    padding: 14px !important;
  }
  body.idrak-class-manage-mobile .tab-pane .card-footer {
    background: #F8FAFC !important;
    border-top: 1px solid #F1F5F9 !important;
    padding: 12px 14px !important;
  }
  body.idrak-class-manage-mobile .form-label {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    margin-bottom: 5px !important;
  }
  body.idrak-class-manage-mobile .form-control,
  body.idrak-class-manage-mobile .form-select,
  body.idrak-class-manage-mobile .select2-container--default .select2-selection--single,
  body.idrak-class-manage-mobile .select2-container--default .select2-selection--multiple,
  body.idrak-class-manage-mobile .select2-container--bootstrap-5 .select2-selection {
    border-radius: 12px !important;
    border-color: #E2E8F0 !important;
    min-height: 40px !important;
    font-size: 13px !important;
  }
  body.idrak-class-manage-mobile .btn-primary,
  body.idrak-class-manage-mobile .btn-success {
    border-radius: 12px !important;
    font-weight: 800 !important;
    padding: 10px 16px !important;
    font-size: 13px !important;
    border: none !important;
  }

  /* Subject Teachers Table (#subject-teachers-table) -> Clean Labeled Native Cards */
  body.idrak-class-manage-mobile #subject-teachers-table {
    min-width: 0 !important;
    width: 100% !important;
    border: none !important;
    margin: 0 !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table thead {
    display: none !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody tr {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 8px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 15px !important;
    padding: 12px !important;
    position: relative !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    border: none !important;
    padding: 0 !important;
    text-align: left !important;
    background: transparent !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(1) {
    grid-column: 1 / -1 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #2563EB !important;
    padding-bottom: 4px !important;
    border-bottom: 1px solid #E2E8F0 !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(1)::before {
    content: "Təyinat #";
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(2) {
    grid-column: 1 / -1 !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(2)::before {
    content: "Fənn";
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    color: #64748B;
    margin-bottom: 3px;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(3) {
    grid-column: 1 / -1 !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(3)::before {
    content: "Müəllim";
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    color: #64748B;
    margin-bottom: 3px;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(4)::before {
    content: "Həftəlik Saat";
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    color: #64748B;
    margin-bottom: 3px;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(5)::before {
    content: "Üstünlük Saatı";
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    color: #64748B;
    margin-bottom: 3px;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(6) {
    grid-column: 1 / -1 !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(6)::before {
    content: "Paralel Fənlər (Eyni saatda)";
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    color: #64748B;
    margin-bottom: 3px;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(7) {
    position: absolute !important;
    top: 8px !important;
    right: 10px !important;
    width: auto !important;
  }
  body.idrak-class-manage-mobile #subject-teachers-table tbody td:nth-child(7) .btn {
    width: 28px !important;
    height: 28px !important;
    padding: 0 !important;
    border-radius: 8px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  /* Students Tab: Dual Listbox + Dates Table -> Native Cards */
  body.idrak-class-manage-mobile #students-tab > .row {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    padding: 14px 4px !important;
    margin: 0 0 12px 0 !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
  }
  body.idrak-class-manage-mobile #students-tab hr {
    display: none !important;
  }
  body.idrak-class-manage-mobile .bootstrap-duallistbox-container .box1,
  body.idrak-class-manage-mobile .bootstrap-duallistbox-container .box2 {
    width: 100% !important;
    flex: 0 0 100% !important;
    max-width: 100% !important;
    margin-bottom: 12px !important;
  }
  body.idrak-class-manage-mobile .bootstrap-duallistbox-container select {
    border-radius: 12px !important;
    border-color: #E2E8F0 !important;
    padding: 6px !important;
    font-size: 13px !important;
    min-height: 160px !important;
  }
  body.idrak-class-manage-mobile .bootstrap-duallistbox-container .filter {
    border-radius: 11px !important;
    margin-bottom: 6px !important;
    height: 38px !important;
  }
  body.idrak-class-manage-mobile .dual-listbox__container {
    flex-direction: column !important;
    gap: 8px !important;
  }
  body.idrak-class-manage-mobile .dual-listbox__container > div:first-child,
  body.idrak-class-manage-mobile .dual-listbox__container > div:nth-child(3) {
    width: 100% !important;
  }
  body.idrak-class-manage-mobile .dual-listbox__buttons {
    flex-direction: row !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
  }
  body.idrak-class-manage-mobile .dual-listbox__button {
    flex: 1 1 45% !important;
    width: auto !important;
    border-radius: 10px !important;
    margin-bottom: 0 !important;
  }
  body.idrak-class-manage-mobile #class-students-dates-table {
    border: none !important;
  }
  body.idrak-class-manage-mobile #class-students-dates-table thead {
    display: none !important;
  }
  body.idrak-class-manage-mobile #class-students-dates-table tbody {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }
  body.idrak-class-manage-mobile #class-students-dates-table tbody tr {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 6px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 13px !important;
    padding: 10px 12px !important;
  }
  body.idrak-class-manage-mobile #class-students-dates-table tbody td {
    border: none !important;
    padding: 0 !important;
    background: transparent !important;
  }
  body.idrak-class-manage-mobile #class-students-dates-table tbody td:nth-child(1) {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #94A3B8 !important;
  }
  body.idrak-class-manage-mobile #class-students-dates-table tbody td:nth-child(2) {
    flex: 1 1 70% !important;
    font-size: 13px !important;
    font-weight: 700 !important;
  }
  body.idrak-class-manage-mobile #class-students-dates-table tbody td:nth-child(3) {
    flex: 1 1 auto !important;
  }

  /* Groups Tab (#groups-tab) -> Native Cards & Clean Placeholder */
  body.idrak-class-manage-mobile #class-groups-list {
    padding: 8px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }
  body.idrak-class-manage-mobile #class-groups-list .list-group-item {
    border-radius: 14px !important;
    margin: 0 !important;
    border: 1px solid #E2E8F0 !important;
    padding: 11px 13px !important;
    background: #F8FAFC !important;
  }
  body.idrak-class-manage-mobile #class-groups-list .list-group-item.active {
    background: #EFF6FF !important;
    border-color: #2563EB !important;
    color: #0F172A !important;
    box-shadow: 0 2px 8px rgba(37, 99, 235, 0.14) !important;
  }
  body.idrak-class-manage-mobile #groups-tab .card-footer .btn {
    flex: 1 !important;
    border-radius: 11px !important;
    padding: 9px 12px !important;
    font-weight: 800 !important;
    font-size: 12.5px !important;
  }
  body.idrak-class-manage-mobile #group-placeholder {
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px dashed #CBD5E1 !important;
    padding: 20px 14px !important;
    margin-top: 4px !important;
  }
  body.idrak-class-manage-mobile #group-placeholder i {
    font-size: 24px !important;
    transform: rotate(90deg) !important;
    color: #94A3B8 !important;
  }
  body.idrak-class-manage-mobile #group-management-container {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    padding: 14px !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
  }

  /* Curriculum Tab (#curriculum-tab) -> Native Cards */
  body.idrak-class-manage-mobile #curriculum-form {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    padding: 14px !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
  }
  body.idrak-class-manage-mobile #curriculum-table {
    border: none !important;
    margin-bottom: 8px !important;
  }
  body.idrak-class-manage-mobile #curriculum-table thead th {
    background: #F8FAFC !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    border: none !important;
    border-bottom: 1px solid #E2E8F0 !important;
    padding: 8px !important;
  }
  body.idrak-class-manage-mobile #curriculum-table tbody td {
    border: none !important;
    border-bottom: 1px solid #F1F5F9 !important;
    padding: 9px 8px !important;
    vertical-align: middle !important;
    font-size: 13px !important;
    font-weight: 700 !important;
  }
  body.idrak-class-manage-mobile #curriculum-table tfoot td {
    border: none !important;
    padding: 10px 0 0 0 !important;
  }
  body.idrak-class-manage-mobile #add-curriculum-row,
  body.idrak-class-manage-mobile #curriculum-form button[type="submit"] {
    width: 100% !important;
  }

  /* CRITICAL FIX: All Modals on Manage Page (Qrup Yarat, Redaktə, Birləşdir, Fors-Major) -> Native Bottom Sheets! */
  body.idrak-class-manage-mobile .modal .modal-dialog {
    margin: 0 !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    max-width: 100% !important;
    width: 100% !important;
  }
  body.idrak-class-manage-mobile .modal .modal-content {
    border-radius: 24px 24px 0 0 !important;
    border: none !important;
    max-height: 88vh !important;
    overflow-y: auto !important;
    box-shadow: 0 -10px 35px rgba(15, 23, 42, 0.25) !important;
  }
  body.idrak-class-manage-mobile .modal .modal-header {
    padding: 16px 18px 12px 18px !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }
  body.idrak-class-manage-mobile .modal .modal-title {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }
  body.idrak-class-manage-mobile .modal .modal-body {
    padding: 14px 16px !important;
  }
  /* FIX: Language tabs inside #create-group-modal & #edit-group-modal had d-none d-sm-block hiding the text on mobile! */
  body.idrak-class-manage-mobile .modal .nav-tabs {
    display: flex !important;
    gap: 6px !important;
    border-bottom: none !important;
    margin-bottom: 10px !important;
  }
  body.idrak-class-manage-mobile .modal .nav-tabs .nav-link {
    border-radius: 10px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #475569 !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    padding: 8px 12px !important;
  }
  body.idrak-class-manage-mobile .modal .nav-tabs .nav-link.active {
    background: #2563EB !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
  }
  body.idrak-class-manage-mobile .modal .nav-tabs .nav-link::after {
    display: none !important;
  }
  body.idrak-class-manage-mobile .modal .nav-tabs .nav-link .d-none.d-sm-block {
    display: inline !important;
  }
  body.idrak-class-manage-mobile .modal .tab-content {
    padding: 6px 0 !important;
  }
  body.idrak-class-manage-mobile .modal .px-3 {
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  body.idrak-class-manage-mobile .modal .modal-footer {
    padding: 12px 16px 24px 16px !important;
    border-top: 1px solid #F1F5F9 !important;
    display: flex !important;
    gap: 8px !important;
  }
  body.idrak-class-manage-mobile .modal .modal-footer .btn {
    flex: 1 !important;
    border-radius: 12px !important;
    padding: 11px !important;
    font-weight: 800 !important;
  }
`;

export const CLASSES_MOBILE_JS = `
  (function initClassesMobile() {
    var path = window.location.pathname;
    var isManagePage = (path.includes('/panel/academic/teachers/classes/') || path.includes('/panel/academic/classes/')) && path.includes('/manage');
    var isListPage = (path.includes('/panel/academic/teachers/classes') || path.includes('/panel/academic/classes'))
      && !isManagePage
      && !path.includes('/import');

    /* ── A. MANAGE PAGE ENHANCEMENTS (/classes/{id}/manage) ── */
    if (isManagePage) {
      document.body.classList.add('idrak-class-manage-mobile');
      return;
    }

    if (!isListPage) {
      return;
    }

    /* ── B. CLASSES LIST PAGE (/panel/academic/teachers/classes) ── */
    document.body.classList.add('idrak-classes-mobile');

    var currentGradeFilter = '';
    var currentSearch = '';
    var isBuilding = false;
    var printPanelOpen = false;

    function triggerReal(el) {
      if (!el) return;
      if (window.jQuery) {
        window.jQuery(el).trigger('click');
      } else {
        el.click();
      }
    }

    function parseClassData() {
      var rows = document.querySelectorAll('#classes tbody tr');
      var items = [];

      rows.forEach(function(tr, idx) {
        if (tr.classList.contains('dataTables_empty') || tr.querySelector('.dataTables_empty')) {
          return;
        }

        var cells = tr.querySelectorAll('td');
        if (cells.length < 5) return;

        var offset = (cells[0] && cells[0].querySelector('input[type="checkbox"], .bulk-delete-checkbox')) ? 1 : 0;

        var order = (cells[offset + 0] ? cells[offset + 0].textContent.trim() : '') || String(idx + 1);
        var className = cells[offset + 1] ? cells[offset + 1].textContent.trim() : '';
        if (!className) return;

        var academicYear = cells[offset + 2] ? cells[offset + 2].textContent.trim() : '';
        var studentsCount = cells[offset + 3] ? cells[offset + 3].textContent.trim() : '0';
        var roomText = cells[offset + 4] ? cells[offset + 4].textContent.trim() : '—';
        var teacherText = cells[offset + 5] ? cells[offset + 5].textContent.trim() : 'Təyin edilməyib';
        if (!teacherText) teacherText = 'Təyin edilməyib';

        var manageLink = '';
        var journalLink = '';
        var scheduleLink = '';
        var pdfLink = '';
        var editBtn = null;
        var deleteBtn = null;
        var forsMajorLinks = [];

        var mBtn = tr.querySelector('a[href*="/manage"]');
        if (mBtn) manageLink = mBtn.getAttribute('href') || '';

        var jBtn = tr.querySelector('a[href*="/attendance"], a[href*="operations.attendance"]');
        if (jBtn) journalLink = jBtn.getAttribute('href') || '';

        var sBtn = tr.querySelector('a[href*="/scheduling"]');
        if (sBtn) scheduleLink = sBtn.getAttribute('href') || '';

        var pBtn = tr.querySelector('a[href*="export-schedule-pdf"], a[href*="single_schedule"], a[href*="pdf"]');
        if (pBtn) pdfLink = pBtn.getAttribute('href') || '';

        editBtn = tr.querySelector('a.edit, .btn-outline-success, a[href*="get-form"], .btn-primary:not([href*="manage"])');
        deleteBtn = tr.querySelector('a.delete, .btn-outline-danger.delete, .btn-danger:not([href*="pdf"]), button.delete-btn');

        tr.querySelectorAll('.dropdown-menu a.dropdown-item').forEach(function(item) {
          forsMajorLinks.push({
            title: item.textContent.trim(),
            href: item.getAttribute('href') || '#'
          });
        });

        var gradeNum = parseInt(className, 10);
        var gradeLevel = !isNaN(gradeNum) ? String(gradeNum) : '';

        items.push({
          id: 'clm-item-' + idx,
          order: order,
          className: className,
          gradeLevel: gradeLevel,
          academicYear: academicYear,
          studentsCount: studentsCount,
          roomText: roomText,
          teacherText: teacherText,
          manageLink: manageLink,
          journalLink: journalLink,
          scheduleLink: scheduleLink,
          pdfLink: pdfLink,
          editBtn: editBtn,
          deleteBtn: deleteBtn,
          forsMajorLinks: forsMajorLinks
        });
      });

      return items;
    }

    function getStats() {
      var statCards = document.querySelectorAll('.card.stat-card');
      var total = '0', boys = '0', girls = '0';
      if (statCards.length >= 3) {
        var h1 = statCards[0].querySelector('h5');
        var h2 = statCards[1].querySelector('h5');
        var h3 = statCards[2].querySelector('h5');
        if (h1) total = h1.textContent.trim();
        if (h2) boys = h2.textContent.trim();
        if (h3) girls = h3.textContent.trim();
      }
      return { total: total, boys: boys, girls: girls };
    }

    function buildMobileUI() {
      if (isBuilding) return;
      isBuilding = true;

      var container = document.querySelector('.page-content .container-fluid');
      if (!container) {
        isBuilding = false;
        return;
      }

      var items = parseClassData();
      var stats = getStats();

      var root = document.getElementById('idrak-classes-mobile-root');
      if (!root) {
        root = document.createElement('div');
        root.id = 'idrak-classes-mobile-root';
        container.insertBefore(root, container.firstChild);
      }

      var hasPrintCard = !!document.querySelector('#filterFormForClassPdf');
      var hasAddBtn = !!document.getElementById('open-create-modal');

      var headerHtml =
        '<div class="clm-header-card">' +
          '<div class="clm-header-left">' +
            '<div class="clm-header-icon"><i class="fas fa-chalkboard"></i></div>' +
            '<div>' +
              '<h2 class="clm-header-title">Siniflər</h2>' +
              '<div class="clm-header-sub">' + items.length + ' sinif mövcuddur</div>' +
            '</div>' +
          '</div>' +
          '<div class="clm-header-actions">' +
            (hasPrintCard ? '<button type="button" class="clm-btn-print-toggle ' + (printPanelOpen ? 'active' : '') + '" id="clm-print-toggle" title="Cədvəl çapı"><i class="fas fa-print"></i></button>' : '') +
            (hasAddBtn ? '<button type="button" class="clm-btn-add" id="clm-create-btn"><i class="fas fa-plus"></i> Yeni</button>' : '') +
          '</div>' +
        '</div>';

      var statsHtml =
        '<div class="clm-stats-row">' +
          '<div class="clm-stat-chip">' +
            '<div class="clm-stat-icon" style="background:#EFF6FF;color:#2563EB;"><i class="fas fa-users"></i></div>' +
            '<div class="clm-stat-info"><div class="clm-stat-val">' + stats.total + '</div><div class="clm-stat-lbl">Şagird</div></div>' +
          '</div>' +
          '<div class="clm-stat-chip">' +
            '<div class="clm-stat-icon" style="background:#ECFDF5;color:#059669;"><i class="fas fa-male"></i></div>' +
            '<div class="clm-stat-info"><div class="clm-stat-val">' + stats.boys + '</div><div class="clm-stat-lbl">Oğlan</div></div>' +
          '</div>' +
          '<div class="clm-stat-chip">' +
            '<div class="clm-stat-icon" style="background:#FFF1F2;color:#E11D48;"><i class="fas fa-female"></i></div>' +
            '<div class="clm-stat-info"><div class="clm-stat-val">' + stats.girls + '</div><div class="clm-stat-lbl">Qız</div></div>' +
          '</div>' +
        '</div>';

      var searchHtml =
        '<div class="clm-search-wrap">' +
          '<i class="fas fa-search clm-search-icon"></i>' +
          '<input type="text" class="clm-search-input" id="clm-search-box" placeholder="Sinif, rəhbər və ya otaq axtar..." value="' + (currentSearch || '') + '">' +
          '<button type="button" class="clm-search-clear" id="clm-search-clear"><i class="fas fa-times"></i></button>' +
        '</div>';

      var grades = ['Hamısı', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
      var gradesHtml = '<div class="clm-grades-wrap" id="clm-grades-pills">';
      grades.forEach(function(g) {
        var gVal = g === 'Hamısı' ? '' : g;
        var isActive = currentGradeFilter === gVal;
        gradesHtml +=
          '<button type="button" class="clm-grade-pill ' + (isActive ? 'active' : '') + '" data-grade="' + gVal + '">' +
            (g === 'Hamısı' ? 'Bütün Siniflər' : g + '-ci sinif') +
          '</button>';
      });
      gradesHtml += '</div>';

      var cardsHtml = '<div class="clm-cards-grid" id="clm-cards-container">';
      var visibleCount = 0;

      items.forEach(function(item, idx) {
        if (currentGradeFilter && item.gradeLevel !== currentGradeFilter) return;
        if (currentSearch) {
          var q = currentSearch.toLowerCase();
          if (!item.className.toLowerCase().includes(q) &&
              !item.teacherText.toLowerCase().includes(q) &&
              !item.roomText.toLowerCase().includes(q)) {
            return;
          }
        }

        visibleCount++;

        cardsHtml +=
          '<div class="clm-card" data-idx="' + idx + '">' +
            '<div class="clm-card-header">' +
              '<div class="clm-badge-title">' +
                '<span class="clm-class-tag">' + item.className + '</span>' +
                (item.academicYear ? '<span class="clm-year-tag">' + item.academicYear + '</span>' : '') +
              '</div>' +
              '<span class="clm-students-badge"><i class="fas fa-user-graduate"></i> ' + item.studentsCount + ' şagird</span>' +
            '</div>' +
            '<div class="clm-card-details">' +
              '<div class="clm-detail-row">' +
                '<div class="clm-detail-icon"><i class="fas fa-chalkboard-teacher"></i></div>' +
                '<span class="clm-detail-label">Rəhbər:</span>' +
                '<span class="clm-detail-val">' + item.teacherText + '</span>' +
              '</div>' +
              '<div class="clm-detail-row">' +
                '<div class="clm-detail-icon"><i class="fas fa-door-open"></i></div>' +
                '<span class="clm-detail-label">Otaq:</span>' +
                '<span class="clm-detail-val">' +
                  (item.roomText !== '—' ? '<span class="clm-room-chip">' + item.roomText + '</span>' : '—') +
                '</span>' +
              '</div>' +
            '</div>' +
            '<div class="clm-card-actions">' +
              (item.manageLink ? '<a href="' + item.manageLink + '" class="clm-act-btn clm-btn-manage"><i class="fas fa-tasks"></i> İdarə et</a>' : '') +
              (item.journalLink ? '<a href="' + item.journalLink + '" class="clm-act-btn clm-btn-journal"><i class="fas fa-clipboard-check"></i> Jurnal</a>' : '') +
              (item.scheduleLink ? '<a href="' + item.scheduleLink + '" class="clm-act-btn clm-btn-schedule"><i class="fas fa-calendar-alt"></i> Cədvəl</a>' : '') +
              '<button type="button" class="clm-btn-more" data-idx="' + idx + '" title="Digər əməliyyatlar"><i class="fas fa-ellipsis-v"></i></button>' +
            '</div>' +
          '</div>';
      });

      if (visibleCount === 0) {
        cardsHtml +=
          '<div class="clm-empty-state">' +
            '<div class="clm-empty-icon"><i class="fas fa-school"></i></div>' +
            '<div class="clm-empty-title">Sinif tapılmadı</div>' +
            '<div class="clm-empty-sub">Axtarış parametrlərinə uyğun heç bir sinif mövcud deyil</div>' +
          '</div>';
      }

      cardsHtml += '</div>';

      var paginationHtml = '';
      if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable && window.jQuery.fn.DataTable.isDataTable('#classes')) {
        var dtInfo = window.jQuery('#classes').DataTable().page.info();
        if (dtInfo && dtInfo.pages > 1) {
          paginationHtml =
            '<div class="clm-pagination" id="clm-pagination-bar">' +
              '<button type="button" class="clm-page-btn" id="clm-prev-btn" ' + (dtInfo.page <= 0 ? 'disabled' : '') + '><i class="fas fa-chevron-left"></i> Əvvəlki</button>' +
              '<span class="clm-page-info">' + (dtInfo.page + 1) + ' / ' + dtInfo.pages + '</span>' +
              '<button type="button" class="clm-page-btn" id="clm-next-btn" ' + (dtInfo.page >= dtInfo.pages - 1 ? 'disabled' : '') + '>Növbəti <i class="fas fa-chevron-right"></i></button>' +
            '</div>';
        }
      }

      var sheetHtml =
        '<div class="clm-sheet-backdrop" id="clm-sheet-backdrop"></div>' +
        '<div class="clm-sheet" id="clm-sheet">' +
          '<div class="clm-sheet-handle"></div>' +
          '<div class="clm-sheet-head">' +
            '<h3 class="clm-sheet-title" id="clm-sheet-title">Sinif Əməliyyatları</h3>' +
            '<button type="button" class="clm-sheet-close" id="clm-sheet-close"><i class="fas fa-times"></i></button>' +
          '</div>' +
          '<div class="clm-sheet-body" id="clm-sheet-body"></div>' +
        '</div>';

      root.innerHTML = headerHtml + statsHtml + searchHtml + gradesHtml + cardsHtml + paginationHtml + sheetHtml;

      bindEvents(items);
      isBuilding = false;
    }

    function bindEvents(items) {
      var printToggle = document.getElementById('clm-print-toggle');
      if (printToggle) {
        printToggle.addEventListener('click', function() {
          printPanelOpen = !printPanelOpen;
          document.body.classList.toggle('clm-print-open', printPanelOpen);
          printToggle.classList.toggle('active', printPanelOpen);
        });
      }

      var createBtn = document.getElementById('clm-create-btn');
      if (createBtn) {
        createBtn.addEventListener('click', function() {
          var realAdd = document.getElementById('open-create-modal');
          if (realAdd) triggerReal(realAdd);
        });
      }

      var searchBox = document.getElementById('clm-search-box');
      var clearBtn = document.getElementById('clm-search-clear');
      if (searchBox && clearBtn) {
        if (searchBox.value) clearBtn.style.display = 'inline-flex';
        searchBox.addEventListener('input', function(e) {
          currentSearch = e.target.value;
          clearBtn.style.display = currentSearch ? 'inline-flex' : 'none';
          filterCards();
        });
        clearBtn.addEventListener('click', function() {
          searchBox.value = '';
          currentSearch = '';
          clearBtn.style.display = 'none';
          filterCards();
        });
      }

      var pillsWrap = document.getElementById('clm-grades-pills');
      if (pillsWrap) {
        pillsWrap.addEventListener('click', function(e) {
          var pill = e.target.closest('.clm-grade-pill');
          if (!pill) return;
          pillsWrap.querySelectorAll('.clm-grade-pill').forEach(function(p) {
            p.classList.remove('active');
          });
          pill.classList.add('active');
          currentGradeFilter = pill.getAttribute('data-grade') || '';
          filterCards();
        });
      }

      document.querySelectorAll('.clm-btn-more').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          e.stopPropagation();
          var idx = parseInt(btn.getAttribute('data-idx'), 10);
          var item = items[idx];
          if (item) openBottomSheet(item);
        });
      });

      var sheetClose = document.getElementById('clm-sheet-close');
      var sheetBackdrop = document.getElementById('clm-sheet-backdrop');
      if (sheetClose) sheetClose.addEventListener('click', closeBottomSheet);
      if (sheetBackdrop) sheetBackdrop.addEventListener('click', closeBottomSheet);

      var prevBtn = document.getElementById('clm-prev-btn');
      var nextBtn = document.getElementById('clm-next-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', function() {
          if (window.jQuery && window.jQuery.fn.DataTable.isDataTable('#classes')) {
            window.jQuery('#classes').DataTable().page('previous').draw('page');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function() {
          if (window.jQuery && window.jQuery.fn.DataTable.isDataTable('#classes')) {
            window.jQuery('#classes').DataTable().page('next').draw('page');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      }
    }

    function filterCards() {
      var cards = document.querySelectorAll('.clm-card');
      var visible = 0;
      var query = (currentSearch || '').toLowerCase();

      cards.forEach(function(card) {
        var text = card.textContent.toLowerCase();
        var tag = card.querySelector('.clm-class-tag');
        var className = tag ? tag.textContent.trim() : '';
        var gradeNum = parseInt(className, 10);
        var grade = !isNaN(gradeNum) ? String(gradeNum) : '';

        var matchGrade = !currentGradeFilter || grade === currentGradeFilter;
        var matchSearch = !query || text.includes(query);

        if (matchGrade && matchSearch) {
          card.style.display = 'block';
          visible++;
        } else {
          card.style.display = 'none';
        }
      });

      var emptyEl = document.querySelector('.clm-empty-state');
      if (visible === 0) {
        if (!emptyEl) {
          var grid = document.getElementById('clm-cards-container');
          if (grid) {
            var div = document.createElement('div');
            div.className = 'clm-empty-state';
            div.innerHTML =
              '<div class="clm-empty-icon"><i class="fas fa-school"></i></div>' +
              '<div class="clm-empty-title">Sinif tapılmadı</div>' +
              '<div class="clm-empty-sub">Axtarış parametrlərinə uyğun heç bir sinif mövcud deyil</div>';
            grid.appendChild(div);
          }
        } else {
          emptyEl.style.display = 'block';
        }
      } else if (emptyEl) {
        emptyEl.style.display = 'none';
      }
    }

    function openBottomSheet(item) {
      var titleEl = document.getElementById('clm-sheet-title');
      var bodyEl = document.getElementById('clm-sheet-body');
      var sheet = document.getElementById('clm-sheet');
      var backdrop = document.getElementById('clm-sheet-backdrop');
      if (!sheet || !backdrop || !bodyEl) return;

      if (titleEl) titleEl.textContent = item.className + ' — Sinif Əməliyyatları';

      var html = '';
      if (item.pdfLink) {
        html +=
          '<a href="' + item.pdfLink + '" target="_blank" class="clm-sheet-item">' +
            '<div class="clm-sheet-item-icon" style="background:#FEE2E2;color:#DC2626;"><i class="fas fa-file-pdf"></i></div>' +
            '<div><div>Cədvəli (PDF) Yüklə</div><div style="font-size:11px;color:#64748B;font-weight:500;">Sinfin həftəlik dərs cədvəlini çap et</div></div>' +
          '</a>';
      }
      if (item.editBtn) {
        html +=
          '<button type="button" class="clm-sheet-item" id="clm-sheet-edit-btn">' +
            '<div class="clm-sheet-item-icon" style="background:#EFF6FF;color:#2563EB;"><i class="fas fa-edit"></i></div>' +
            '<div><div>Sinfi Redaktə Et</div><div style="font-size:11px;color:#64748B;font-weight:500;">Ad, otaq və rəhbər tənzimləmələri</div></div>' +
          '</button>';
      }
      if (item.forsMajorLinks && item.forsMajorLinks.length > 0) {
        item.forsMajorLinks.forEach(function(link) {
          var iconClass = 'fa-exclamation-triangle', iconBg = '#FEF3C7', iconColor = '#D97706';
          if (link.title.includes('Fənn')) iconClass = 'fa-ban';
          else if (link.title.includes('Ləğv')) { iconClass = 'fa-times-circle'; iconBg = '#FEE2E2'; iconColor = '#DC2626'; }
          else if (link.title.includes('Bölün')) { iconClass = 'fa-cut'; iconBg = '#E0F2FE'; iconColor = '#0284C7'; }

          html +=
            '<a href="' + link.href + '" class="clm-sheet-item">' +
              '<div class="clm-sheet-item-icon" style="background:' + iconBg + ';color:' + iconColor + ';"><i class="fas ' + iconClass + '"></i></div>' +
              '<div><div>' + link.title + '</div><div style="font-size:11px;color:#64748B;font-weight:500;">Fors-Major dəyişikliyi</div></div>' +
            '</a>';
        });
      }
      if (item.deleteBtn) {
        html +=
          '<button type="button" class="clm-sheet-item" id="clm-sheet-delete-btn" style="color:#DC2626;">' +
            '<div class="clm-sheet-item-icon" style="background:#FEE2E2;color:#DC2626;"><i class="fas fa-trash-alt"></i></div>' +
            '<div><div>Sinifi Sil</div><div style="font-size:11px;color:#EF4444;font-weight:500;">Sistemdən həmişəlik silinəcək</div></div>' +
          '</button>';
      }

      bodyEl.innerHTML = html;

      var editBtn = document.getElementById('clm-sheet-edit-btn');
      if (editBtn && item.editBtn) {
        editBtn.addEventListener('click', function() {
          closeBottomSheet();
          triggerReal(item.editBtn);
        });
      }
      var delBtn = document.getElementById('clm-sheet-delete-btn');
      if (delBtn && item.deleteBtn) {
        delBtn.addEventListener('click', function() {
          closeBottomSheet();
          triggerReal(item.deleteBtn);
        });
      }

      backdrop.classList.add('show');
      sheet.classList.add('show');
    }

    function closeBottomSheet() {
      var sheet = document.getElementById('clm-sheet');
      var backdrop = document.getElementById('clm-sheet-backdrop');
      if (sheet) sheet.classList.remove('show');
      if (backdrop) backdrop.classList.remove('show');
    }

    buildMobileUI();

    if (window.jQuery) {
      window.jQuery(document).on('draw.dt', function(e, settings) {
        if (settings && settings.sTableId === 'classes') {
          setTimeout(buildMobileUI, 40);
        }
      });
    }

    var tableEl = document.getElementById('classes');
    if (tableEl) {
      var obs = new MutationObserver(function() {
        if (!isBuilding) setTimeout(buildMobileUI, 60);
      });
      obs.observe(tableEl, { childList: true, subtree: true });
    }
  })();
`;
