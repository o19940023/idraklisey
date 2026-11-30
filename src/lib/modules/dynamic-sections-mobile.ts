/**
 * ============================================================================
 * 2026-2027 FLAGSHIP MOBILE "DİNAMİK BÖLMƏLƏR" MODULE
 * Covers all Dynamic Sections, Dynamic Fields & Values under HR & System:
 *  1. /panel/employee/field_groups (Sahə Qrupları / Dinamik Bölmələr)
 *  2. /panel/employee/fields (Sahələr / Dinamik Sahə Təyinatları)
 *  3. /panel/employee/field_values (Dinamik Sahə Dəyərləri & Seçim Seçimləri)
 *  4. Dynamic Form & Group Rendering across all forms (.dynamic-group-instance)
 *
 * Full Native iOS / Android Experience:
 * - Deep Midnight Navy curved header (#081028 -> #10204A, border-radius 26px)
 * - 3-tab segmented quick switcher: [ 🗂️ Sahə Qrupları | ⚙️ Sahələr | 🏷️ Dəyərlər ]
 * - Group filter scroll strip on Fields page for 1-tap filtering
 * - High-density native cards replacing raw desktop tables (#fieldGroups, #field, #fieldValues)
 * - Distinct color-coded badge chips for all 20 FieldType cases (STRING, NUMBER, SELECT, etc.)
 * - Native bottom-sheet adaptation for Form Right Modal and Create Modals
 * - Full touch-friendly styling for all dynamic form inputs and addable instances
 * - Safe Area clearance, smooth gestures, and zero backend modifications
 * ============================================================================
 */

export const DYNAMIC_SECTIONS_MOBILE_CSS = `
  /* ── 1. GLOBAL CANVAS & LAYOUT RESET ── */
  html.idrak-dynamic-route,
  body.idrak-dynamic-page-active,
  body.idrak-dynamic-page-active .main-content,
  body.idrak-dynamic-page-active .page-content,
  .idrak-dynamic-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-dynamic-route .container-fluid,
  body.idrak-dynamic-page-active .container-fluid,
  .idrak-dynamic-page > .container-fluid {
    padding: 0 12px calc(96px + env(safe-area-inset-bottom, 20px)) 12px !important;
    margin-top: 0 !important;
    max-width: 100% !important;
  }

  /* Hide raw desktop header row, desktop page-title-box, desktop breadcrumbs */
  .idrak-dynamic-page .page-title-box,
  .idrak-dynamic-page .row:has(.page-title-box),
  .idrak-dynamic-page .page-title-right,
  .idrak-dynamic-page .dataTables_length,
  .idrak-dynamic-page .dataTables_filter,
  .idrak-dynamic-page .dataTables_info,
  .idrak-dynamic-page .dataTables_paginate,
  .idrak-dynamic-page .dt-buttons,
  .idrak-dynamic-page div.dt-buttons,
  .idrak-dynamic-page .buttons-colvis {
    display: none !important;
  }

  /* Hide raw desktop tables while mobile cards are active */
  .idrak-dynamic-page table#fieldGroups,
  .idrak-dynamic-page table#field,
  .idrak-dynamic-page table#fieldValues,
  .idrak-dynamic-page .dataTables_scrollHead,
  .idrak-dynamic-page .dataTables_scrollBody table {
    display: none !important;
    height: 0 !important;
  }

  /* Card wrapper transparent styling */
  .idrak-dynamic-page .card:has(#fieldGroups),
  .idrak-dynamic-page .card:has(#field),
  .idrak-dynamic-page .card:has(#fieldValues) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .idrak-dynamic-page .card:has(#fieldGroups) > .card-body,
  .idrak-dynamic-page .card:has(#field) > .card-body,
  .idrak-dynamic-page .card:has(#fieldValues) > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* ── 2. SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER ── */
  #idrak-dyn-dark-header {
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

  .idyn-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .idyn-brand-pill {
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

  .idyn-brand-pill i {
    color: #6366F1 !important;
    font-size: 12px !important;
  }

  .idyn-top-actions {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .idyn-btn-add {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: linear-gradient(135deg, #4F46E5 0%, #3B82F6 100%) !important;
    border: none !important;
    border-radius: 12px !important;
    color: #FFFFFF !important;
    padding: 6px 13px !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
    box-shadow: 0 4px 12px rgba(79, 70, 229, 0.35) !important;
    transition: transform 0.15s ease !important;
  }

  .idyn-btn-add:active {
    transform: scale(0.96) !important;
  }

  .idyn-header-title-box {
    display: flex !important;
    flex-direction: column !important;
    gap: 3px !important;
  }

  .idyn-header-title {
    font-size: 19px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
    margin: 0 !important;
    letter-spacing: -0.3px !important;
  }

  .idyn-header-sub {
    font-size: 12px !important;
    color: #94A3B8 !important;
    margin: 0 !important;
  }

  /* 3-Tab Segmented Controls */
  .idyn-tabs-container {
    display: flex !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 3px !important;
    gap: 3px !important;
  }

  .idyn-tab-item {
    flex: 1 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    padding: 8px 6px !important;
    border-radius: 11px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #CBD5E1 !important;
    text-decoration: none !important;
    transition: all 0.18s ease !important;
    white-space: nowrap !important;
  }

  .idyn-tab-item.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2) !important;
  }

  .idyn-tab-item i {
    font-size: 12px !important;
  }

  /* Search row */
  .idyn-controls-row {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .idyn-search-wrapper {
    position: relative !important;
    flex: 1 !important;
  }

  .idyn-search-icon {
    position: absolute !important;
    left: 12px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: #94A3B8 !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .idyn-search-input {
    width: 100% !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    padding: 0 12px 0 34px !important;
    font-size: 12.5px !important;
    color: #FFFFFF !important;
    box-sizing: border-box !important;
    outline: none !important;
  }

  .idyn-search-input::placeholder {
    color: #64748B !important;
  }

  .idyn-search-input:focus {
    border-color: #6366F1 !important;
    background: rgba(255, 255, 255, 0.12) !important;
  }

  /* Group Filter Scroll Strip (Fields page) */
  .idyn-filter-strip {
    display: flex !important;
    gap: 6px !important;
    overflow-x: auto !important;
    padding: 2px 0 4px 0 !important;
    margin-top: -2px !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .idyn-filter-strip::-webkit-scrollbar {
    display: none !important;
  }

  .idyn-filter-chip {
    padding: 5px 12px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #CBD5E1 !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    white-space: nowrap !important;
    text-decoration: none !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
  }

  .idyn-filter-chip.active {
    background: #6366F1 !important;
    border-color: #818CF8 !important;
    color: #FFFFFF !important;
    box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4) !important;
  }

  /* ── 3. DYNAMIC SECTION / FIELD CARDS ── */
  .idrak-dyn-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    margin-bottom: 24px !important;
  }

  .idrak-dyn-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
    padding: 14px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    position: relative !important;
    overflow: hidden !important;
    transition: transform 0.12s ease !important;
  }

  .idrak-dyn-card:active {
    transform: scale(0.99) !important;
  }

  .idrak-dyn-card::before {
    content: '' !important;
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 4.5px !important;
    background: #6366F1 !important;
  }

  .idrak-dyn-card.card-group::before {
    background: #4F46E5 !important;
  }

  .idrak-dyn-card.card-field::before {
    background: #3B82F6 !important;
  }

  .idrak-dyn-card.card-value::before {
    background: #10B981 !important;
  }

  .idyn-card-header {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .idyn-card-user-info {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
  }

  .idyn-card-avatar {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    background: #EEF2FF !important;
    color: #4F46E5 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    font-weight: 800 !important;
    flex-shrink: 0 !important;
    border: 1px solid #C7D2FE !important;
  }

  .idyn-card-titles {
    display: flex !important;
    flex-direction: column !important;
    min-width: 0 !important;
    gap: 2px !important;
  }

  .idyn-card-name {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
    word-break: break-word !important;
  }

  .idyn-card-slug {
    font-size: 11px !important;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    color: #64748B !important;
    background: #F1F5F9 !important;
    padding: 1.5px 6px !important;
    border-radius: 6px !important;
    display: inline-block !important;
    width: fit-content !important;
    max-width: 100% !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* Badges & Chips */
  .idyn-card-badges {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-wrap: wrap !important;
  }

  .idyn-pill {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .idyn-pill-active {
    background: #ECFDF5 !important;
    color: #059669 !important;
    border: 1px solid #A7F3D0 !important;
  }

  .idyn-pill-passive {
    background: #FEF2F2 !important;
    color: #DC2626 !important;
    border: 1px solid #FECACA !important;
  }

  .idyn-pill-addable {
    background: #EFF6FF !important;
    color: #2563EB !important;
    border: 1px solid #BFDBFE !important;
  }

  .idyn-pill-required {
    background: #FFF1F2 !important;
    color: #E11D48 !important;
    border: 1px solid #FECDD3 !important;
  }

  .idyn-pill-type {
    background: #F5F3FF !important;
    color: #7C3AED !important;
    border: 1px solid #DDD6FE !important;
    font-family: ui-monospace, SFMono-Regular, monospace !important;
    font-size: 10px !important;
  }

  .idyn-pill-group {
    background: #F8FAFC !important;
    color: #475569 !important;
    border: 1px solid #E2E8F0 !important;
  }

  /* Actions Bar */
  .idyn-card-actions {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    border-top: 1px solid #F1F5F9 !important;
    padding-top: 10px !important;
    margin-top: 2px !important;
  }

  .idyn-action-btn-primary {
    height: 34px !important;
    padding: 0 12px !important;
    border-radius: 10px !important;
    background: #EEF2FF !important;
    border: 1px solid #C7D2FE !important;
    color: #4F46E5 !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .idyn-action-btn-primary:active {
    background: #E0E7FF !important;
  }

  .idyn-action-btn-secondary {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: #F8FAFC !important;
    border: 1px solid #CBD5E1 !important;
    color: #334155 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
  }

  .idyn-action-btn-secondary:active {
    background: #E2E8F0 !important;
  }

  .idyn-action-btn-danger {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: #FEF2F2 !important;
    border: 1px solid #FECACA !important;
    color: #DC2626 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
  }

  .idyn-action-btn-danger:active {
    background: #FEE2E2 !important;
  }

  /* Empty state */
  .idyn-empty-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px dashed #CBD5E1 !important;
    padding: 36px 20px !important;
    text-align: center !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .idyn-empty-icon {
    font-size: 32px !important;
    color: #94A3B8 !important;
    margin-bottom: 4px !important;
  }

  .idyn-empty-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .idyn-empty-sub {
    font-size: 12px !important;
    color: #64748B !important;
  }

  /* ── 4. DYNAMIC GROUP INSTANCES & FORM RENDERING ENHANCEMENTS ── */
  .dynamic-group-instance {
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px solid #E2E8F0 !important;
    padding: 14px !important;
    margin-bottom: 14px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04) !important;
  }

  .dynamic-group-instance h5 {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .dynamic-group-instance .remove-group-instance-btn {
    border-radius: 10px !important;
    padding: 4px 10px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
  }

  .triggered-field {
    width: 100% !important;
    margin-bottom: 12px !important;
  }

  .triggered-field label.form-label {
    font-size: 12.5px !important;
    font-weight: 700 !important;
    color: #334155 !important;
    margin-bottom: 5px !important;
  }

  .triggered-field .form-control,
  .triggered-field .form-select {
    height: 42px !important;
    border-radius: 12px !important;
    border: 1px solid #CBD5E1 !important;
    font-size: 13.5px !important;
    padding: 0 12px !important;
    background-color: #FFFFFF !important;
    color: #0F172A !important;
    box-sizing: border-box !important;
  }

  .triggered-field textarea.form-control {
    height: auto !important;
    min-height: 80px !important;
    padding: 10px 12px !important;
  }

  /* ── 5. FORM RIGHT MODAL NATIVE BOTTOM SHEET ADAPTER ── */
  .offcanvas.offcanvas-end,
  #form-right-modal,
  .modal:has(form[action*="field_groups"]),
  .modal:has(form[action*="fields"]),
  .modal:has(form[action*="field_values"]) {
    border-radius: 24px 24px 0 0 !important;
    max-height: 88vh !important;
    box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.25) !important;
  }

  .modal-dialog {
    margin: auto auto 0 auto !important;
    max-width: 100% !important;
    width: 100% !important;
  }

  .modal-content {
    border-radius: 24px 24px 0 0 !important;
    border: none !important;
    padding-bottom: env(safe-area-inset-bottom, 20px) !important;
  }

  .modal-header {
    padding: 14px 16px !important;
    border-bottom: 1px solid #E2E8F0 !important;
  }

  .modal-header .modal-title {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .modal-body {
    padding: 16px !important;
    max-height: 72vh !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .modal-footer {
    padding: 10px 16px !important;
    border-top: 1px solid #E2E8F0 !important;
    gap: 8px !important;
  }

  .modal-footer button {
    flex: 1 !important;
    height: 42px !important;
    border-radius: 12px !important;
    font-weight: 700 !important;
  }
`;

export const DYNAMIC_SECTIONS_MOBILE_JS = `
  (function () {
    console.log('[IDRAK-MOBILE] Initializing Flagship Dinamik Bölmələr Module...');

    var path = window.location.pathname || '';
    var isFieldGroupsPage = path.includes('/field_groups');
    var isFieldsPage = path.includes('/fields') && !path.includes('/field_groups') && !path.includes('/field_values');
    var isFieldValuesPage = path.includes('/field_values');

    // Also activate on pages that render dynamic group instances if not on main catalog
    var isDynamicRoute = isFieldGroupsPage || isFieldsPage || isFieldValuesPage;

    if (!isDynamicRoute) {
      // Still apply styling enhancements to standalone dynamic groups if present
      enhanceDynamicFormFields();
      return;
    }

    document.documentElement.classList.add('idrak-dynamic-route');
    document.body.classList.add('idrak-dynamic-page-active', 'idrak-dynamic-page');

    // ── STEP 1: INJECT DEEP MIDNIGHT NAVY CURVED HEADER ──
    function injectHeader() {
      if (document.getElementById('idrak-dyn-dark-header')) return;

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      var header = document.createElement('div');
      header.id = 'idrak-dyn-dark-header';

      var pageTitle = 'Dinamik Bölmələr';
      var pageSub = 'Sistem sahələri və konfiqurasiya';
      var addBtnText = 'Yeni Bölmə';

      if (isFieldGroupsPage) {
        pageTitle = 'Sahə Qrupları';
        pageSub = 'Əməkdaş və sənəd bölmələri';
        addBtnText = 'Yeni Qrup';
      } else if (isFieldsPage) {
        pageTitle = 'Dinamik Sahələr';
        pageSub = 'Bölmələrə aid xüsusi sahələr';
        addBtnText = 'Yeni Sahə';
      } else if (isFieldValuesPage) {
        pageTitle = 'Sahə Dəyərləri';
        pageSub = 'Seçim sahələri üçün dəyərlər';
        addBtnText = 'Yeni Dəyər';
      }

      var addBtnHtml =
        '<button type="button" class="idyn-btn-add" id="idrak-dyn-add-btn">' +
          '<i class="fas fa-plus"></i> ' + addBtnText +
        '</button>';

      var tabsHtml =
        '<div class="idyn-tabs-container">' +
          '<a href="/panel/employee/field_groups" class="idyn-tab-item ' + (isFieldGroupsPage ? 'active' : '') + '"><i class="fas fa-folder"></i> Qruplar</a>' +
          '<a href="/panel/employee/fields" class="idyn-tab-item ' + (isFieldsPage ? 'active' : '') + '"><i class="fas fa-sliders-h"></i> Sahələr</a>' +
          '<a href="/panel/employee/field_values" class="idyn-tab-item ' + (isFieldValuesPage ? 'active' : '') + '"><i class="fas fa-tags"></i> Dəyərlər</a>' +
        '</div>';

      var filterStripHtml = '';
      if (isFieldsPage) {
        filterStripHtml = buildGroupFilterStripHtml();
      }

      header.innerHTML =
        '<div class="idyn-top-row">' +
          '<div class="idyn-brand-pill"><i class="fas fa-cogs"></i> Dinamik Bölmələr</div>' +
          '<div class="idyn-top-actions">' + addBtnHtml + '</div>' +
        '</div>' +
        '<div class="idyn-header-title-box">' +
          '<h1 class="idyn-header-title">' + pageTitle + '</h1>' +
          '<p class="idyn-header-sub">' + pageSub + '</p>' +
        '</div>' +
        tabsHtml +
        filterStripHtml +
        '<div class="idyn-controls-row">' +
          '<div class="idyn-search-wrapper">' +
            '<i class="fas fa-search idyn-search-icon"></i>' +
            '<input type="text" class="idyn-search-input" id="idrak-dyn-search" placeholder="Ada və ya identifikatora görə axtar...">' +
          '</div>' +
        '</div>';

      container.insertBefore(header, container.firstChild);

      // Wire Add Button to desktop real #open-create-modal button
      var addBtnProxy = document.getElementById('idrak-dyn-add-btn');
      if (addBtnProxy) {
        addBtnProxy.addEventListener('click', function () {
          var realAddBtn = document.getElementById('open-create-modal');
          if (realAddBtn) {
            realAddBtn.click();
          } else {
            var anyCreate = document.querySelector('button[data-bs-target*="modal"], a[href*="get/form"], button[data-route*="get.form"]');
            if (anyCreate) anyCreate.click();
          }
        });
      }

      // Wire Instant Search Filter
      var searchInput = document.getElementById('idrak-dyn-search');
      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          var term = (e.target.value || '').toLowerCase().trim();
          filterDynamicCards(term);
        });
      }
    }

    // ── STEP 2: BUILD GROUP FILTER CHIP STRIP (FOR FIELDS PAGE) ──
    function buildGroupFilterStripHtml() {
      // Find group filter buttons from desktop page if rendered
      var groupButtons = document.querySelectorAll('.page-title-right a[href*="group_id="], .btn-group a[href*="group_id="]');
      var currentGroupId = '';
      try {
        var params = new URLSearchParams(window.location.search);
        currentGroupId = params.get('group_id') || '';
      } catch (err) {}

      var chips = '<div class="idyn-filter-strip">';
      chips += '<a href="/panel/employee/fields" class="idyn-filter-chip ' + (!currentGroupId ? 'active' : '') + '">Hamısı</a>';

      groupButtons.forEach(function (btn) {
        var href = btn.getAttribute('href') || '';
        var text = btn.textContent.replace(/\\s+/g, ' ').trim();
        if (!text || text.toLowerCase() === 'hamısı') return;

        var isActive = href.includes('group_id=' + currentGroupId) && currentGroupId !== '';
        chips += '<a href="' + href + '" class="idyn-filter-chip ' + (isActive ? 'active' : '') + '">' + text + '</a>';
      });

      chips += '</div>';
      return chips;
    }

    // ── STEP 3: BUILD FIELD GROUPS CARDS (/panel/employee/field_groups) ──
    function buildFieldGroupsCards() {
      var table = document.querySelector('table#fieldGroups');
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      if (!rows.length) return;

      var listId = 'idrak-field-groups-cards-list';
      var list = document.getElementById(listId);
      if (!list) {
        list = document.createElement('div');
        list.id = listId;
        list.className = 'idrak-dyn-cards-list';
        table.parentNode.insertBefore(list, table);
      }

      var cardsHtml = '';
      rows.forEach(function (row, idx) {
        if (row.classList.contains('dataTables_empty') || row.querySelector('.dataTables_empty')) return;

        var cells = row.querySelectorAll('td');
        if (!cells || cells.length < 3) return;

        var title = cells[2] ? cells[2].textContent.trim() : 'Qrup';
        var adminName = cells[1] ? cells[1].textContent.trim() : '';
        var statusBadge = cells[cells.length - 3] ? cells[cells.length - 3].innerHTML : '';
        var addableBadge = cells[cells.length - 2] ? cells[cells.length - 2].innerHTML : '';
        var actionsCell = cells[cells.length - 1];

        var editBtn = actionsCell ? actionsCell.querySelector('.edit, a[href*="edit"], a[href*="get/form"], button[data-route*="get.form"]') : null;
        var editBtnHtml = editBtn ? '<button type="button" class="idyn-action-btn-secondary idyn-edit-proxy" data-row-idx="' + idx + '"><i class="fas fa-pen"></i></button>' : '';

        var deleteBtn = actionsCell ? actionsCell.querySelector('.delete, .delete-btn, button[onclick*="delete"], a[data-method="delete"]') : null;
        var deleteBtnHtml = deleteBtn ? '<button type="button" class="idyn-action-btn-danger idyn-delete-proxy" data-row-idx="' + idx + '"><i class="fas fa-trash-alt"></i></button>' : '';

        var rowId = row.getAttribute('data-id') || (editBtn ? (editBtn.getAttribute('data-id') || '') : '');

        cardsHtml +=
          '<div class="idrak-dyn-card card-group" data-search-text="' + (title + ' ' + adminName).toLowerCase() + '">' +
            '<div class="idyn-card-header">' +
              '<div class="idyn-card-user-info">' +
                '<div class="idyn-card-avatar"><i class="fas fa-layer-group"></i></div>' +
                '<div class="idyn-card-titles">' +
                  '<div class="idyn-card-name">' + title + '</div>' +
                  (adminName ? '<div class="idyn-card-slug"><i class="fas fa-user-shield me-1"></i>' + adminName + '</div>' : '') +
                '</div>' +
              '</div>' +
              '<div class="idyn-card-badges">' + statusBadge + '</div>' +
            '</div>' +
            '<div class="idyn-card-badges">' +
              addableBadge +
            '</div>' +
            '<div class="idyn-card-actions">' +
              (rowId ? '<a href="/panel/employee/fields?group_id=' + rowId + '" class="idyn-action-btn-primary"><i class="fas fa-sliders-h"></i> Sahələrə Baxış</a>' : '<span></span>') +
              '<div style="display:flex; gap:6px;">' + editBtnHtml + deleteBtnHtml + '</div>' +
            '</div>' +
          '</div>';
      });

      if (!cardsHtml) {
        cardsHtml =
          '<div class="idyn-empty-card">' +
            '<div class="idyn-empty-icon"><i class="fas fa-folder-open"></i></div>' +
            '<div class="idyn-empty-title">Sahə qrupu tapılmadı</div>' +
            '<div class="idyn-empty-sub">Yuxarıdakı "Yeni Qrup" düyməsi ilə yeni dinamik bölmə yarada bilərsiniz</div>' +
          '</div>';
      }

      list.innerHTML = cardsHtml;
      wireProxyButtons(list, table);
    }

    // ── STEP 4: BUILD FIELDS CARDS (/panel/employee/fields) ──
    function buildFieldsCards() {
      var table = document.querySelector('table#field');
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      if (!rows.length) return;

      var listId = 'idrak-fields-cards-list';
      var list = document.getElementById(listId);
      if (!list) {
        list = document.createElement('div');
        list.id = listId;
        list.className = 'idrak-dyn-cards-list';
        table.parentNode.insertBefore(list, table);
      }

      var cardsHtml = '';
      rows.forEach(function (row, idx) {
        if (row.classList.contains('dataTables_empty') || row.querySelector('.dataTables_empty')) return;

        var cells = row.querySelectorAll('td');
        if (!cells || cells.length < 5) return;

        var groupTitle = cells[2] ? cells[2].textContent.trim() : 'Qrup';
        var fieldTitle = cells[3] ? cells[3].textContent.trim() : 'Sahə';
        var fieldType = cells[4] ? cells[4].textContent.trim() : 'STRING';
        var identifier = cells[5] ? cells[5].textContent.trim() : '';

        // Status badges
        var addableBadge = cells[cells.length - 5] ? cells[cells.length - 5].innerHTML : '';
        var activeBadge = cells[cells.length - 4] ? cells[cells.length - 4].innerHTML : '';
        var requiredBadge = cells[cells.length - 3] ? cells[cells.length - 3].innerHTML : '';
        var onTableBadge = cells[cells.length - 2] ? cells[cells.length - 2].innerHTML : '';
        var actionsCell = cells[cells.length - 1];

        var editBtn = actionsCell ? actionsCell.querySelector('.edit, a[href*="edit"], a[href*="get/form"], button[data-route*="get.form"]') : null;
        var editBtnHtml = editBtn ? '<button type="button" class="idyn-action-btn-secondary idyn-edit-proxy" data-row-idx="' + idx + '"><i class="fas fa-pen"></i></button>' : '';

        var deleteBtn = actionsCell ? actionsCell.querySelector('.delete, .delete-btn, button[onclick*="delete"], a[data-method="delete"]') : null;
        var deleteBtnHtml = deleteBtn ? '<button type="button" class="idyn-action-btn-danger idyn-delete-proxy" data-row-idx="' + idx + '"><i class="fas fa-trash-alt"></i></button>' : '';

        // Type icon mapping
        var typeIcon = 'fa-font';
        if (fieldType.includes('NUMBER') || fieldType.includes('PRICE') || fieldType.includes('YEAR')) typeIcon = 'fa-hashtag';
        else if (fieldType.includes('DATE')) typeIcon = 'fa-calendar-alt';
        else if (fieldType.includes('SELECT')) typeIcon = 'fa-list-ul';
        else if (fieldType.includes('CHECKBOX') || fieldType.includes('RADIO')) typeIcon = 'fa-check-square';
        else if (fieldType.includes('FILE') || fieldType.includes('IMAGE') || fieldType.includes('VIDEO')) typeIcon = 'fa-paperclip';
        else if (fieldType.includes('PHONE')) typeIcon = 'fa-phone';
        else if (fieldType.includes('EMAIL')) typeIcon = 'fa-envelope';
        else if (fieldType.includes('EDITOR') || fieldType.includes('TEXTAREA')) typeIcon = 'fa-align-left';

        cardsHtml +=
          '<div class="idrak-dyn-card card-field" data-search-text="' + (fieldTitle + ' ' + identifier + ' ' + groupTitle + ' ' + fieldType).toLowerCase() + '">' +
            '<div class="idyn-card-header">' +
              '<div class="idyn-card-user-info">' +
                '<div class="idyn-card-avatar" style="background:#EFF6FF; color:#2563EB; border-color:#BFDBFE;"><i class="fas ' + typeIcon + '"></i></div>' +
                '<div class="idyn-card-titles">' +
                  '<div class="idyn-card-name">' + fieldTitle + '</div>' +
                  (identifier ? '<div class="idyn-card-slug">#' + identifier + '</div>' : '') +
                '</div>' +
              '</div>' +
              '<div class="idyn-card-badges">' + activeBadge + '</div>' +
            '</div>' +
            '<div class="idyn-card-badges">' +
              '<span class="idyn-pill idyn-pill-group"><i class="fas fa-folder-open"></i> ' + groupTitle + '</span>' +
              '<span class="idyn-pill idyn-pill-type">' + fieldType + '</span>' +
              requiredBadge +
              addableBadge +
            '</div>' +
            '<div class="idyn-card-actions">' +
              '<span style="font-size:11px; color:#64748B;">' + (onTableBadge || '') + '</span>' +
              '<div style="display:flex; gap:6px;">' + editBtnHtml + deleteBtnHtml + '</div>' +
            '</div>' +
          '</div>';
      });

      if (!cardsHtml) {
        cardsHtml =
          '<div class="idyn-empty-card">' +
            '<div class="idyn-empty-icon"><i class="fas fa-sliders-h"></i></div>' +
            '<div class="idyn-empty-title">Dinamik sahə tapılmadı</div>' +
            '<div class="idyn-empty-sub">Yuxarıdakı "Yeni Sahə" düyməsi ilə bölməyə yeni sahə əlavə edin</div>' +
          '</div>';
      }

      list.innerHTML = cardsHtml;
      wireProxyButtons(list, table);
    }

    // ── STEP 5: BUILD FIELD VALUES CARDS (/panel/employee/field_values) ──
    function buildFieldValuesCards() {
      var table = document.querySelector('table#fieldValues');
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      if (!rows.length) return;

      var listId = 'idrak-field-values-cards-list';
      var list = document.getElementById(listId);
      if (!list) {
        list = document.createElement('div');
        list.id = listId;
        list.className = 'idrak-dyn-cards-list';
        table.parentNode.insertBefore(list, table);
      }

      var cardsHtml = '';
      rows.forEach(function (row, idx) {
        if (row.classList.contains('dataTables_empty') || row.querySelector('.dataTables_empty')) return;

        var cells = row.querySelectorAll('td');
        if (!cells || cells.length < 3) return;

        var valTitle = cells[cells.length - 3] ? cells[cells.length - 3].textContent.trim() : 'Dəyər';
        var statusBadge = cells[cells.length - 2] ? cells[cells.length - 2].innerHTML : '';
        var actionsCell = cells[cells.length - 1];

        var editBtn = actionsCell ? actionsCell.querySelector('.edit, a[href*="edit"], a[href*="get/form"], button[data-route*="get.form"]') : null;
        var editBtnHtml = editBtn ? '<button type="button" class="idyn-action-btn-secondary idyn-edit-proxy" data-row-idx="' + idx + '"><i class="fas fa-pen"></i></button>' : '';

        var deleteBtn = actionsCell ? actionsCell.querySelector('.delete, .delete-btn, button[onclick*="delete"], a[data-method="delete"]') : null;
        var deleteBtnHtml = deleteBtn ? '<button type="button" class="idyn-action-btn-danger idyn-delete-proxy" data-row-idx="' + idx + '"><i class="fas fa-trash-alt"></i></button>' : '';

        cardsHtml +=
          '<div class="idrak-dyn-card card-value" data-search-text="' + valTitle.toLowerCase() + '">' +
            '<div class="idyn-card-header">' +
              '<div class="idyn-card-user-info">' +
                '<div class="idyn-card-avatar" style="background:#ECFDF5; color:#059669; border-color:#A7F3D0;"><i class="fas fa-tag"></i></div>' +
                '<div class="idyn-card-titles">' +
                  '<div class="idyn-card-name">' + valTitle + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="idyn-card-badges">' + statusBadge + '</div>' +
            '</div>' +
            '<div class="idyn-card-actions">' +
              '<span></span>' +
              '<div style="display:flex; gap:6px;">' + editBtnHtml + deleteBtnHtml + '</div>' +
            '</div>' +
          '</div>';
      });

      list.innerHTML = cardsHtml;
      wireProxyButtons(list, table);
    }

    // ── STEP 6: WIRE EDIT / DELETE PROXY BUTTONS ──
    function wireProxyButtons(list, table) {
      var rows = table.querySelectorAll('tbody tr');

      list.querySelectorAll('.idyn-edit-proxy').forEach(function (btn) {
        btn.onclick = function (e) {
          e.stopPropagation();
          var idx = parseInt(this.getAttribute('data-row-idx'), 10);
          if (rows[idx]) {
            var realBtn = rows[idx].querySelector('.edit, a[href*="edit"], a[href*="get/form"], button[data-route*="get.form"]');
            if (realBtn) realBtn.click();
          }
        };
      });

      list.querySelectorAll('.idyn-delete-proxy').forEach(function (btn) {
        btn.onclick = function (e) {
          e.stopPropagation();
          var idx = parseInt(this.getAttribute('data-row-idx'), 10);
          if (rows[idx]) {
            var realBtn = rows[idx].querySelector('.delete, .delete-btn, button[onclick*="delete"], a[data-method="delete"]');
            if (realBtn) realBtn.click();
          }
        };
      });
    }

    // ── STEP 7: LOCAL FILTERING ──
    function filterDynamicCards(term) {
      var cards = document.querySelectorAll('.idrak-dyn-card');
      cards.forEach(function (card) {
        var text = card.getAttribute('data-search-text') || '';
        if (!term || text.includes(term)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    // ── STEP 8: ENHANCE DYNAMIC FORM FIELDS ON ANY FORM ──
    function enhanceDynamicFormFields() {
      // Find all dynamic group instances (.dynamic-group-instance)
      var instances = document.querySelectorAll('.dynamic-group-instance');
      instances.forEach(function (instance) {
        instance.classList.add('mobile-enhanced');

        // Style the remove button cleanly
        var removeBtn = instance.querySelector('.remove-group-instance-btn');
        if (removeBtn) {
          removeBtn.classList.add('idyn-action-btn-danger');
        }
      });
    }

    // ── STEP 9: RE-RENDER CONTROLLER ──
    function renderCurrentView() {
      injectHeader();
      if (isFieldGroupsPage) {
        buildFieldGroupsCards();
      } else if (isFieldsPage) {
        buildFieldsCards();
      } else if (isFieldValuesPage) {
        buildFieldValuesCards();
      }
      enhanceDynamicFormFields();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', renderCurrentView);
    } else {
      renderCurrentView();
    }

    // Observe tables for DataTables redraws
    var tables = document.querySelectorAll('table#fieldGroups, table#field, table#fieldValues');
    tables.forEach(function (tbl) {
      var observer = new MutationObserver(function () {
        renderCurrentView();
      });
      observer.observe(tbl, { childList: true, subtree: true });
    });

    // Settle interval
    var pollCount = 0;
    var interval = setInterval(function () {
      pollCount++;
      renderCurrentView();
      if (pollCount > 15) {
        clearInterval(interval);
      }
    }, 600);

  })();
`;
