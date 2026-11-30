/**
 * ============================================================================
 * 2026-2027 FLAGSHIP MOBILE "SİSTEM VƏ LOGLAR → ADMİN VƏ VƏZİFƏLƏR" MODULE
 *
 * Covers:
 *  1. /panel/admins (Administratorlar siyahısı və idarəetmə)
 *  2. /panel/admins/roles (Vəzifələr və Rollar)
 *  3. /panel/admins/roles/store/* (Vəzifə icazələri matrisi və redaktor)
 *  4. /panel/admins/roles/{item}/users (Rola aid istifadəçilər)
 *  5. /panel/admins/roles/{item}/users/.../permissions (Fərdi istifadəçi icazələri)
 *  6. /panel/admins/permissions (Sistem icazələri kataloqu)
 *  7. /panel/file-logs (Sistem və fayl loqları)
 *
 * 100% Mobile UX Standards:
 * - Deep Midnight Navy curved header with swift tab switcher (Adminlər, Vəzifələr, İcazələr)
 * - Exact .col-* column parsing (zero index shift on Super Admin bulk checkbox)
 * - Accurate action button labels (İstifadəçilər, Düzəliş et, Sil, İcazələr)
 * - Hides raw desktop table completely to prevent duplicate list rendering
 * - Full-height mobile modal adapters for Admin form & Role Assignment form
 * - Touch-optimized permission accordion with category chips and sticky save footer
 * - Zero backend changes: 100% native client-side transformation
 * ============================================================================
 */

export const SYSTEM_ADMIN_MOBILE_CSS = `
  /* ── 1. GLOBAL LAYOUT & VIEWPORT RESETS ── */
  html.idrak-admin-roles-route,
  body.idrak-admin-roles-active,
  body.idrak-admin-roles-active .main-content,
  body.idrak-admin-roles-active .page-content,
  .idrak-admin-roles-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  html.idrak-admin-roles-route .container-fluid,
  body.idrak-admin-roles-active .container-fluid,
  .idrak-admin-roles-page > .container-fluid {
    padding: 0 12px calc(96px + env(safe-area-inset-bottom, 20px)) 12px !important;
    margin-top: 0 !important;
    max-width: 100% !important;
  }

  /* Hide raw desktop headers, datatable chrome, and raw tables so there is ZERO duplication */
  .idrak-admin-roles-page .page-title-box,
  .idrak-admin-roles-page .row:has(.page-title-box),
  .idrak-admin-roles-page .page-title-right,
  .idrak-admin-roles-page .dataTables_length,
  .idrak-admin-roles-page .dataTables_filter,
  .idrak-admin-roles-page .dataTables_info,
  .idrak-admin-roles-page .dataTables_paginate,
  .idrak-admin-roles-page .dt-buttons,
  .idrak-admin-roles-page .datatable-header-tools,
  .idrak-admin-roles-page .dataTables_wrapper > .row:first-child,
  .idrak-admin-roles-page:not(.idrak-role-store-page) table#admins,
  .idrak-admin-roles-page:not(.idrak-role-store-page) table#roles,
  .idrak-admin-roles-page:not(.idrak-role-store-page) table#permissions,
  .idrak-admin-roles-page:not(.idrak-role-store-page) table#filelogs,
  .idrak-admin-roles-page.idrak-role-users-page table.table {
    display: none !important;
  }

  /* Clean outer card wrapper around cards list */
  .idrak-admin-roles-page:not(.idrak-role-store-page) .card:has(#idrak-adm-cards-container) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin-bottom: 0 !important;
  }

  .idrak-admin-roles-page:not(.idrak-role-store-page) .card:has(#idrak-adm-cards-container) > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* ── 2. DEEP MIDNIGHT NAVY MOBILE HERO HEADER ── */
  #idrak-adm-dark-header {
    background: linear-gradient(180deg, #081028 0%, #0d1a3a 100%) !important;
    margin: 0 -12px 14px -12px !important;
    padding: calc(10px + env(safe-area-inset-top, 0px)) 14px 18px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 8px 24px rgba(8, 16, 40, 0.22) !important;
    color: #FFFFFF !important;
    position: relative !important;
    z-index: 20 !important;
  }

  .iadm-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 8px !important;
  }

  .iadm-brand-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #E2E8F0 !important;
    letter-spacing: 0.3px !important;
  }

  .iadm-top-actions {
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
  }

  .iadm-btn-primary {
    background: #2563EB !important;
    color: #FFFFFF !important;
    border: none !important;
    border-radius: 12px !important;
    padding: 7px 13px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35) !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .iadm-btn-primary:active {
    transform: scale(0.97) !important;
    background: #1D4ED8 !important;
  }

  .iadm-btn-icon {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
    text-decoration: none !important;
  }

  .iadm-title-row {
    margin-bottom: 12px !important;
  }

  .iadm-main-title {
    font-size: 20px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    letter-spacing: -0.4px !important;
    line-height: 1.25 !important;
  }

  .iadm-subtitle {
    font-size: 11.5px !important;
    color: rgba(255, 255, 255, 0.72) !important;
    margin: 2px 0 0 0 !important;
    font-weight: 500 !important;
  }

  /* 3 Sub-page Tabs Container (Adminlər, Vəzifələr, İcazələr) */
  .iadm-tabs-container {
    display: flex !important;
    align-items: center !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 14px !important;
    padding: 3px !important;
    gap: 3px !important;
    margin-bottom: 12px !important;
  }

  .iadm-tab-item {
    flex: 1 !important;
    text-align: center !important;
    padding: 7px 6px !important;
    border-radius: 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.75) !important;
    text-decoration: none !important;
    white-space: nowrap !important;
    transition: all 0.2s ease !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
  }

  .iadm-tab-item.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
  }

  /* Search Input in Header */
  .iadm-search-wrapper {
    position: relative !important;
    width: 100% !important;
  }

  .iadm-search-icon {
    position: absolute !important;
    left: 12px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .iadm-search-input {
    width: 100% !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    padding: 0 12px 0 34px !important;
    font-size: 12.5px !important;
    color: #FFFFFF !important;
    outline: none !important;
  }

  .iadm-search-input::placeholder {
    color: rgba(255, 255, 255, 0.55) !important;
  }

  /* ── 3. NATIVE MOBILE CARDS LIST ── */
  #idrak-adm-cards-container {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    margin-bottom: 14px !important;
  }

  .iadm-card {
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px solid #E2E8F0 !important;
    padding: 13px 14px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    position: relative !important;
    transition: transform 0.15s ease, box-shadow 0.15s ease !important;
  }

  .iadm-card:active {
    transform: scale(0.99) !important;
  }

  .iadm-card-top {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .iadm-card-avatar {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    flex-shrink: 0 !important;
  }

  .iadm-card-main {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .iadm-card-name {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
    line-height: 1.25 !important;
    word-break: break-word !important;
  }

  .iadm-card-email {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
    word-break: break-all !important;
  }

  .iadm-card-badges {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 5px !important;
    margin-top: 6px !important;
  }

  .iadm-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 3px 8px !important;
    border-radius: 7px !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
  }

  .iadm-badge-primary {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE !important;
  }

  .iadm-badge-purple {
    background: #FAF5FF !important;
    color: #7E22CE !important;
    border: 1px solid #E9D5FF !important;
  }

  .iadm-badge-success {
    background: #ECFDF5 !important;
    color: #047857 !important;
    border: 1px solid #A7F3D0 !important;
  }

  .iadm-badge-warning {
    background: #FFFBEB !important;
    color: #B45309 !important;
    border: 1px solid #FDE68A !important;
  }

  .iadm-badge-danger {
    background: #FEF2F2 !important;
    color: #B91C1C !important;
    border: 1px solid #FECACA !important;
  }

  .iadm-badge-neutral {
    background: #F1F5F9 !important;
    color: #475569 !important;
    border: 1px solid #E2E8F0 !important;
  }

  .iadm-card-actions {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 6px !important;
    margin-top: 4px !important;
    padding-top: 9px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .iadm-action-btn {
    flex: 1 !important;
    min-width: 82px !important;
    padding: 7px 10px !important;
    border-radius: 10px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    text-align: center !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    text-decoration: none !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #334155 !important;
    cursor: pointer !important;
    white-space: nowrap !important;
  }

  .iadm-action-btn:active {
    opacity: 0.85 !important;
    transform: scale(0.98) !important;
  }

  .iadm-action-btn.info {
    background: #F0F9FF !important;
    color: #0369A1 !important;
    border-color: #BAE6FD !important;
  }

  .iadm-action-btn.primary {
    background: #ECFDF5 !important;
    color: #047857 !important;
    border-color: #A7F3D0 !important;
  }

  .iadm-action-btn.purple {
    background: #FAF5FF !important;
    color: #7E22CE !important;
    border-color: #E9D5FF !important;
  }

  .iadm-action-btn.danger {
    background: #FEF2F2 !important;
    color: #DC2626 !important;
    border-color: #FECACA !important;
    flex: 0 0 auto !important;
    min-width: 68px !important;
  }

  /* Pagination Bar */
  #idrak-adm-pagination {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin: 4px 0 18px 0 !important;
  }

  .iadm-page-btn {
    padding: 8px 14px !important;
    border-radius: 10px !important;
    background: #FFFFFF !important;
    border: 1px solid #CBD5E1 !important;
    color: #0F172A !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
  }

  .iadm-page-btn:disabled {
    opacity: 0.4 !important;
    pointer-events: none !important;
  }

  .iadm-page-info {
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
  }

  /* ── 4. PERMISSIONS MATRIX & ROLES STORE MOBILE OPTIMIZATION ── */
  .idrak-role-store-page .role-sticky-toolbar {
    top: calc(54px + env(safe-area-inset-top, 0px)) !important;
    border-radius: 16px !important;
    padding: 10px 12px !important;
    background: rgba(255, 255, 255, 0.98) !important;
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08) !important;
    margin: 0 0 12px 0 !important;
  }

  .idrak-role-store-page .category-nav-bar {
    border-radius: 12px !important;
    padding: 6px 8px !important;
    margin-bottom: 10px !important;
    overflow-x: auto !important;
    white-space: nowrap !important;
  }

  .idrak-role-store-page .category-pill-btn {
    padding: 5px 10px !important;
    font-size: 11px !important;
    border-radius: 8px !important;
  }

  .idrak-role-store-page .perm-subcard {
    border-radius: 14px !important;
    margin-bottom: 8px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03) !important;
  }

  .idrak-role-store-page .perm-subcard-header {
    padding: 10px 12px !important;
  }

  .idrak-role-store-page .group-item-check {
    padding: 6px 8px 6px 30px !important;
    min-height: 28px !important;
  }

  .idrak-role-store-page .form-check-input {
    width: 18px !important;
    height: 18px !important;
  }

  /* Sticky Footer for Role / Permissions Save Button */
  .iadm-sticky-save-footer {
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    background: rgba(255, 255, 255, 0.96) !important;
    backdrop-filter: blur(10px) !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 10px 14px calc(12px + env(safe-area-inset-bottom, 12px)) 14px !important;
    display: flex !important;
    gap: 8px !important;
    z-index: 1050 !important;
    box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.08) !important;
  }

  .iadm-sticky-save-footer .btn {
    height: 44px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  /* ── 5. FORM RIGHT MODAL ADAPTATION (#cerate-modal) ── */
  #cerate-modal .modal-dialog,
  #addUserToRoleModal .modal-dialog,
  .modal-right-side {
    max-width: 100vw !important;
    width: 100vw !important;
    margin: 0 !important;
  }

  #cerate-modal .modal-content,
  #addUserToRoleModal .modal-content {
    border-radius: 0 !important;
    height: 100vh !important;
    min-height: 100vh !important;
    padding-bottom: env(safe-area-inset-bottom, 24px) !important;
  }

  #cerate-modal .modal-header,
  #addUserToRoleModal .modal-header {
    background: #081028 !important;
    color: #FFFFFF !important;
    padding: 14px 16px !important;
  }

  #cerate-modal .modal-header .modal-title,
  #addUserToRoleModal .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15px !important;
    font-weight: 700 !important;
  }

  #cerate-modal .modal-header .btn-close,
  #addUserToRoleModal .modal-header .btn-close {
    filter: invert(1) !important;
  }

  #cerate-modal .modal-body,
  #addUserToRoleModal .modal-body {
    padding: 16px 14px 90px 14px !important;
    background: #F8FAFC !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  #cerate-modal .modal-footer,
  #addUserToRoleModal .modal-footer {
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

  /* Empty state */
  .iadm-empty-state {
    text-align: center !important;
    padding: 36px 16px !important;
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px dashed #CBD5E1 !important;
    margin-top: 10px !important;
  }

  .iadm-empty-icon {
    font-size: 38px !important;
    color: #94A3B8 !important;
    margin-bottom: 8px !important;
  }

  .iadm-empty-title {
    font-size: 14px !important;
    font-weight: 700 !important;
    color: #334155 !important;
    margin: 0 0 4px 0 !important;
  }

  .iadm-empty-subtitle {
    font-size: 11.5px !important;
    color: #94A3B8 !important;
    margin: 0 !important;
  }
`;

export const SYSTEM_ADMIN_MOBILE_JS = `
  (function () {
    console.log('[IDRAK-MOBILE] Initializing Flagship System & Admin / Roles Module...');

    var path = window.location.pathname || '';
    var isRolesStore = path.includes('/admins/roles/store');
    var isUserPermissions = path.includes('/users/') && path.includes('/permissions');
    var isRoleUsersPage = path.includes('/admins/roles/') && path.includes('/users') && !isUserPermissions;
    var isRolesPage = path.includes('/admins/roles') && !isRolesStore && !isRoleUsersPage && !isUserPermissions;
    var isAdminsPage = (path === '/panel/admins' || path === '/panel/admins/') && !isRolesPage && !isRolesStore;
    var isPermissionsPage = path.includes('/admins/permissions');
    var isLogsPage = path.includes('/file-logs');

    if (!isAdminsPage && !isRolesPage && !isRolesStore && !isRoleUsersPage && !isUserPermissions && !isPermissionsPage && !isLogsPage) {
      return;
    }

    document.documentElement.classList.add('idrak-admin-roles-route');
    document.body.classList.add('idrak-admin-roles-active', 'idrak-admin-roles-page');
    if (isRoleUsersPage) {
      document.body.classList.add('idrak-role-users-page');
    }

    // Helper: Escape HTML safely
    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    // Helper: Read cell text by column CSS class (handles Super Admin checkbox column shift cleanly!)
    function getCellText(row, colClass, fallbackIdx) {
      var el = row.querySelector('td.' + colClass);
      if (el) return (el.textContent || '').replace(/\\s+/g, ' ').trim();
      var tds = row.querySelectorAll('td');
      var offset = (tds[0] && (tds[0].classList.contains('col-checkbox') || tds[0].querySelector('input[type="checkbox"]'))) ? 1 : 0;
      var target = tds[fallbackIdx + offset];
      return target ? (target.textContent || '').replace(/\\s+/g, ' ').trim() : '';
    }

    function getCellEl(row, colClass, fallbackIdx) {
      var el = row.querySelector('td.' + colClass);
      if (el) return el;
      var tds = row.querySelectorAll('td');
      var offset = (tds[0] && (tds[0].classList.contains('col-checkbox') || tds[0].querySelector('input[type="checkbox"]'))) ? 1 : 0;
      return tds[fallbackIdx + offset] || null;
    }

    // ── CASE A: ROLE STORE & PERMISSIONS FORM ──
    if (isRolesStore || isUserPermissions) {
      document.body.classList.add('idrak-role-store-page');

      function initStoreFooter() {
        if (document.querySelector('.iadm-sticky-save-footer')) return;

        var footer = document.createElement('div');
        footer.className = 'iadm-sticky-save-footer';
        var backUrl = isUserPermissions ? window.location.href.split('/users/')[0] + '/users' : '/panel/admins/roles';

        footer.innerHTML =
          '<a href="' + backUrl + '" class="btn btn-outline-secondary" style="max-width:70px;"><i class="fas fa-arrow-left"></i></a>' +
          '<button type="button" class="btn btn-primary flex-fill gap-2" id="iadm-trigger-save-btn"><i class="fas fa-save"></i> İcazələri Yadda Saxla</button>';

        document.body.appendChild(footer);

        var saveBtn = document.getElementById('iadm-trigger-save-btn');
        if (saveBtn) {
          saveBtn.addEventListener('click', function () {
            var f = document.getElementById('static-form') || document.querySelector('form.role-perm-form') || document.getElementById('data-form');
            if (f) {
              if (typeof f.requestSubmit === 'function') {
                f.requestSubmit();
              } else {
                f.submit();
              }
            }
          });
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initStoreFooter);
      } else {
        initStoreFooter();
      }
      return;
    }

    // ── CASE B: LIST PAGES (Admins, Roles, Role Users, Permissions, Logs) ──
    var roleUsersHeadingEl = isRoleUsersPage ? document.querySelector('.page-title-box h4') : null;
    var roleUsersTitle = roleUsersHeadingEl ? roleUsersHeadingEl.textContent.replace('Rola aid istifadəçilər:', '').trim() : 'Rola Aid İstifadəçilər';

    var pageConfig = {
      brandPill: isLogsPage ? '<i class="fas fa-history"></i> Sistem Logları' : '<i class="fas fa-shield-alt"></i> Admin və Vəzifələr',
      title: isAdminsPage ? 'Administratorlar' : (isRolesPage ? 'Vəzifələr və Rollar' : (isRoleUsersPage ? roleUsersTitle : (isPermissionsPage ? 'Sistem İcazələri' : 'Fayl Logları'))),
      subtitle: isAdminsPage ? 'Sistem istifadəçiləri və giriş hüquqları' : (isRolesPage ? 'Vəzifə və səlahiyyət matrisi' : (isRoleUsersPage ? 'Bu vəzifəyə təyin edilmiş əməkdaşlar' : (isPermissionsPage ? 'Bütün sistem icazə açarları' : 'Son 15 günün sistem və fayl loqları'))),
      tableId: isAdminsPage ? '#admins' : (isRolesPage ? '#roles' : (isRoleUsersPage ? 'table.table' : (isPermissionsPage ? '#permissions' : '#filelogs'))),
    };

    // ── STEP 1: INJECT DEEP MIDNIGHT NAVY HEADER ──
    function injectHeader() {
      if (document.getElementById('idrak-adm-dark-header')) return;

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      var header = document.createElement('div');
      header.id = 'idrak-adm-dark-header';

      var addBtnHtml = '';
      if (isAdminsPage) {
        if (document.getElementById('open-create-modal')) {
          addBtnHtml = '<button type="button" class="iadm-btn-primary" id="iadm-btn-add-item"><i class="fas fa-plus"></i> Yeni Admin</button>';
        }
      } else if (isRolesPage) {
        addBtnHtml = '<a href="/panel/admins/roles/store" class="iadm-btn-primary"><i class="fas fa-plus"></i> Yeni Vəzifə</a>';
      } else if (isRoleUsersPage) {
        addBtnHtml = '<a href="/panel/admins/roles" class="iadm-btn-icon" title="Geri"><i class="fas fa-arrow-left"></i></a>';
        if (document.getElementById('addUserToRoleBtn')) {
          addBtnHtml += '<button type="button" class="iadm-btn-primary" id="iadm-btn-add-user-to-role"><i class="fas fa-user-plus"></i> Əlavə et</button>';
        }
      }

      // Only show the 3 tabs under "Admin və Vəzifələr" (Adminlər, Vəzifələr, İcazələr)
      var tabsHtml = !isLogsPage ? (
        '<div class="iadm-tabs-container">' +
          '<a href="/panel/admins" class="iadm-tab-item ' + (isAdminsPage ? 'active' : '') + '"><i class="fas fa-user-shield"></i> Adminlər</a>' +
          '<a href="/panel/admins/roles" class="iadm-tab-item ' + (isRolesPage || isRoleUsersPage ? 'active' : '') + '"><i class="fas fa-id-badge"></i> Vəzifələr</a>' +
          '<a href="/panel/admins/permissions" class="iadm-tab-item ' + (isPermissionsPage ? 'active' : '') + '"><i class="fas fa-key"></i> İcazələr</a>' +
        '</div>'
      ) : '';

      header.innerHTML =
        '<div class="iadm-top-row">' +
          '<div class="iadm-brand-pill">' + pageConfig.brandPill + '</div>' +
          '<div class="iadm-top-actions">' +
            addBtnHtml +
            (!isRoleUsersPage ? '<button type="button" class="iadm-btn-icon" id="iadm-btn-filter-toggle" title="Filter"><i class="fas fa-filter"></i></button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="iadm-title-row">' +
          '<h1 class="iadm-main-title">' + esc(pageConfig.title) + '</h1>' +
          '<p class="iadm-subtitle">' + esc(pageConfig.subtitle) + '</p>' +
        '</div>' +
        tabsHtml +
        '<div class="iadm-search-wrapper">' +
          '<i class="fas fa-search iadm-search-icon"></i>' +
          '<input type="text" class="iadm-search-input" id="idrak-adm-search" placeholder="' + esc(pageConfig.title) + ' üzrə axtarış...">' +
        '</div>';

      container.insertBefore(header, container.firstChild);

      // Wire Primary Add Buttons
      var addAdminBtn = document.getElementById('iadm-btn-add-item');
      if (addAdminBtn) {
        addAdminBtn.addEventListener('click', function () {
          var origBtn = document.getElementById('open-create-modal');
          if (origBtn) origBtn.click();
        });
      }

      var addUserToRoleBtn = document.getElementById('iadm-btn-add-user-to-role');
      if (addUserToRoleBtn) {
        addUserToRoleBtn.addEventListener('click', function () {
          var origBtn = document.getElementById('addUserToRoleBtn');
          if (origBtn) origBtn.click();
        });
      }

      // Wire Filter Toggle
      var filterBtn = document.getElementById('iadm-btn-filter-toggle');
      if (filterBtn) {
        filterBtn.addEventListener('click', function () {
          var form = document.querySelector('.filter-form, #filter-form');
          if (form) {
            form.classList.toggle('d-none');
            form.classList.toggle('d-flex');
          }
        });
      }

      // Wire Live Search
      var searchInput = document.getElementById('idrak-adm-search');
      if (searchInput) {
        var searchTimer = null;
        searchInput.addEventListener('input', function (e) {
          var term = (e.target.value || '').trim();
          filterCardsLocally(term.toLowerCase());

          clearTimeout(searchTimer);
          searchTimer = setTimeout(function () {
            var dtSearch = document.querySelector('.dataTables_filter input, #searchTable');
            if (dtSearch && dtSearch.value !== term) {
              dtSearch.value = term;
              if (window.jQuery) {
                window.jQuery(dtSearch).trigger('input').trigger('keyup');
              } else {
                dtSearch.dispatchEvent(new Event('input', { bubbles: true }));
              }
            }
          }, 300);
        });
      }
    }

    // ── STEP 2: BUILD NATIVE MOBILE CARDS ──
    function buildMobileCards() {
      var table = document.querySelector(pageConfig.tableId);
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      var container = document.getElementById('idrak-adm-cards-container');

      if (!container) {
        container = document.createElement('div');
        container.id = 'idrak-adm-cards-container';
        var wrapper = table.closest('.dataTables_wrapper') || table.closest('.table-responsive') || table;
        wrapper.parentNode.insertBefore(container, wrapper);
      }

      container.innerHTML = '';

      if (rows.length === 0 || (rows.length === 1 && (rows[0].classList.contains('dataTables_empty') || rows[0].querySelector('.dataTables_empty')))) {
        container.innerHTML =
          '<div class="iadm-empty-state">' +
            '<i class="fas fa-shield-alt iadm-empty-icon"></i>' +
            '<h5 class="iadm-empty-title">Məlumat tapılmadı</h5>' +
            '<p class="iadm-empty-subtitle">Hal-hazırda bu bölmədə heç bir qeyd mövcud deyil.</p>' +
          '</div>';
        renderPagination(table, container);
        return;
      }

      var avatarColors = ['#2563EB', '#7C3AED', '#0D9488', '#059669', '#D97706', '#DB2777'];

      rows.forEach(function (row, idx) {
        var tds = row.querySelectorAll('td');
        if (tds.length < 3) return;

        var card = document.createElement('div');
        card.className = 'iadm-card';

        if (isAdminsPage) {
          // AdminDatatable columns: id, filials, role_name, full_name, email, is_active_btn, is_super_btn, created_at, actions
          var adminName = getCellText(row, 'col-full_name', 3) || 'Administrator';
          var adminEmail = getCellText(row, 'col-email', 4);
          var adminRole = getCellText(row, 'col-role_name', 2);
          var adminFilials = getCellText(row, 'col-filials', 1);
          var statusCell = getCellEl(row, 'col-is_active_btn', 5);
          var isSuperCell = getCellEl(row, 'col-is_super_btn', 6);
          var isSuperChecked = isSuperCell && (isSuperCell.querySelector('input:checked') || (isSuperCell.textContent || '').toLowerCase().includes('super'));
          var isActiveChecked = statusCell && statusCell.querySelector('input:checked');
          var statusLabel = statusCell ? (isActiveChecked ? 'Aktiv' : ((statusCell.textContent || '').trim() || 'Deaktiv')) : 'Aktiv';
          var statusBadgeCls = isActiveChecked || statusLabel.toLowerCase().includes('aktiv') ? 'iadm-badge-success' : 'iadm-badge-danger';
          var actionsCell = row.querySelector('td .actions') ? row.querySelector('td .actions').closest('td') : tds[tds.length - 1];

          var initials = adminName.split(' ').filter(Boolean).map(function(n){ return n[0]; }).slice(0, 2).join('').toUpperCase() || 'AD';
          var avatarBg = avatarColors[idx % avatarColors.length];

          card.innerHTML =
            '<div class="iadm-card-top">' +
              '<div class="iadm-card-avatar" style="background:' + avatarBg + '">' + esc(initials) + '</div>' +
              '<div class="iadm-card-main">' +
                '<h4 class="iadm-card-name">' + esc(adminName) + '</h4>' +
                (adminEmail ? '<div class="iadm-card-email"><i class="fas fa-envelope font-size-10 me-1"></i>' + esc(adminEmail) + '</div>' : '') +
                '<div class="iadm-card-badges">' +
                  (adminRole ? '<span class="iadm-badge iadm-badge-primary"><i class="fas fa-id-badge"></i> ' + esc(adminRole) + '</span>' : '') +
                  (isSuperChecked ? '<span class="iadm-badge iadm-badge-purple"><i class="fas fa-crown"></i> Super Admin</span>' : '') +
                  '<span class="iadm-badge ' + statusBadgeCls + '">' + esc(statusLabel) + '</span>' +
                  (adminFilials ? '<span class="iadm-badge iadm-badge-neutral"><i class="fas fa-building"></i> ' + esc(adminFilials) + '</span>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="iadm-card-actions" id="iadm-actions-' + idx + '"></div>';

          container.appendChild(card);
          proxyActionButtons(actionsCell, card.querySelector('#iadm-actions-' + idx));

        } else if (isRolesPage) {
          // RoleDatatable columns: id, name, guard_name, permissions_count, created_at, actions
          var roleId = getCellText(row, 'col-id', 0);
          var roleName = getCellText(row, 'col-name', 1) || ('Rol #' + roleId);
          var guard = getCellText(row, 'col-guard_name', 2);
          var permCount = getCellText(row, 'col-permissions_count', 3);
          var createdAt = getCellText(row, 'col-created_at', 4);
          var roleActionsCell = row.querySelector('td .actions') ? row.querySelector('td .actions').closest('td') : tds[tds.length - 1];

          var isGopanel = guard.toLowerCase().includes('gopanel') || guard.toLowerCase().includes('admin');
          var guardBadgeClass = isGopanel ? 'iadm-badge-purple' : 'iadm-badge-primary';
          var guardLabel = isGopanel ? 'Admin (gopanel)' : (guard ? 'Əməkdaş (' + guard + ')' : 'Vəzifə');

          card.innerHTML =
            '<div class="iadm-card-top">' +
              '<div class="iadm-card-avatar" style="background:' + (isGopanel ? '#7E22CE' : '#2563EB') + '"><i class="fas fa-id-badge"></i></div>' +
              '<div class="iadm-card-main">' +
                '<h4 class="iadm-card-name">' + esc(roleName) + '</h4>' +
                '<div class="iadm-card-badges">' +
                  '<span class="iadm-badge ' + guardBadgeClass + '"><i class="fas fa-shield-alt"></i> ' + esc(guardLabel) + '</span>' +
                  (permCount ? '<span class="iadm-badge iadm-badge-success"><i class="fas fa-key"></i> ' + esc(permCount) + ' icazə</span>' : '') +
                  (createdAt ? '<span class="iadm-badge iadm-badge-neutral"><i class="fas fa-calendar-alt"></i> ' + esc(createdAt) + '</span>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="iadm-card-actions" id="iadm-actions-' + idx + '"></div>';

          container.appendChild(card);
          proxyActionButtons(roleActionsCell, card.querySelector('#iadm-actions-' + idx));

        } else if (isRoleUsersPage) {
          // Role Users static table: ID, Ad Soyad, E-mail, İstifadəçi Tipi, İcazələr, Əməliyyatlar
          var uName = (tds[1] ? tds[1].textContent : '').trim();
          var uEmail = (tds[2] ? tds[2].textContent : '').trim();
          var uType = (tds[3] ? tds[3].textContent : '').trim();
          var uPerms = (tds[4] ? tds[4].textContent : '').trim();
          var uActions = tds[tds.length - 1];

          var uInitials = uName.split(' ').filter(Boolean).map(function(n){ return n[0]; }).slice(0, 2).join('').toUpperCase() || 'US';

          card.innerHTML =
            '<div class="iadm-card-top">' +
              '<div class="iadm-card-avatar" style="background:#0D9488">' + esc(uInitials) + '</div>' +
              '<div class="iadm-card-main">' +
                '<h4 class="iadm-card-name">' + esc(uName) + '</h4>' +
                '<div class="iadm-card-email"><i class="fas fa-envelope font-size-10 me-1"></i>' + esc(uEmail) + '</div>' +
                '<div class="iadm-card-badges">' +
                  (uType ? '<span class="iadm-badge iadm-badge-primary">' + esc(uType) + '</span>' : '') +
                  (uPerms ? '<span class="iadm-badge iadm-badge-purple"><i class="fas fa-key"></i> ' + esc(uPerms) + '</span>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="iadm-card-actions" id="iadm-actions-' + idx + '"></div>';

          container.appendChild(card);
          proxyActionButtons(uActions, card.querySelector('#iadm-actions-' + idx));

        } else if (isPermissionsPage) {
          // PermissionDatatable: id, name, title, description, group, guard_name, actions
          var pKey = getCellText(row, 'col-name', 1);
          var titleCell = getCellEl(row, 'col-title', 2);
          var pTitleSpan = titleCell ? titleCell.querySelector('.permission-title-text') : null;
          var pTitle = pTitleSpan ? pTitleSpan.textContent.trim() : getCellText(row, 'col-title', 2);
          var descCell = getCellEl(row, 'col-description', 3);
          var pDescSpan = descCell ? descCell.querySelector('.permission-description-text') : null;
          var pDesc = pDescSpan ? pDescSpan.textContent.trim() : '';
          var pGroup = getCellText(row, 'col-group', 4);
          var pGuard = getCellText(row, 'col-guard_name', 5);

          card.innerHTML =
            '<div class="iadm-card-top">' +
              '<div class="iadm-card-avatar" style="background:#475569"><i class="fas fa-key"></i></div>' +
              '<div class="iadm-card-main">' +
                '<h4 class="iadm-card-name">' + esc(pTitle || pKey) + '</h4>' +
                '<div class="iadm-card-email" style="font-family:monospace;font-size:11px;">' + esc(pKey) + '</div>' +
                (pDesc ? '<div class="iadm-card-email" style="margin-top:3px;color:#475569;">' + esc(pDesc) + '</div>' : '') +
                '<div class="iadm-card-badges">' +
                  (pGroup ? '<span class="iadm-badge iadm-badge-warning"><i class="fas fa-folder"></i> ' + esc(pGroup) + '</span>' : '') +
                  (pGuard ? '<span class="iadm-badge iadm-badge-primary">' + esc(pGuard) + '</span>' : '') +
                '</div>' +
              '</div>' +
            '</div>';

          container.appendChild(card);

        } else if (isLogsPage) {
          // FilelogsDatatable: order_number, creator.get_name, channel, level, message, created_at, actions
          var lCreator = getCellText(row, 'col-creator_get_name', 1) || 'Sistem';
          var lChannel = getCellText(row, 'col-channel', 2);
          var lLevel = getCellText(row, 'col-level', 3);
          var lMessage = getCellText(row, 'col-message', 4);
          var lDate = getCellText(row, 'col-created_at', 5);
          var lActions = row.querySelector('td .actions') ? row.querySelector('td .actions').closest('td') : tds[tds.length - 1];

          var lvlLower = lLevel.toLowerCase();
          var lvlClass = lvlLower.includes('error') || lvlLower.includes('crit') ? 'iadm-badge-danger' : (lvlLower.includes('warn') ? 'iadm-badge-warning' : 'iadm-badge-primary');

          card.innerHTML =
            '<div class="iadm-card-top">' +
              '<div class="iadm-card-avatar" style="background:#D97706"><i class="fas fa-file-alt"></i></div>' +
              '<div class="iadm-card-main">' +
                '<h4 class="iadm-card-name">' + esc(lMessage || lChannel || 'Log qeydi') + '</h4>' +
                '<div class="iadm-card-email"><i class="fas fa-user font-size-10 me-1"></i>' + esc(lCreator) + (lDate ? ' • ' + esc(lDate) : '') + '</div>' +
                '<div class="iadm-card-badges">' +
                  (lLevel ? '<span class="iadm-badge ' + lvlClass + '">' + esc(lLevel) + '</span>' : '') +
                  (lChannel ? '<span class="iadm-badge iadm-badge-neutral">' + esc(lChannel) + '</span>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="iadm-card-actions" id="iadm-actions-' + idx + '"></div>';

          container.appendChild(card);
          proxyActionButtons(lActions, card.querySelector('#iadm-actions-' + idx));
        }
      });

      renderPagination(table, container);
    }

    // Smart Action Button Proxy: resolves exact Azerbaijani label from Bootstrap tooltip / href / icon
    function proxyActionButtons(sourceCell, targetContainer) {
      if (!sourceCell || !targetContainer) return;

      var buttons = sourceCell.querySelectorAll('a, button');
      if (!buttons.length) {
        targetContainer.style.display = 'none';
        return;
      }

      buttons.forEach(function (btn) {
        var href = (btn.getAttribute('href') || '').trim();
        var rawTip = (
          btn.getAttribute('data-bs-original-title') ||
          btn.getAttribute('data-original-title') ||
          btn.getAttribute('title') ||
          btn.getAttribute('aria-label') ||
          ''
        ).trim();
        var textOnly = (btn.textContent || '').replace(/\\s+/g, ' ').trim();
        var cls = (btn.className || '').toLowerCase();
        var iconEl = btn.querySelector('i');
        var iconCls = iconEl ? (iconEl.className || '').toLowerCase() : '';

        var label = '';
        var variant = '';
        var iconHtml = iconEl ? iconEl.outerHTML : '';

        // 1. Identify by href / icon / class first so labels are ALWAYS clear and accurate
        if (href.includes('/users') && !href.includes('/permissions')) {
          label = 'Əməkdaşlar';
          variant = 'info';
          if (!iconHtml) iconHtml = '<i class="fas fa-users"></i>';
        } else if (href.includes('/permissions') || iconCls.includes('fa-key') || iconCls.includes('fa-lock')) {
          label = 'Fərdi İcazələr';
          variant = 'purple';
          if (!iconHtml) iconHtml = '<i class="fas fa-key"></i>';
        } else if (
          cls.includes('danger') ||
          cls.includes('delete') ||
          iconCls.includes('fa-trash') ||
          iconCls.includes('ti-trash') ||
          rawTip.toLowerCase().includes('sil') ||
          rawTip.toLowerCase().includes('çıxar') ||
          textOnly.toLowerCase().includes('sil')
        ) {
          label = rawTip.toLowerCase().includes('çıxar') || textOnly.toLowerCase().includes('çıxar') ? 'Çıxart' : 'Sil';
          variant = 'danger';
          if (!iconHtml) iconHtml = '<i class="fas fa-trash-alt"></i>';
        } else if (
          href.includes('/store') ||
          href.includes('/edit') ||
          cls.includes('edit') ||
          cls.includes('btn-outline-success') ||
          cls.includes('btn-success') ||
          iconCls.includes('fa-edit') ||
          iconCls.includes('fa-pen') ||
          iconCls.includes('ti-pencil') ||
          rawTip.toLowerCase().includes('düzəliş') ||
          rawTip.toLowerCase().includes('redaktə')
        ) {
          label = 'Düzəliş et';
          variant = 'primary';
          if (!iconHtml) iconHtml = '<i class="fas fa-pen"></i>';
        } else if (iconCls.includes('fa-eye') || cls.includes('show')) {
          label = 'Bax';
          variant = 'info';
          if (!iconHtml) iconHtml = '<i class="fas fa-eye"></i>';
        } else {
          label = textOnly || rawTip || 'Aç';
          variant = 'info';
        }

        var actionEl;
        var isDirectLink = btn.tagName === 'A' && href && href !== '#' && href.indexOf('javascript:') !== 0 && !btn.hasAttribute('data-route') && !cls.includes('delete') && !cls.includes('edit');

        if (isDirectLink) {
          actionEl = document.createElement('a');
          actionEl.href = href;
        } else {
          actionEl = document.createElement('button');
          actionEl.type = 'button';
          actionEl.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (window.jQuery) {
              window.jQuery(btn).trigger('click');
            } else {
              btn.click();
            }
          });
        }

        actionEl.className = 'iadm-action-btn ' + variant;
        actionEl.innerHTML = iconHtml + ' <span>' + esc(label) + '</span>';
        targetContainer.appendChild(actionEl);
      });
    }

    // Mobile Pagination Controls synced with DataTables
    function renderPagination(table, cardsContainer) {
      var existing = document.getElementById('idrak-adm-pagination');
      if (existing) existing.remove();

      if (!window.jQuery || !window.jQuery.fn || !window.jQuery.fn.DataTable) return;
      if (!window.jQuery.fn.DataTable.isDataTable(table)) return;

      try {
        var dt = window.jQuery(table).DataTable();
        var info = dt.page.info();
        if (!info || info.pages <= 1) return;

        var nav = document.createElement('div');
        nav.id = 'idrak-adm-pagination';
        nav.innerHTML =
          '<button type="button" class="iadm-page-btn" id="iadm-prev-page" ' + (info.page === 0 ? 'disabled' : '') + '><i class="fas fa-chevron-left"></i> Əvvəlki</button>' +
          '<span class="iadm-page-info">Səhifə ' + (info.page + 1) + ' / ' + info.pages + ' (' + info.recordsDisplay + ')</span>' +
          '<button type="button" class="iadm-page-btn" id="iadm-next-page" ' + (info.page >= info.pages - 1 ? 'disabled' : '') + '>Növbəti <i class="fas fa-chevron-right"></i></button>';

        cardsContainer.parentNode.insertBefore(nav, cardsContainer.nextSibling);

        var prevBtn = document.getElementById('iadm-prev-page');
        var nextBtn = document.getElementById('iadm-next-page');
        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            dt.page('previous').draw('page');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            dt.page('next').draw('page');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }
      } catch (pe) {}
    }

    // Local client-side card filtering
    function filterCardsLocally(term) {
      var cards = document.querySelectorAll('.iadm-card');
      cards.forEach(function (card) {
        var text = (card.textContent || '').toLowerCase();
        card.style.display = text.includes(term) ? 'flex' : 'none';
      });
    }

    // ── STEP 3: INITIALIZE & OBSERVE DATATABLES AJAX RELOADS ──
    var observerAttached = false;
    function init() {
      injectHeader();
      buildMobileCards();

      if (!observerAttached) {
        var table = document.querySelector(pageConfig.tableId);
        if (table) {
          var tbody = table.querySelector('tbody');
          if (tbody && window.MutationObserver) {
            observerAttached = true;
            var observer = new MutationObserver(function () {
              buildMobileCards();
            });
            observer.observe(tbody, { childList: true, subtree: true });
          }
        }
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
    setTimeout(init, 350);
    setTimeout(init, 1000);
  })();
`;
