/**
 * ============================================================================
 * 2026-2027 FLAGSHIP MOBILE "MÜQAVİLƏ VƏ SƏNƏDLƏR" / "SƏNƏD İDARƏETMƏSİ" MODULE
 * Covers all pages, designer forms & preview under Contracts & Document Management:
 *  1. /panel/contracts (Əmək Müqavilələri, Əməkdaş Sənəd Seçimi Modalı)
 *  2. /panel/employee_documents (Əməkdaş Sənədləri, Şablon Yükləmələri, Filtrlər)
 *  3. /panel/employee_documents/preview/* (Sənəd Önizləmə, PDF & Fayl Baxışı)
 *  4. /panel/document_types (Sənəd Növləri & İyerarxiya)
 *  5. /panel/document_types/store/* (Sənəd Növü & Dinamik Sahə Konstruktoru)
 *  6. /panel/document_templates (Sənəd Şablonları & Avtomatik Word Formları)
 *  7. /panel/document_templates/store/* (Sənəd Şablonu Redaktoru & Dəyişən Seçimi)
 *
 * Full Native iOS / Android Experience:
 *  - Deep Midnight Navy curved header (#081028 -> #10204A, border-radius 26px)
 *  - Segmented 4-tab quick switcher between all sub-sections
 *  - Horizontal one-tap category filter pills for document groups
 *  - High-end native card components replacing raw desktop tables
 *  - Mobile bottom-sheet adapter for #employeeDocumentsModal
 *  - Full-screen & touch-friendly PDF/File preview experience (Share API, Print, Zoom)
 *  - Mobile-first visual drag-and-drop builder for custom form fields and templates
 *  - Sticky bottom save bar with Safe Area clearance
 *  - Zero-flash before first paint
 * ============================================================================
 */

export const DOCUMENTS_MOBILE_CSS = `
  /* ── 1. GLOBAL CANVAS & LAYOUT RESET ── */
  html.idrak-documents-route,
  body.idrak-documents-page-active,
  body.idrak-documents-page-active .main-content,
  body.idrak-documents-page-active .page-content,
  .idrak-documents-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-documents-route .container-fluid,
  body.idrak-documents-page-active .container-fluid,
  .idrak-documents-page > .container-fluid {
    padding: 0 12px calc(96px + env(safe-area-inset-bottom, 20px)) 12px !important;
    margin-top: 0 !important;
    max-width: 100% !important;
  }

  /* Hide raw desktop header row, desktop page-title-box, desktop breadcrumbs */
  .idrak-documents-page .page-title-box,
  .idrak-documents-page .row:has(.page-title-box),
  .idrak-documents-page .page-title-right,
  .idrak-documents-page .card-header .input-group,
  .idrak-documents-page .dataTables_length,
  .idrak-documents-page .dataTables_filter,
  .idrak-documents-page .dataTables_info,
  .idrak-documents-page .dataTables_paginate,
  .idrak-documents-page .dt-buttons,
  .idrak-documents-page div.dt-buttons,
  .idrak-documents-page .buttons-colvis,
  .idrak-documents-page .btn-group:has(.buttons-colvis),
  .idrak-documents-page .dataTables_wrapper > .row:first-child,
  .idrak-documents-page .dataTables_wrapper > .row:last-child {
    display: none !important;
  }

  /* Hide raw desktop tables while mobile cards are active */
  .idrak-documents-page table#contracts,
  .idrak-documents-page table#employeeDocuments,
  .idrak-documents-page table#documentType,
  .idrak-documents-page table#document_types,
  .idrak-documents-page table#documentTemplate,
  .idrak-documents-page table#document_templates,
  .idrak-documents-page .dataTables_scrollHead,
  .idrak-documents-page .dataTables_scrollBody table {
    display: none !important;
    height: 0 !important;
  }

  /* Card wrapper transparent styling */
  .idrak-documents-page .card:has(#contracts),
  .idrak-documents-page .card:has(#employeeDocuments),
  .idrak-documents-page .card:has(#documentType),
  .idrak-documents-page .card:has(#document_types),
  .idrak-documents-page .card:has(#documentTemplate),
  .idrak-documents-page .card:has(#document_templates) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .idrak-documents-page .card:has(#contracts) > .card-body,
  .idrak-documents-page .card:has(#employeeDocuments) > .card-body,
  .idrak-documents-page .card:has(#documentType) > .card-body,
  .idrak-documents-page .card:has(#document_types) > .card-body,
  .idrak-documents-page .card:has(#documentTemplate) > .card-body,
  .idrak-documents-page .card:has(#document_templates) > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* ── 2. SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER ── */
  #idrak-doc-dark-header {
    margin: 0 0 14px 0 !important;
    padding: 14px 14px 16px 14px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    border-radius: 0 0 26px 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    color: #FFFFFF !important;
  }

  .idoc-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .idoc-brand-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 4px 10px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
  }

  .idoc-brand-pill i {
    color: #60A5FA !important;
    font-size: 12px !important;
  }

  .idoc-top-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .idoc-btn-primary {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    border: none !important;
    border-radius: 12px !important;
    padding: 7px 12px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
    cursor: pointer !important;
  }

  .idoc-btn-primary:active {
    transform: scale(0.97) !important;
  }

  .idoc-btn-icon {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
  }

  .idoc-btn-icon:active {
    background: rgba(255, 255, 255, 0.18) !important;
  }

  .idoc-title-row {
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
  }

  .idoc-main-title {
    font-size: 19px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.4px !important;
    margin: 0 !important;
    line-height: 1.25 !important;
  }

  .idoc-subtitle {
    font-size: 11.5px !important;
    font-weight: 500 !important;
    color: rgba(255, 255, 255, 0.65) !important;
    margin: 0 !important;
  }

  /* Segmented Quick Switcher Tabs */
  .idoc-tabs-container {
    display: flex !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.06) !important;
    padding: 3px !important;
    border-radius: 14px !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    overflow-x: auto !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .idoc-tabs-container::-webkit-scrollbar {
    display: none !important;
  }

  .idoc-tab-item {
    flex: 1 !important;
    min-width: 82px !important;
    padding: 6px 8px !important;
    border-radius: 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    text-align: center !important;
    color: rgba(255, 255, 255, 0.72) !important;
    text-decoration: none !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    white-space: nowrap !important;
    transition: all 0.18s ease !important;
  }

  .idoc-tab-item.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18) !important;
  }

  .idoc-tab-item.active i {
    color: #2563EB !important;
  }

  /* Search Input Wrapper */
  .idoc-search-wrapper {
    position: relative !important;
    width: 100% !important;
  }

  .idoc-search-input {
    width: 100% !important;
    height: 38px !important;
    box-sizing: border-box !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    border-radius: 12px !important;
    padding: 0 12px 0 36px !important;
    color: #FFFFFF !important;
    font-size: 12.5px !important;
    outline: none !important;
  }

  .idoc-search-input::placeholder {
    color: rgba(255, 255, 255, 0.45) !important;
  }

  .idoc-search-icon {
    position: absolute !important;
    left: 12px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    font-size: 12px !important;
    pointer-events: none !important;
  }

  /* ── 3. HORIZONTAL CATEGORY FILTER PILL BAR ── */
  .idoc-category-scroll-bar {
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
    overflow-x: auto !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
    padding: 2px 2px 10px 2px !important;
    margin-bottom: 4px !important;
  }

  .idoc-category-scroll-bar::-webkit-scrollbar {
    display: none !important;
  }

  .idoc-cat-pill {
    padding: 6px 12px !important;
    border-radius: 999px !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    color: #475569 !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    white-space: nowrap !important;
    text-decoration: none !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04) !important;
    transition: all 0.14s ease !important;
  }

  .idoc-cat-pill.active {
    background: #2563EB !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
    box-shadow: 0 3px 8px rgba(37, 99, 235, 0.3) !important;
  }

  .idoc-cat-pill:active {
    transform: scale(0.96) !important;
  }

  /* ── 4. NATIVE CARDS LIST CONTAINER ── */
  .idrak-doc-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }

  /* Universal Document Card */
  .idrak-contract-card,
  .idrak-empdoc-card,
  .idrak-doctype-card,
  .idrak-doctemplate-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
    padding: 14px 14px 12px 14px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    position: relative !important;
    overflow: hidden !important;
    transition: transform 0.14s ease, box-shadow 0.14s ease !important;
  }

  .idrak-contract-card:active,
  .idrak-empdoc-card:active,
  .idrak-doctype-card:active,
  .idrak-doctemplate-card:active {
    transform: scale(0.985) !important;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.06) !important;
  }

  /* Left accent border by status */
  .idrak-contract-card::before,
  .idrak-empdoc-card::before,
  .idrak-doctype-card::before,
  .idrak-doctemplate-card::before {
    content: '' !important;
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 4.5px !important;
    background: #CBD5E1 !important;
  }

  .idrak-contract-card.status-active::before,
  .idrak-empdoc-card.status-active::before,
  .idrak-doctype-card.status-active::before,
  .idrak-doctemplate-card.status-active::before {
    background: #10B981 !important; /* Emerald */
  }

  .idrak-contract-card.status-fixed-term::before,
  .idrak-empdoc-card.status-pending::before {
    background: #F59E0B !important; /* Amber */
  }

  .idrak-contract-card.status-passive::before,
  .idrak-empdoc-card.status-rejected::before,
  .idrak-empdoc-card.status-terminated::before {
    background: #EF4444 !important; /* Rose */
  }

  /* Card Header */
  .idoc-card-header {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .idoc-card-user-info {
    display: flex !important;
    align-items: center !important;
    gap: 9px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .idoc-card-avatar {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    flex-shrink: 0 !important;
    border: 1px solid #DBEAFE !important;
  }

  .idoc-card-titles {
    display: flex !important;
    flex-direction: column !important;
    min-width: 0 !important;
  }

  .idoc-card-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idoc-card-subname {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 1px !important;
  }

  /* Card Meta Information Grid */
  .idoc-meta-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 8px !important;
    background: #F8FAFC !important;
    border-radius: 12px !important;
    padding: 10px !important;
    border: 1px solid #F1F5F9 !important;
  }

  .idoc-meta-item {
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
    min-width: 0 !important;
  }

  .idoc-meta-label {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  .idoc-meta-value {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #1E293B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idoc-meta-value.highlight-salary {
    color: #059669 !important;
    font-weight: 800 !important;
  }

  /* Card Action Toolbar */
  .idoc-card-actions {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 6px !important;
    padding-top: 8px !important;
    border-top: 1px solid #F1F5F9 !important;
    margin-top: 2px !important;
  }

  .idoc-action-btn-primary {
    background: #EFF6FF !important;
    color: #2563EB !important;
    border: 1px solid #DBEAFE !important;
    border-radius: 10px !important;
    padding: 6px 12px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
  }

  .idoc-action-btn-primary:active {
    background: #DBEAFE !important;
  }

  .idoc-action-btn-preview {
    background: #FFFBEB !important;
    color: #D97706 !important;
    border: 1px solid #FDE68A !important;
    border-radius: 10px !important;
    padding: 6px 12px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    text-decoration: none !important;
  }

  .idoc-action-btn-preview:active {
    background: #FDE68A !important;
  }

  .idoc-action-btn-download {
    background: #F0FDF4 !important;
    color: #16A34A !important;
    border: 1px solid #BBF7D0 !important;
    border-radius: 10px !important;
    padding: 6px 12px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
  }

  .idoc-action-btn-download:active {
    background: #DCFCE7 !important;
  }

  .idoc-action-btn-secondary {
    width: 32px !important;
    height: 32px !important;
    border-radius: 9px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    color: #64748B !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    cursor: pointer !important;
  }

  .idoc-action-btn-secondary:active {
    background: #F1F5F9 !important;
    color: #0F172A !important;
  }

  .idoc-action-btn-danger {
    width: 32px !important;
    height: 32px !important;
    border-radius: 9px !important;
    background: #FEF2F2 !important;
    border: 1px solid #FECACA !important;
    color: #DC2626 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    cursor: pointer !important;
  }

  .idoc-action-btn-danger:active {
    background: #FEE2E2 !important;
  }

  /* ── 5. SƏNƏD TİPİ & ŞABLON REDAKTORU (/store/*) MODUL DİZAYNI ── */
  .idrak-doc-store-page {
    background: #F4F7FC !important;
  }

  #idrak-doc-store-header {
    margin: 0 0 14px 0 !important;
    padding: 14px 14px 16px 14px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    border-radius: 0 0 26px 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
    color: #FFFFFF !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  /* Dynamic Field Rows */
  .idrak-doc-store-page .field-row {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 14px !important;
    margin-bottom: 12px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04) !important;
    position: relative !important;
  }

  .idrak-doc-store-page .field-row .drag-handle {
    cursor: grab !important;
    color: #64748B !important;
    font-size: 15px !important;
    padding: 4px !important;
  }

  .idrak-doc-store-page .field-row .delete-field-btn {
    width: 28px !important;
    height: 28px !important;
    border-radius: 8px !important;
    background: #FEE2E2 !important;
    color: #DC2626 !important;
    border: none !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 11px !important;
  }

  .idrak-doc-store-page .field-row .row > [class*="col-"] {
    margin-bottom: 8px !important;
  }

  .idrak-doc-store-page .field-row .form-label {
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    margin-bottom: 3px !important;
    text-transform: uppercase !important;
  }

  .idrak-doc-store-page .field-row .form-control,
  .idrak-doc-store-page .field-row .form-select {
    height: 40px !important;
    border-radius: 10px !important;
    border: 1px solid #CBD5E1 !important;
    font-size: 13px !important;
  }

  /* Options list in builder */
  .idrak-doc-store-page .option-row {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 10px !important;
    padding: 8px 10px !important;
    margin-bottom: 6px !important;
  }

  .idrak-doc-store-page .option-row input {
    height: 36px !important;
    border-radius: 8px !important;
    font-size: 12.5px !important;
  }

  /* Variables buttons in template store */
  #variable-buttons-container {
    background: #FFFFFF !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04) !important;
    padding: 12px 14px !important;
  }

  #variables-list {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
  }

  #variables-list button,
  #variables-list .badge {
    background: #EFF6FF !important;
    color: #2563EB !important;
    border: 1px solid #BFDBFE !important;
    border-radius: 8px !important;
    padding: 6px 10px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
  }

  #variables-list button:active {
    background: #DBEAFE !important;
    transform: scale(0.96) !important;
  }

  /* Sticky Footer for Form Save */
  .idoc-store-sticky-footer {
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 12px)) 16px !important;
    z-index: 1055 !important;
    box-shadow: 0 -4px 14px rgba(0, 0, 0, 0.08) !important;
    display: flex !important;
    gap: 10px !important;
  }

  .idoc-store-sticky-footer .btn {
    flex: 1 !important;
    height: 44px !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    border-radius: 12px !important;
  }

  /* ── 6. SƏNƏDLƏR SEÇİM MODALI (#employeeDocumentsModal) ── */
  #employeeDocumentsModal .modal-dialog {
    margin: 0 !important;
    width: 100% !important;
    max-width: 100% !important;
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    transform: none !important;
  }

  #employeeDocumentsModal .modal-content {
    border-radius: 24px 24px 0 0 !important;
    border: none !important;
    box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.2) !important;
    max-height: 85vh !important;
    padding-bottom: env(safe-area-inset-bottom, 20px) !important;
    background: #F8FAFC !important;
  }

  #employeeDocumentsModal .modal-header {
    background: #FFFFFF !important;
    border-radius: 24px 24px 0 0 !important;
    border-bottom: 1px solid #E2E8F0 !important;
    padding: 16px 18px !important;
  }

  #employeeDocumentsModal .modal-body {
    padding: 14px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .idoc-selection-card {
    background: #FFFFFF !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    padding: 12px 14px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    text-decoration: none !important;
    transition: all 0.15s ease !important;
    margin-bottom: 8px !important;
  }

  .idoc-selection-card:active {
    background: #EFF6FF !important;
    border-color: #3B82F6 !important;
    transform: scale(0.985) !important;
  }

  .idoc-selection-card .idoc-sel-info {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
  }

  .idoc-selection-card .idoc-sel-icon {
    width: 38px !important;
    height: 38px !important;
    border-radius: 10px !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    flex-shrink: 0 !important;
  }

  .idoc-selection-card .idoc-sel-title {
    font-size: 13.5px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .idoc-selection-card .idoc-sel-desc {
    font-size: 11px !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  /* ── 7. FORM RIGHT MODAL ADAPTATION (#cerate-modal) ── */
  #cerate-modal .modal-dialog,
  .modal-right-side {
    max-width: 100vw !important;
    width: 100vw !important;
    margin: 0 !important;
  }

  #cerate-modal .modal-content {
    border-radius: 0 !important;
    height: 100vh !important;
    min-height: 100vh !important;
    padding-bottom: env(safe-area-inset-bottom, 24px) !important;
  }

  #cerate-modal .modal-header {
    background: #081028 !important;
    color: #FFFFFF !important;
    padding: 14px 16px !important;
  }

  #cerate-modal .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15px !important;
    font-weight: 700 !important;
  }

  #cerate-modal .modal-header .btn-close {
    filter: invert(1) !important;
  }

  #cerate-modal .modal-body {
    padding: 16px 14px 90px 14px !important;
    background: #F8FAFC !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  #cerate-modal .modal-footer {
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 12px)) 16px !important;
    z-index: 1055 !important;
    box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.05) !important;
  }

  #cerate-modal .modal-footer .btn {
    flex: 1 !important;
    height: 42px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    border-radius: 12px !important;
  }

  /* ── 8. PDF & FILE PREVIEW SCREEN RESETS (/preview/*) ── */
  body.idrak-preview-page {
    background: #081028 !important;
    margin: 0 !important;
    padding: 0 !important;
    color: #1E293B !important;
  }

  #idrak-native-preview-topbar {
    position: sticky !important;
    top: 0 !important;
    z-index: 1050 !important;
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    padding: 10px 14px calc(12px + env(safe-area-inset-top, 0px)) 14px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25) !important;
    color: #FFFFFF !important;
  }

  .idoc-prev-btn {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    padding: 6px 10px !important;
    border-radius: 10px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
    text-decoration: none !important;
  }

  .idoc-prev-btn:active {
    background: rgba(255, 255, 255, 0.24) !important;
  }

  .idoc-prev-title-box {
    flex: 1 !important;
    min-width: 0 !important;
    text-align: center !important;
  }

  .idoc-prev-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin: 0 !important;
  }

  .idoc-prev-subtitle {
    font-size: 10.5px !important;
    color: rgba(255, 255, 255, 0.6) !important;
    margin: 0 !important;
  }

  .idrak-preview-page .preview-card {
    max-width: 100% !important;
    margin: 10px 10px 80px 10px !important;
    border-radius: 16px !important;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08) !important;
    background: #FFFFFF !important;
    overflow: hidden !important;
  }

  .idrak-preview-page .preview-card .card-header-custom {
    padding: 12px 14px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
  }

  .idrak-preview-page .preview-card .card-body-custom {
    padding: 12px !important;
  }

  .idrak-preview-page .info-table {
    width: 100% !important;
  }

  .idrak-preview-page .info-table tr {
    display: flex !important;
    flex-direction: column !important;
    padding: 6px 0 !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }

  .idrak-preview-page .info-table td:first-child {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    width: 100% !important;
    padding: 0 !important;
    margin-bottom: 2px !important;
  }

  .idrak-preview-page .info-table td:last-child {
    font-size: 13px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    padding: 0 !important;
  }

  .idrak-preview-page .file-embed-wrapper {
    border-radius: 12px !important;
    margin-bottom: 14px !important;
    border: 1px solid #E2E8F0 !important;
    overflow: hidden !important;
  }

  .idrak-preview-page .file-embed-wrapper iframe {
    height: 65vh !important;
    min-height: 480px !important;
    width: 100% !important;
    border: none !important;
  }

  .idrak-preview-page .file-embed-wrapper img {
    width: 100% !important;
    max-height: 70vh !important;
    object-fit: contain !important;
  }

  /* ── 9. FILTER DRAWER ADAPTER ── */
  #idrak-doc-filter-drawer {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.08) !important;
    padding: 14px !important;
    margin-bottom: 12px !important;
    display: none !important;
  }

  #idrak-doc-filter-drawer.open {
    display: block !important;
  }

  /* Empty state */
  .idoc-empty-state {
    text-align: center !important;
    padding: 36px 16px !important;
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px dashed #CBD5E1 !important;
    margin-top: 10px !important;
  }

  .idoc-empty-icon {
    font-size: 38px !important;
    color: #94A3B8 !important;
    margin-bottom: 8px !important;
  }

  .idoc-empty-title {
    font-size: 14px !important;
    font-weight: 700 !important;
    color: #334155 !important;
    margin: 0 0 4px 0 !important;
  }

  .idoc-empty-subtitle {
    font-size: 11.5px !important;
    color: #94A3B8 !important;
    margin: 0 !important;
  }
`;

export const DOCUMENTS_MOBILE_JS = `
  (function () {
    console.log('[IDRAK-MOBILE] Initializing Flagship Contracts & Documents / Sənəd İdarəetməsi Module...');

    var path = window.location.pathname || '';
    var isContractsPage = path.includes('/contracts') && !path.includes('/parent/contracts');
    var isEmpDocsPage = path.includes('/employee_documents') && !path.includes('/preview');
    var isDocPreviewPage = path.includes('/employee_documents/preview');
    var isDocTypesStore = path.includes('/document_types/store');
    var isDocTypesPage = path.includes('/document_types') && !isDocTypesStore;
    var isDocTemplatesStore = path.includes('/document_templates/store');
    var isDocTemplatesPage = path.includes('/document_templates') && !isDocTemplatesStore;

    if (!isContractsPage && !isEmpDocsPage && !isDocPreviewPage && !isDocTypesPage && !isDocTypesStore && !isDocTemplatesPage && !isDocTemplatesStore) {
      return;
    }

    document.documentElement.classList.add('idrak-documents-route');

    // ── CASE A: DOCUMENT PREVIEW PAGE (/preview/*) ──
    if (isDocPreviewPage) {
      document.body.classList.add('idrak-preview-page');

      function initPreviewMobileUI() {
        if (document.getElementById('idrak-native-preview-topbar')) return;

        var desktopTopBar = document.querySelector('.top-bar');
        if (desktopTopBar) {
          desktopTopBar.style.display = 'none';
        }

        var docTitleElem = document.querySelector('.top-bar .doc-title');
        var docTitle = docTitleElem ? docTitleElem.textContent.trim() : 'Sənəd Önizləmə';

        var nativeTopBar = document.createElement('div');
        nativeTopBar.id = 'idrak-native-preview-topbar';
        nativeTopBar.innerHTML =
          '<button type="button" class="idoc-prev-btn" onclick="window.history.length > 1 ? window.history.back() : window.close()">' +
            '<i class="fas fa-chevron-left"></i> Geri' +
          '</button>' +
          '<div class="idoc-prev-title-box">' +
            '<h1 class="idoc-prev-title">' + docTitle + '</h1>' +
            '<p class="idoc-prev-subtitle">İdrak Liseyi Elektron Sənəd</p>' +
          '</div>' +
          '<div style="display:flex; gap:6px;">' +
            '<button type="button" class="idoc-prev-btn" id="idoc-share-btn" title="Paylaş"><i class="fas fa-share-alt"></i></button>' +
            '<button type="button" class="idoc-prev-btn" onclick="window.print()" title="Çap et"><i class="fas fa-print"></i></button>' +
          '</div>';

        document.body.insertBefore(nativeTopBar, document.body.firstChild);

        var shareBtn = document.getElementById('idoc-share-btn');
        if (shareBtn) {
          shareBtn.addEventListener('click', function () {
            if (navigator.share) {
              navigator.share({
                title: docTitle,
                text: 'İdrak Liseyi Elektron Sənəd: ' + docTitle,
                url: window.location.href,
              }).catch(function () {});
            } else {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href).then(function () {
                  alert('Sənəd linki kopyalandı.');
                });
              }
            }
          });
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPreviewMobileUI);
      } else {
        initPreviewMobileUI();
      }
      return;
    }

    // ── CASE B: SƏNƏD TİPİ VƏ ŞABLON REDAKTORU (/store/*) ──
    if (isDocTypesStore || isDocTemplatesStore) {
      document.body.classList.add('idrak-doc-store-page');

      function initStoreMobileUI() {
        if (document.getElementById('idrak-doc-store-header')) return;

        var container = document.querySelector('.page-content > .container-fluid');
        if (!container) return;

        var backRoute = isDocTypesStore ? '/panel/structure/document_types' : '/panel/structure/document_templates';
        var storeTitle = isDocTypesStore ? 'Sənəd Növü Konstruktoru' : 'Sənəd Şablonu Redaktoru';
        var storeSubtitle = isDocTypesStore ? 'Sahələr, tiplər və əlaqəli məlumatlar' : 'Mətn şablonu və dinamik dəyişənlər';

        var header = document.createElement('div');
        header.id = 'idrak-doc-store-header';
        header.innerHTML =
          '<div class="idoc-top-row">' +
            '<a href="' + backRoute + '" class="idoc-prev-btn"><i class="fas fa-arrow-left"></i> Geri</a>' +
            '<button type="button" class="idoc-btn-primary" id="idoc-save-store-btn"><i class="fas fa-save"></i> Yadda Saxla</button>' +
          '</div>' +
          '<div class="idoc-title-row">' +
            '<h1 class="idoc-main-title">' + storeTitle + '</h1>' +
            '<p class="idoc-subtitle">' + storeSubtitle + '</p>' +
          '</div>';

        container.insertBefore(header, container.firstChild);

        // Wire Header Save Button
        var saveBtn = document.getElementById('idoc-save-store-btn');
        if (saveBtn) {
          saveBtn.addEventListener('click', function () {
            var mainForm = document.getElementById('data-form');
            if (mainForm) {
              if (typeof mainForm.requestSubmit === 'function') {
                mainForm.requestSubmit();
              } else {
                mainForm.submit();
              }
            }
          });
        }

        // Add sticky bottom save bar
        if (!document.querySelector('.idoc-store-sticky-footer')) {
          var stickyBar = document.createElement('div');
          stickyBar.className = 'idoc-store-sticky-footer';
          stickyBar.innerHTML =
            '<a href="' + backRoute + '" class="btn btn-outline-secondary d-flex align-items-center justify-content-center" style="max-width:80px;"><i class="fas fa-arrow-left"></i></a>' +
            '<button type="button" class="btn btn-primary d-flex align-items-center justify-content-center gap-2" id="idoc-sticky-save-btn"><i class="fas fa-save"></i> Yadda Saxla</button>';
          document.body.appendChild(stickyBar);

          var stickySaveBtn = document.getElementById('idoc-sticky-save-btn');
          if (stickySaveBtn) {
            stickySaveBtn.addEventListener('click', function () {
              var mainForm = document.getElementById('data-form');
              if (mainForm) {
                if (typeof mainForm.requestSubmit === 'function') {
                  mainForm.requestSubmit();
                } else {
                  mainForm.submit();
                }
              }
            });
          }
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initStoreMobileUI);
      } else {
        initStoreMobileUI();
      }
      return;
    }

    // ── CASE C: LIST PAGES (/contracts, /employee_documents, /document_types, /document_templates) ──
    document.body.classList.add('idrak-documents-page-active', 'idrak-documents-page');

    var pageConfig = {
      title: isContractsPage ? 'Əmək Müqavilələri' : (isEmpDocsPage ? 'Əməkdaş Sənədləri' : (isDocTypesPage ? 'Sənəd Növləri' : 'Sənəd Şablonları')),
      subtitle: isContractsPage ? 'Aktiv və müddətli əmək müqavilələri' : (isEmpDocsPage ? 'Əmrlər, arayışlar və kadr sənədləri' : (isDocTypesPage ? 'Sistemdəki sənəd kateqoriyaları' : 'Avtomatik doldurulan Word şablonları')),
      tableId: isContractsPage ? '#contracts' : (isEmpDocsPage ? '#employeeDocuments' : (isDocTypesPage ? '#documentType, #document_types' : '#documentTemplate, #document_templates')),
    };

    // ── STEP 1: INJECT DEEP MIDNIGHT NAVY HEADER ──
    function injectHeader() {
      if (document.getElementById('idrak-doc-dark-header')) return;

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      var header = document.createElement('div');
      header.id = 'idrak-doc-dark-header';

      var addBtnHtml = '';
      if (isContractsPage) {
        addBtnHtml = '<button type="button" class="idoc-btn-primary" id="idoc-btn-add-item"><i class="fas fa-plus"></i> Yeni Müqavilə</button>';
      } else if (isEmpDocsPage) {
        addBtnHtml = '<button type="button" class="idoc-btn-primary" id="idoc-btn-add-item"><i class="fas fa-plus"></i> Yeni Sənəd</button>';
      } else if (isDocTypesPage) {
        addBtnHtml = '<button type="button" class="idoc-btn-primary" id="idoc-btn-add-item"><i class="fas fa-plus"></i> Yeni Növ</button>';
      } else if (isDocTemplatesPage) {
        addBtnHtml = '<button type="button" class="idoc-btn-primary" id="idoc-btn-add-item"><i class="fas fa-plus"></i> Yeni Şablon</button>';
      }

      header.innerHTML =
        '<div class="idoc-top-row">' +
          '<div class="idoc-brand-pill"><i class="fas fa-file-signature"></i> Sənəd İdarəetməsi</div>' +
          '<div class="idoc-top-actions">' +
            addBtnHtml +
            '<button type="button" class="idoc-btn-icon" id="idoc-btn-filter-toggle" title="Filter"><i class="fas fa-filter"></i></button>' +
          '</div>' +
        '</div>' +
        '<div class="idoc-title-row">' +
          '<h1 class="idoc-main-title">' + pageConfig.title + '</h1>' +
          '<p class="idoc-subtitle">' + pageConfig.subtitle + '</p>' +
        '</div>' +
        '<div class="idoc-tabs-container">' +
          '<a href="/panel/employee/contracts" class="idoc-tab-item ' + (isContractsPage ? 'active' : '') + '"><i class="fas fa-file-contract"></i> Müqavilələr</a>' +
          '<a href="/panel/employee/employee_documents" class="idoc-tab-item ' + (isEmpDocsPage ? 'active' : '') + '"><i class="fas fa-folder-open"></i> Sənədlər</a>' +
          '<a href="/panel/structure/document_types" class="idoc-tab-item ' + (isDocTypesPage ? 'active' : '') + '"><i class="fas fa-tags"></i> Sənəd Növləri</a>' +
          '<a href="/panel/structure/document_templates" class="idoc-tab-item ' + (isDocTemplatesPage ? 'active' : '') + '"><i class="fas fa-file-word"></i> Şablonlar</a>' +
        '</div>' +
        '<div class="idoc-search-wrapper">' +
          '<i class="fas fa-search idoc-search-icon"></i>' +
          '<input type="text" class="idoc-search-input" id="idrak-doc-search" placeholder="Ada, nömrəyə və ya vəzifəyə görə axtar...">' +
        '</div>';

      container.insertBefore(header, container.firstChild);

      // Wire Primary Add Button
      var addBtn = document.getElementById('idoc-btn-add-item');
      if (addBtn) {
        addBtn.addEventListener('click', function () {
          if (isContractsPage) {
            var rawCreateBtn = document.querySelector('a[href*="/contracts/get/form"], button[data-route*="/contracts/get/form"], #open-create-modal');
            if (rawCreateBtn) {
              rawCreateBtn.click();
            } else {
              window.location.href = '/panel/employee/contracts/get/form';
            }
          } else if (isEmpDocsPage) {
            var rawEmpCreateBtn = document.getElementById('open-create-modal') || document.querySelector('button[data-route*="employee_documents/get/form"]');
            if (rawEmpCreateBtn) {
              rawEmpCreateBtn.click();
            } else {
              window.location.href = '/panel/employee/employee_documents/get/form';
            }
          } else if (isDocTypesPage) {
            window.location.href = '/panel/structure/document_types/store';
          } else if (isDocTemplatesPage) {
            window.location.href = '/panel/structure/document_templates/store';
          }
        });
      }

      // Wire Filter Drawer Toggle
      var filterBtn = document.getElementById('idoc-btn-filter-toggle');
      if (filterBtn) {
        filterBtn.addEventListener('click', function () {
          var drawer = document.getElementById('idrak-doc-filter-drawer');
          if (drawer) {
            drawer.classList.toggle('open');
          }
        });
      }

      // Wire Instant Card Search
      var searchInput = document.getElementById('idrak-doc-search');
      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          var term = (e.target.value || '').toLowerCase().trim();
          filterCardsLocally(term);

          var dtSearch = document.querySelector('.dataTables_filter input, #searchTable');
          if (dtSearch && dtSearch.value !== term) {
            dtSearch.value = term;
            $(dtSearch).trigger('input');
          }
        });
      }

      // Adapt Filter Form and Category Pills
      adaptCategoryFilterPills(container, header);
      adaptFilterForm(container, header);
    }

    // ── STEP 2: EXTRACT GROUPED BUTTONS INTO HORIZONTAL PILL BAR ──
    function adaptCategoryFilterPills(container, header) {
      if (document.querySelector('.idoc-category-scroll-bar')) return;

      var groupBtnWrapper = document.querySelector('.page-title-right .btn-group:has(.dropdown-menu a[href*="document_type_id"])');
      if (!groupBtnWrapper) return;

      var links = groupBtnWrapper.querySelectorAll('.dropdown-menu a.dropdown-item');
      if (!links.length) return;

      var scrollBar = document.createElement('div');
      scrollBar.className = 'idoc-category-scroll-bar';

      links.forEach(function (lnk) {
        var href = lnk.getAttribute('href');
        var text = lnk.textContent.trim();
        var isActive = lnk.classList.contains('active');

        var pill = document.createElement('a');
        pill.className = 'idoc-cat-pill ' + (isActive ? 'active' : '');
        pill.href = href;
        pill.innerHTML = (isActive ? '<i class="fas fa-check font-size-11"></i> ' : '') + text;

        scrollBar.appendChild(pill);
      });

      header.parentNode.insertBefore(scrollBar, header.nextSibling);
    }

    // ── STEP 3: ADAPT FILTER FORM INTO DRAWER ──
    function adaptFilterForm(container, header) {
      if (document.getElementById('idrak-doc-filter-drawer')) return;

      var filterForm = document.querySelector('.filter-area, form#filter-form, .filter-form');
      if (!filterForm) return;

      var drawer = document.createElement('div');
      drawer.id = 'idrak-doc-filter-drawer';

      filterForm.parentNode.insertBefore(drawer, filterForm);
      drawer.appendChild(filterForm);
    }

    // ── STEP 4: BUILD CONTRACT CARDS (/panel/contracts) ──
    function buildContractCards() {
      var table = document.querySelector('table#contracts');
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      if (!rows.length) return;

      var listId = 'idrak-contracts-cards-list';
      var list = document.getElementById(listId);
      if (!list) {
        list = document.createElement('div');
        list.id = listId;
        list.className = 'idrak-doc-cards-list';
        table.parentNode.insertBefore(list, table);
      }

      if (rows.length === 1 && (rows[0].classList.contains('dataTables_empty') || rows[0].innerText.includes('Məlumat yoxdur') || rows[0].innerText.includes('tapılmadı'))) {
        list.innerHTML =
          '<div class="idoc-empty-state">' +
            '<i class="fas fa-file-contract idoc-empty-icon"></i>' +
            '<h3 class="idoc-empty-title">Müqavilə tapılmadı</h3>' +
            '<p class="idoc-empty-subtitle">Seçilmiş filtrlərə uyğun heç bir müqavilə qeydə alınmayıb.</p>' +
          '</div>';
        return;
      }

      var cardsHtml = '';
      rows.forEach(function (row, idx) {
        var cells = row.querySelectorAll('td');
        if (!cells || cells.length < 8) return;

        var orderNo = cells[0] ? cells[0].textContent.trim() : (idx + 1);
        var empCode = cells[2] ? cells[2].textContent.trim() : '';
        var fName = cells[3] ? cells[3].textContent.trim() : '';
        var lName = cells[4] ? cells[4].textContent.trim() : '';
        var fatName = cells[5] ? cells[5].textContent.trim() : '';
        var fullName = (fName + ' ' + lName + ' ' + fatName).trim() || 'Əməkdaş';

        var position = cells[6] ? cells[6].textContent.trim() : '—';
        var company = cells[7] ? cells[7].textContent.trim() : '';
        var filial = cells[8] ? cells[8].textContent.trim() : '';
        var structure = cells[9] ? cells[9].textContent.trim() : '';
        var locationStr = [structure, filial].filter(Boolean).join(' • ') || '—';

        var startDate = cells[10] ? cells[10].textContent.trim() : '—';
        var endDate = cells[11] ? cells[11].textContent.trim() : 'Müddətsiz';
        var type = cells[12] ? cells[12].textContent.trim() : '';
        var salary = cells[13] ? cells[13].textContent.trim() : '—';
        var statusBadge = cells[14] ? cells[14].innerHTML : '';
        var actionsCell = cells[cells.length - 1];

        var salaryText = salary;
        if (salary !== '—' && !salary.includes('AZN')) {
          salaryText = salary + ' AZN';
        }

        var statusClass = 'status-active';
        var statusLower = (cells[14] ? cells[14].textContent : '').toLowerCase();
        if (statusLower.includes('xitam') || statusLower.includes('imtina') || statusLower.includes('passiv')) {
          statusClass = 'status-passive';
        } else if (type.toLowerCase().includes('müddətli') || statusLower.includes('gözləyir')) {
          statusClass = 'status-fixed-term';
        }

        var docBtn = actionsCell ? actionsCell.querySelector('.open-doc-modal-btn') : null;
        var docBtnHtml = docBtn ?
          '<button type="button" class="idoc-action-btn-primary open-doc-modal-proxy" data-row-idx="' + idx + '">' +
            '<i class="fas fa-file-alt"></i> Sənədlər' +
          '</button>' : '';

        var editBtn = actionsCell ? actionsCell.querySelector('.edit, a[href*="edit"], a[href*="get/form"]') : null;
        var editBtnHtml = editBtn ?
          '<button type="button" class="idoc-action-btn-secondary edit-proxy" data-row-idx="' + idx + '" title="Düzəliş et">' +
            '<i class="fas fa-pen"></i>' +
          '</button>' : '';

        var deleteBtn = actionsCell ? actionsCell.querySelector('.delete, .delete-btn, [data-url*="delete"]') : null;
        var deleteBtnHtml = deleteBtn ?
          '<button type="button" class="idoc-action-btn-danger delete-proxy" data-row-idx="' + idx + '" title="Sil">' +
            '<i class="fas fa-trash-alt"></i>' +
          '</button>' : '';

        cardsHtml +=
          '<div class="idrak-contract-card ' + statusClass + '" data-search-text="' + (fullName + ' ' + empCode + ' ' + position + ' ' + orderNo).toLowerCase() + '">' +
            '<div class="idoc-card-header">' +
              '<div class="idoc-card-user-info">' +
                '<div class="idoc-card-avatar">' + (fName ? fName.charAt(0) : 'Ə') + '</div>' +
                '<div class="idoc-card-titles">' +
                  '<div class="idoc-card-name">' + fullName + '</div>' +
                  '<div class="idoc-card-subname">Kod: <b>' + (empCode || '—') + '</b> • Müqavilə № ' + orderNo + '</div>' +
                '</div>' +
              '</div>' +
              '<div style="display:flex; flex-direction:column; align-items:flex-end; gap:3px;">' +
                statusBadge +
              '</div>' +
            '</div>' +
            '<div class="idoc-meta-grid">' +
              '<div class="idoc-meta-item">' +
                '<span class="idoc-meta-label">Vəzifə</span>' +
                '<span class="idoc-meta-value">' + position + '</span>' +
              '</div>' +
              '<div class="idoc-meta-item">' +
                '<span class="idoc-meta-label">Struktur / Filial</span>' +
                '<span class="idoc-meta-value">' + locationStr + '</span>' +
              '</div>' +
              '<div class="idoc-meta-item">' +
                '<span class="idoc-meta-label">Müddət</span>' +
                '<span class="idoc-meta-value">' + startDate + ' — ' + (endDate || 'Müddətsiz') + '</span>' +
              '</div>' +
              '<div class="idoc-meta-item">' +
                '<span class="idoc-meta-label">Qross Maaş</span>' +
                '<span class="idoc-meta-value highlight-salary">' + salaryText + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="idoc-card-actions">' +
              '<div>' + docBtnHtml + '</div>' +
              '<div style="display:flex; gap:6px;">' +
                editBtnHtml +
                deleteBtnHtml +
              '</div>' +
            '</div>' +
          '</div>';
      });

      list.innerHTML = cardsHtml;
      wireCardActions(list, table);
    }

    // ── STEP 5: BUILD EMPLOYEE DOCUMENT CARDS (/panel/employee_documents) ──
    function buildEmployeeDocumentCards() {
      var table = document.querySelector('table#employeeDocuments');
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      if (!rows.length) return;

      var listId = 'idrak-empdocs-cards-list';
      var list = document.getElementById(listId);
      if (!list) {
        list = document.createElement('div');
        list.id = listId;
        list.className = 'idrak-doc-cards-list';
        table.parentNode.insertBefore(list, table);
      }

      if (rows.length === 1 && (rows[0].classList.contains('dataTables_empty') || rows[0].innerText.includes('Məlumat yoxdur') || rows[0].innerText.includes('tapılmadı'))) {
        list.innerHTML =
          '<div class="idoc-empty-state">' +
            '<i class="fas fa-folder-open idoc-empty-icon"></i>' +
            '<h3 class="idoc-empty-title">Sənəd tapılmadı</h3>' +
            '<p class="idoc-empty-subtitle">Bu kateqoriyaya uyğun heç bir kadr sənədi qeydə alınmayıb.</p>' +
          '</div>';
        return;
      }

      var cardsHtml = '';
      rows.forEach(function (row, idx) {
        var cells = row.querySelectorAll('td');
        if (!cells || cells.length < 7) return;

        var orderNo = cells[0] ? cells[0].textContent.trim() : (idx + 1);
        var creator = cells[1] ? cells[1].textContent.trim() : '—';
        var empCode = cells[2] ? cells[2].textContent.trim() : '';
        var fName = cells[3] ? cells[3].textContent.trim() : '';
        var lName = cells[4] ? cells[4].textContent.trim() : '';
        var fatName = cells[5] ? cells[5].textContent.trim() : '';
        var fullName = (fName + ' ' + lName + ' ' + fatName).trim() || 'Əməkdaş';

        var docTypeName = cells[6] ? cells[6].textContent.trim() : 'Sənəd';
        var docNumber = cells[7] ? cells[7].textContent.trim() : '№ ' + orderNo;
        var startDate = cells[8] ? cells[8].textContent.trim() : '—';
        var endDate = cells[9] ? cells[9].textContent.trim() : '—';
        var statusBadge = cells[10] ? cells[10].innerHTML : '';
        var actionsCell = cells[cells.length - 1];

        var previewBtn = actionsCell ? actionsCell.querySelector('a[href*="/preview"]') : null;
        var previewUrl = previewBtn ? previewBtn.getAttribute('href') : '';
        var previewBtnHtml = previewUrl ?
          '<a href="' + previewUrl + '" class="idoc-action-btn-preview" target="_blank">' +
            '<i class="fas fa-eye"></i> Baxış' +
          '</a>' : '';

        var downloadDropdown = actionsCell ? actionsCell.querySelector('.dropdown-menu') : null;
        var hasDownloads = downloadDropdown && downloadDropdown.querySelectorAll('a').length > 0;
        var downloadBtnHtml = hasDownloads ?
          '<button type="button" class="idoc-action-btn-download idoc-trigger-downloads" data-row-idx="' + idx + '">' +
            '<i class="fas fa-download"></i> Endir' +
          '</button>' : '';

        var editBtn = actionsCell ? actionsCell.querySelector('.edit, a[href*="edit"], a[href*="get/form"]') : null;
        var editBtnHtml = editBtn ?
          '<button type="button" class="idoc-action-btn-secondary edit-proxy" data-row-idx="' + idx + '" title="Düzəliş et">' +
            '<i class="fas fa-pen"></i>' +
          '</button>' : '';

        var deleteBtn = actionsCell ? actionsCell.querySelector('.delete, .delete-btn, [data-url*="delete"]') : null;
        var deleteBtnHtml = deleteBtn ?
          '<button type="button" class="idoc-action-btn-danger delete-proxy" data-row-idx="' + idx + '" title="Sil">' +
            '<i class="fas fa-trash-alt"></i>' +
          '</button>' : '';

        cardsHtml +=
          '<div class="idrak-empdoc-card status-active" data-search-text="' + (fullName + ' ' + empCode + ' ' + docTypeName + ' ' + docNumber).toLowerCase() + '">' +
            '<div class="idoc-card-header">' +
              '<div class="idoc-card-user-info">' +
                '<div class="idoc-card-avatar" style="background:#F0FDF4; color:#16A34A; border-color:#DCFCE7;">' +
                  '<i class="fas fa-file-alt"></i>' +
                '</div>' +
                '<div class="idoc-card-titles">' +
                  '<div class="idoc-card-name">' + docTypeName + '</div>' +
                  '<div class="idoc-card-subname">№ <b>' + (docNumber || '—') + '</b> • ' + fullName + '</div>' +
                '</div>' +
              '</div>' +
              '<div>' + statusBadge + '</div>' +
            '</div>' +
            '<div class="idoc-meta-grid">' +
              '<div class="idoc-meta-item">' +
                '<span class="idoc-meta-label">Əməkdaş</span>' +
                '<span class="idoc-meta-value">' + fullName + ' (' + (empCode || '—') + ')</span>' +
              '</div>' +
              '<div class="idoc-meta-item">' +
                '<span class="idoc-meta-label">Tərtib Edən</span>' +
                '<span class="idoc-meta-value">' + creator + '</span>' +
              '</div>' +
              '<div class="idoc-meta-item">' +
                '<span class="idoc-meta-label">Başlama Tarixi</span>' +
                '<span class="idoc-meta-value">' + startDate + '</span>' +
              '</div>' +
              '<div class="idoc-meta-item">' +
                '<span class="idoc-meta-label">Bitmə Tarixi</span>' +
                '<span class="idoc-meta-value">' + endDate + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="idoc-card-actions">' +
              '<div style="display:flex; gap:6px;">' +
                previewBtnHtml +
                downloadBtnHtml +
              '</div>' +
              '<div style="display:flex; gap:6px;">' +
                editBtnHtml +
                deleteBtnHtml +
              '</div>' +
            '</div>' +
          '</div>';
      });

      list.innerHTML = cardsHtml;
      wireCardActions(list, table);
      wireDownloadSheets(list, table);
    }

    // ── STEP 6: BUILD DOCUMENT TYPES & TEMPLATES CARDS ──
    function buildGenericDocCards(tableSelector, listId, isTemplate) {
      var table = document.querySelector(tableSelector);
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      if (!rows.length) return;

      var list = document.getElementById(listId);
      if (!list) {
        list = document.createElement('div');
        list.id = listId;
        list.className = 'idrak-doc-cards-list';
        table.parentNode.insertBefore(list, table);
      }

      if (rows.length === 1 && (rows[0].classList.contains('dataTables_empty') || rows[0].innerText.includes('tapılmadı'))) {
        list.innerHTML =
          '<div class="idoc-empty-state">' +
            '<i class="fas fa-tags idoc-empty-icon"></i>' +
            '<h3 class="idoc-empty-title">Məlumat tapılmadı</h3>' +
          '</div>';
        return;
      }

      var cardsHtml = '';
      rows.forEach(function (row, idx) {
        var cells = row.querySelectorAll('td');
        if (!cells || cells.length < 4) return;

        var title = isTemplate ? (cells[3] ? cells[3].textContent.trim() : 'Şablon') : (cells[3] ? cells[3].textContent.trim() : 'Növ');
        var sub = isTemplate ? (cells[2] ? cells[2].textContent.trim() : 'Tip') : (cells[2] ? 'Üst: ' + cells[2].textContent.trim() : '');
        var code = cells[4] ? cells[4].textContent.trim() : '';
        var statusBadge = cells[cells.length - 2] ? cells[cells.length - 2].innerHTML : '';
        var actionsCell = cells[cells.length - 1];

        var editBtn = actionsCell ? actionsCell.querySelector('.edit, a[href*="edit"], a[href*="store"], .btn-outline-success, a:not(.delete):not(.btn-outline-danger)') : null;
        var editHref = editBtn ? (editBtn.getAttribute('href') || '') : '';
        var editBtnHtml = editHref
          ? '<a href="' + editHref + '" class="idoc-action-btn-secondary" style="text-decoration:none; display:inline-flex; align-items:center; gap:4px;"><i class="fas fa-pen"></i> Redaktə</a>'
          : (editBtn ? '<button type="button" class="idoc-action-btn-secondary edit-proxy" data-row-idx="' + idx + '"><i class="fas fa-pen"></i> Redaktə</button>' : '');

        var deleteBtn = actionsCell ? actionsCell.querySelector('.delete, .delete-btn, [data-url*="delete"], .btn-outline-danger') : null;
        var deleteBtnHtml = deleteBtn ? '<button type="button" class="idoc-action-btn-danger delete-proxy" data-row-idx="' + idx + '" title="Sil"><i class="fas fa-trash-alt"></i></button>' : '';

        var hasActions = Boolean(editBtnHtml || deleteBtnHtml);

        cardsHtml +=
          '<div class="idrak-doctype-card status-active" data-search-text="' + (title + ' ' + sub + ' ' + code).toLowerCase() + '">' +
            '<div class="idoc-card-header">' +
              '<div class="idoc-card-user-info">' +
                '<div class="idoc-card-avatar" style="background:' + (isTemplate ? '#EFF6FF; color:#2563EB;' : '#F0FDF4; color:#16A34A;') + '"><i class="fas ' + (isTemplate ? 'fa-file-word' : 'fa-tags') + '"></i></div>' +
                '<div class="idoc-card-titles">' +
                  '<div class="idoc-card-name">' + title + '</div>' +
                  '<div class="idoc-card-subname">' + sub + (code ? ' • Kod: <b>' + code + '</b>' : '') + '</div>' +
                '</div>' +
              '</div>' +
              '<div>' + statusBadge + '</div>' +
            '</div>' +
            (hasActions ?
              '<div class="idoc-card-actions">' +
                '<div></div>' +
                '<div style="display:flex; gap:6px;">' + editBtnHtml + deleteBtnHtml + '</div>' +
              '</div>' : '') +
          '</div>';
      });

      list.innerHTML = cardsHtml;
      wireCardActions(list, table);
    }

    // ── STEP 7: ACTION PROXIES & DOWNLOAD MODALS ──
    function wireCardActions(list, table) {
      list.querySelectorAll('.open-doc-modal-proxy').forEach(function (btn) {
        btn.onclick = function () {
          var rowIdx = this.getAttribute('data-row-idx');
          var rows = table.querySelectorAll('tbody tr');
          if (rows[rowIdx]) {
            var rawBtn = rows[rowIdx].querySelector('.open-doc-modal-btn');
            if (rawBtn) rawBtn.click();
          }
        };
      });

      list.querySelectorAll('.edit-proxy').forEach(function (btn) {
        btn.onclick = function () {
          var rowIdx = this.getAttribute('data-row-idx');
          var rows = table.querySelectorAll('tbody tr');
          if (rows[rowIdx]) {
            var rawEdit = rows[rowIdx].querySelector('.edit, a[href*="edit"], a[href*="get/form"], a[href*="store"]');
            if (rawEdit) rawEdit.click();
          }
        };
      });

      list.querySelectorAll('.delete-proxy').forEach(function (btn) {
        btn.onclick = function () {
          var rowIdx = this.getAttribute('data-row-idx');
          var rows = table.querySelectorAll('tbody tr');
          if (rows[rowIdx]) {
            var rawDel = rows[rowIdx].querySelector('.delete, .delete-btn, [data-url*="delete"]');
            if (rawDel) rawDel.click();
          }
        };
      });
    }

    function wireDownloadSheets(list, table) {
      list.querySelectorAll('.idoc-trigger-downloads').forEach(function (btn) {
        btn.onclick = function () {
          var rowIdx = this.getAttribute('data-row-idx');
          var rows = table.querySelectorAll('tbody tr');
          if (!rows[rowIdx]) return;

          var dropdown = rows[rowIdx].querySelector('.dropdown-menu');
          if (!dropdown) return;

          var links = dropdown.querySelectorAll('a');
          if (!links.length) return;

          var sheetHtml = '<div style="display:flex; flex-direction:column; gap:8px;">';
          links.forEach(function (lnk) {
            var href = lnk.getAttribute('href');
            var txt = lnk.textContent.trim();
            var iconClass = txt.includes('Şablon') ? 'fa-file-word text-primary' : 'fa-file-download text-success';
            sheetHtml +=
              '<a href="' + href + '" class="idoc-selection-card" download>' +
                '<div class="idoc-sel-info">' +
                  '<div class="idoc-sel-icon"><i class="fas ' + iconClass + '"></i></div>' +
                  '<div><div class="idoc-sel-title">' + txt + '</div><div class="idoc-sel-desc">Endirmək üçün toxunun</div></div>' +
                '</div>' +
                '<i class="fas fa-chevron-right text-muted font-size-12"></i>' +
              '</a>';
          });
          sheetHtml += '</div>';

          if (window.Swal) {
            Swal.fire({
              title: '<i class="fas fa-download text-primary me-2"></i>Sənəd Faylları',
              html: sheetHtml,
              showCloseButton: true,
              showConfirmButton: false,
              customClass: {
                popup: 'rounded-4 text-start'
              }
            });
          }
        };
      });
    }

    // ── STEP 8: LOCAL FILTERING ──
    function filterCardsLocally(term) {
      var cards = document.querySelectorAll('.idrak-contract-card, .idrak-empdoc-card, .idrak-doctype-card, .idrak-doctemplate-card');
      cards.forEach(function (card) {
        var text = card.getAttribute('data-search-text') || '';
        if (!term || text.includes(term)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    // ── STEP 9: RE-RENDER ENGINE & MUTATION OBSERVER ──
    function renderCurrentView() {
      injectHeader();
      if (isContractsPage) {
        buildContractCards();
      } else if (isEmpDocsPage) {
        buildEmployeeDocumentCards();
      } else if (isDocTypesPage) {
        buildGenericDocCards('table#documentType, table#document_types', 'idrak-doctypes-cards-list', false);
      } else if (isDocTemplatesPage) {
        buildGenericDocCards('table#documentTemplate, table#document_templates', 'idrak-doctemplates-cards-list', true);
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', renderCurrentView);
    } else {
      renderCurrentView();
    }

    var targetTable = document.querySelector('table#contracts, table#employeeDocuments, table#documentType, table#document_types, table#documentTemplate, table#document_templates');
    if (targetTable) {
      var observer = new MutationObserver(function () {
        renderCurrentView();
      });
      observer.observe(targetTable, { childList: true, subtree: true });
    }

    var pollCount = 0;
    var interval = setInterval(function () {
      pollCount++;
      renderCurrentView();
      if (pollCount > 12) {
        clearInterval(interval);
      }
    }, 700);

  })();
`;
