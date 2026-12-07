/**
 * Şagird Qəbulu — Native Mobile Redesign
 * (/panel/academic/students/admissions)
 *
 * Preserves 100% of real tabs, filters, search, modals (#cerate-modal, #admissionStageModal),
 * SweetAlert dialogs (Psixoloq Rəyi, İmtahan Nəticəsi, İmtina Səbəbi, İmtina etdi),
 * Müqavilə yarat, Müqavilə PDF, Sinif təyin et, Profil, Düzəliş et, and Sil.
 */

export const ADMISSIONS_MOBILE_CSS = `
  /* =========================================================
     ŞAGİRD QƏBULU — NATIVE MOBILE REDESIGN
     ========================================================= */
  body.idrak-admissions-mobile .page-content {
    padding: 8px 12px 92px 12px !important;
  }

  body.idrak-admissions-mobile .adm-hidden-desktop,
  body.idrak-admissions-mobile #students_wrapper {
    display: none !important;
  }

  /* ── Header Hero Card ── */
  .adm-header-card {
    background: linear-gradient(135deg, #0F2958 0%, #1D4ED8 100%);
    border-radius: 20px;
    padding: 14px 16px;
    margin-bottom: 10px;
    color: #FFFFFF;
    box-shadow: 0 8px 22px rgba(29, 78, 216, 0.22);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .adm-header-left {
    display: flex;
    align-items: center;
    gap: 11px;
    min-width: 0;
  }
  .adm-header-icon {
    width: 40px;
    height: 40px;
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.16);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 17px;
    color: #FFFFFF;
    flex-shrink: 0;
  }
  .adm-header-title {
    font-size: 15.5px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin: 0;
  }
  .adm-header-sub {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.82);
    margin-top: 2px;
  }
  .adm-header-btns {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .adm-filter-toggle {
    width: 36px;
    height: 36px;
    border-radius: 11px;
    background: rgba(255, 255, 255, 0.18);
    border: 1px solid rgba(255, 255, 255, 0.24);
    color: #FFFFFF;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
  }
  .adm-add-btn {
    background: #FFFFFF;
    color: #1D4ED8;
    border: none;
    border-radius: 11px;
    padding: 0 12px;
    height: 36px;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.15);
  }

  /* ── Collapsible Filter Drawer Card ── */
  .adm-filter-box {
    display: none;
    background: #FFFFFF;
    border-radius: 18px;
    border: 1px solid #E2E8F0;
    padding: 12px;
    margin-bottom: 10px;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
  }
  .adm-filter-box.open {
    display: block;
  }
  .adm-filter-box .filtering_items {
    width: 100% !important;
    max-width: 100% !important;
    flex: 0 0 100% !important;
    padding: 0 !important;
    margin-bottom: 10px !important;
  }
  .adm-filter-box .form-label {
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    margin-bottom: 4px !important;
  }
  .adm-filter-box .form-select,
  .adm-filter-box .form-control {
    min-height: 40px !important;
    border-radius: 10px !important;
    font-size: 13px !important;
  }

  /* ── Search Bar ── */
  .adm-search-wrap {
    position: relative;
    margin-bottom: 9px;
  }
  .adm-search-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #94A3B8;
    font-size: 13px;
    pointer-events: none;
  }
  .adm-search-input {
    width: 100%;
    height: 42px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 14px;
    padding: 0 36px 0 36px;
    font-size: 13.5px;
    color: #0F172A;
    outline: none;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
  }
  .adm-search-input:focus {
    border-color: #2563EB;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
  .adm-search-clear {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: none;
    background: #F1F5F9;
    color: #64748B;
    font-size: 12px;
    display: none;
    align-items: center;
    justify-content: center;
  }
  .adm-search-clear.visible {
    display: flex;
  }

  /* ── Horizontal Tabs Strip ── */
  .adm-tabs-strip {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding: 2px 1px 10px 1px;
    margin-bottom: 2px;
    scrollbar-width: none;
  }
  .adm-tabs-strip::-webkit-scrollbar {
    display: none;
  }
  .adm-tab-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border-radius: 20px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    color: #475569;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    flex-shrink: 0;
    text-decoration: none !important;
  }
  .adm-tab-pill.active {
    background: #1D4ED8;
    border-color: #1D4ED8;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(29, 78, 216, 0.24);
  }

  /* ── Meta Bar ── */
  .adm-meta-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 2px 4px 8px 4px;
    font-size: 11.5px;
    color: #64748B;
    font-weight: 600;
  }

  /* ── Admission Cards ── */
  .adm-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .adm-card {
    background: #FFFFFF;
    border-radius: 18px;
    border: 1px solid rgba(15, 23, 42, 0.06);
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
    padding: 13px 14px;
  }
  .adm-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 9px;
  }
  .adm-student-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .adm-avatar {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%);
    color: #1D4ED8;
    font-size: 13.5px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .adm-name {
    font-size: 14px;
    font-weight: 800;
    color: #0F172A;
    line-height: 1.25;
  }
  .adm-subline {
    font-size: 11px;
    color: #64748B;
    margin-top: 2px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .adm-right-badges {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
    flex-shrink: 0;
  }
  .adm-class-badge {
    font-size: 11px;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 8px;
    background: #EFF6FF;
    color: #1D4ED8;
  }
  .adm-status-badge {
    font-size: 10px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 8px;
    background: #F1F5F9;
    color: #334155;
    max-width: 135px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .adm-status-green { background: #DCFCE7; color: #15803D; }
  .adm-status-amber { background: #FEF3C7; color: #B45309; }
  .adm-status-red { background: #FEE2E2; color: #B91C1C; }
  .adm-status-blue { background: #DBEAFE; color: #1D4ED8; }

  /* ── 3 Stage Chips (İmtahan / Psixoloq / Tibb) ── */
  .adm-stages-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    margin-bottom: 9px;
  }
  .adm-stage-pill {
    border-radius: 11px;
    padding: 6px 5px;
    border: 1px solid #E2E8F0;
    background: #F8FAFC;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    text-align: center;
  }
  .adm-stage-k {
    font-size: 9.5px;
    font-weight: 700;
    color: #64748B;
    text-transform: uppercase;
  }
  .adm-stage-v {
    font-size: 10.5px;
    font-weight: 700;
    line-height: 1.2;
  }
  .adm-st-passed { background: #ECFDF5; border-color: #A7F3D0; }
  .adm-st-passed .adm-stage-v { color: #059669; }
  .adm-st-blue { background: #EFF6FF; border-color: #BFDBFE; }
  .adm-st-blue .adm-stage-v { color: #1D4ED8; }
  .adm-st-pending { background: #FFFBEB; border-color: #FDE68A; }
  .adm-st-pending .adm-stage-v { color: #B45309; }
  .adm-st-failed { background: #FEF2F2; border-color: #FECACA; }
  .adm-st-failed .adm-stage-v { color: #DC2626; }
  .adm-st-exempt { background: #F1F5F9; border-color: #CBD5E1; }
  .adm-st-exempt .adm-stage-v { color: #475569; }

  /* ── Compact Dates Strip ── */
  .adm-dates-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 10px;
  }
  .adm-date-chip {
    font-size: 10.5px;
    font-weight: 600;
    color: #475569;
    background: #F8FAFC;
    border: 1px solid #EEF2F6;
    border-radius: 7px;
    padding: 2px 7px;
  }

  /* ── Card Footer ── */
  .adm-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-top: 9px;
    border-top: 1px solid #F1F5F9;
  }
  .adm-primary-cta {
    flex: 1;
    border: none;
    border-radius: 11px;
    padding: 8px 12px;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    color: #FFFFFF;
    background: #2563EB;
  }
  .adm-primary-cta.cta-pdf { background: #D97706; }
  .adm-primary-cta.cta-class { background: #16A34A; }
  .adm-primary-cta.cta-danger { background: #DC2626; }
  .adm-primary-cta.cta-soft { background: #EFF6FF; color: #1D4ED8; }
  .adm-more-btn {
    border: 1px solid #E2E8F0;
    background: #F8FAFC;
    color: #1E293B;
    border-radius: 11px;
    padding: 8px 12px;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
  }

  /* ── Action Bottom Sheet ── */
  .adm-sheet-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.52);
    z-index: 1065;
    display: none;
    align-items: flex-end;
    justify-content: center;
  }
  .adm-sheet-backdrop.open {
    display: flex;
  }
  .adm-sheet {
    width: 100%;
    max-width: 520px;
    max-height: 78vh;
    max-height: 78dvh;
    background: #FFFFFF;
    border-top-left-radius: 24px;
    border-top-right-radius: 24px;
    padding: 12px 16px calc(92px + env(safe-area-inset-bottom, 12px)) 16px !important;
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    touch-action: pan-y;
    box-shadow: 0 -10px 30px rgba(15, 23, 42, 0.22);
  }
  .adm-sheet-handle {
    width: 38px;
    height: 4px;
    border-radius: 4px;
    background: #CBD5E1;
    margin: 0 auto 10px auto;
  }
  .adm-action-row {
    width: 100%;
    border: 1px solid #EEF2F6;
    background: #F8FAFC;
    border-radius: 13px;
    padding: 10px 12px;
    margin-bottom: 7px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    text-align: left;
  }
  .adm-action-row:active {
    background: #EFF6FF;
  }
  .adm-action-row-left {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .adm-action-ico {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
  }
  .adm-action-title {
    font-size: 13px;
    font-weight: 700;
    color: #0F172A;
  }
  .adm-action-desc {
    font-size: 11px;
    color: #64748B;
    margin-top: 1px;
  }

  /* ── Empty & Pagination ── */
  .adm-empty {
    background: #FFFFFF;
    border-radius: 18px;
    padding: 34px 20px;
    text-align: center;
    color: #64748B;
    border: 1px dashed #CBD5E1;
  }
  .adm-pagination {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 12px;
    padding: 6px 2px;
  }
  .adm-page-btn {
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 11px;
    padding: 8px 14px;
    font-size: 12px;
    font-weight: 700;
    color: #1E293B;
  }
  .adm-page-btn:disabled {
    opacity: 0.45;
  }
  .adm-page-info {
    font-size: 12px;
    font-weight: 700;
    color: #64748B;
  }
`;

export const ADMISSIONS_MOBILE_JS = `
  (function initAdmissionsMobile() {
    var path = (window.location.pathname || '').replace(/\\/+$/, '');
    var isAdmissionsPage = /^\\/(?:panel|gopanel)\\/academic\\/students\\/admissions$/.test(path);
    if (!isAdmissionsPage) return;

    document.body.classList.add('idrak-admissions-mobile');

    var table = document.getElementById('students');
    if (!table) return;

    var createBtnOrig = document.getElementById('open-create-modal');
    var navPills = document.querySelector('.nav.nav-pills');
    var navCard = navPills ? navPills.closest('.card') : null;
    if (navCard) navCard.classList.add('adm-hidden-desktop');

    var tableCard = table.closest('.card');
    if (tableCard) tableCard.classList.add('adm-hidden-desktop');

    // Find filter card/form
    var filterForm = document.querySelector('form[id*="filter"], .filter-form, form input[name="tab"]');
    var filterCard = filterForm ? (filterForm.closest('.card') || filterForm.closest('form')) : null;

    var shell = document.getElementById('adm-mobile-shell');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'adm-mobile-shell';
      shell.innerHTML =
        '<div class="adm-header-card">' +
          '<div class="adm-header-left">' +
            '<div class="adm-header-icon"><i class="fas fa-user-check"></i></div>' +
            '<div>' +
              '<h4 class="adm-header-title">Şagird Qəbulu</h4>' +
              '<div class="adm-header-sub" id="adm-header-sub">Qəbul müraciətləri və mərhələlər</div>' +
            '</div>' +
          '</div>' +
          '<div class="adm-header-btns">' +
            (filterCard ? '<button type="button" class="adm-filter-toggle" id="adm-toggle-filter" title="Filtr"><i class="fas fa-sliders-h"></i></button>' : '') +
            (createBtnOrig ? '<button type="button" class="adm-add-btn" id="adm-new-btn"><i class="fas fa-plus"></i> Əlavə et</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="adm-filter-box" id="adm-filter-box"></div>' +
        '<div class="adm-search-wrap">' +
          '<i class="fas fa-search adm-search-icon"></i>' +
          '<input type="search" class="adm-search-input" id="adm-search-input" placeholder="Ad, soyad, FİN və ya kod ilə axtar...">' +
          '<button type="button" class="adm-search-clear" id="adm-search-clear"><i class="fas fa-times"></i></button>' +
        '</div>' +
        '<div class="adm-tabs-strip" id="adm-tabs-strip"></div>' +
        '<div class="adm-meta-bar"><span id="adm-meta-count">Yüklənir...</span><span id="adm-meta-tab"></span></div>' +
        '<div class="adm-list" id="adm-list"></div>' +
        '<div class="adm-pagination" id="adm-pagination" style="display:none;">' +
          '<button type="button" class="adm-page-btn" id="adm-prev-btn"><i class="fas fa-chevron-left me-1"></i>Əvvəlki</button>' +
          '<span class="adm-page-info" id="adm-page-info">1 / 1</span>' +
          '<button type="button" class="adm-page-btn" id="adm-next-btn">Növbəti<i class="fas fa-chevron-right ms-1"></i></button>' +
        '</div>';

      var container = document.querySelector('.page-content .container-fluid') || document.querySelector('.page-content');
      if (container) container.insertBefore(shell, container.firstChild);

      // Move filter form inside collapsible box
      var filterBox = document.getElementById('adm-filter-box');
      if (filterBox && filterCard) {
        filterBox.appendChild(filterCard);
      }
    }

    var sheetBackdrop = document.getElementById('adm-sheet-backdrop');
    if (!sheetBackdrop) {
      sheetBackdrop = document.createElement('div');
      sheetBackdrop.id = 'adm-sheet-backdrop';
      sheetBackdrop.className = 'adm-sheet-backdrop';
      sheetBackdrop.innerHTML = '<div class="adm-sheet" id="adm-sheet-content"></div>';
      document.body.appendChild(sheetBackdrop);
      sheetBackdrop.addEventListener('click', function(e) {
        if (e.target === sheetBackdrop) sheetBackdrop.classList.remove('open');
      });
    }

    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, function(ch) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] || ch;
      });
    }

    // Bind "+ Əlavə et" and Filter toggle
    var newBtn = document.getElementById('adm-new-btn');
    if (newBtn && createBtnOrig && !newBtn.dataset.bound) {
      newBtn.dataset.bound = '1';
      newBtn.addEventListener('click', function() { createBtnOrig.click(); });
    }
    var filterToggle = document.getElementById('adm-toggle-filter');
    if (filterToggle && !filterToggle.dataset.bound) {
      filterToggle.dataset.bound = '1';
      filterToggle.addEventListener('click', function() {
        var fb = document.getElementById('adm-filter-box');
        if (fb) fb.classList.toggle('open');
      });
    }

    // Mirror Tabs into horizontal pill strip
    function renderTabs() {
      var strip = document.getElementById('adm-tabs-strip');
      var metaTab = document.getElementById('adm-meta-tab');
      if (!strip || !navPills) return;
      var links = navPills.querySelectorAll('a.nav-link');
      var html = '';
      var activeLabel = '';
      links.forEach(function(a) {
        var href = a.getAttribute('href') || '#';
        var isAct = a.classList.contains('active');
        var text = a.textContent.trim();
        if (isAct) activeLabel = text;
        html += '<a class="adm-tab-pill' + (isAct ? ' active' : '') + '" href="' + esc(href) + '">' + esc(text) + '</a>';
      });
      strip.innerHTML = html;
      if (metaTab) metaTab.textContent = activeLabel;
      var activeEl = strip.querySelector('.adm-tab-pill.active');
      if (activeEl && activeEl.scrollIntoView) {
        try { activeEl.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {}
      }
    }
    renderTabs();

    // Wire Search
    var searchInput = document.getElementById('adm-search-input');
    var searchClear = document.getElementById('adm-search-clear');
    var sTimer = null;
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = '1';
      searchInput.addEventListener('input', function() {
        var val = searchInput.value || '';
        if (searchClear) searchClear.classList.toggle('visible', val.length > 0);
        clearTimeout(sTimer);
        sTimer = setTimeout(function() {
          if (window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#students')) {
            window.$('#students').DataTable().search(val).draw();
          }
        }, 250);
      });
      if (searchClear) {
        searchClear.addEventListener('click', function() {
          searchInput.value = '';
          searchClear.classList.remove('visible');
          if (window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#students')) {
            window.$('#students').DataTable().search('').draw();
          }
        });
      }
    }

    function getBtnTip(el) {
      if (!el) return '';
      return (
        el.getAttribute('title') ||
        el.getAttribute('data-bs-original-title') ||
        el.getAttribute('aria-label') ||
        el.getAttribute('data-title') ||
        ''
      ).trim();
    }

    function triggerRealControl(orig) {
      if (!orig) return;
      var href = (orig.getAttribute('href') || '').trim();
      var isModalOrAjax =
        orig.classList.contains('edit') ||
        orig.classList.contains('open_modal') ||
        orig.classList.contains('delete-item') ||
        orig.classList.contains('btn-reject-student') ||
        orig.hasAttribute('data-route') ||
        orig.hasAttribute('data-url') ||
        orig.hasAttribute('onclick');
      var isRealLink =
        orig.tagName === 'A' &&
        !isModalOrAjax &&
        href !== '' &&
        href !== '#' &&
        href.indexOf('javascript:') !== 0;

      if (isRealLink) {
        window.location.href = href;
      } else {
        try {
          if (window.$) {
            window.$(orig).trigger('click');
            return;
          }
        } catch (e) {}
        orig.click();
      }
    }

    function stageToneFromBtn(btn) {
      if (!btn) return 'exempt';
      var cls = btn.className || '';
      if (cls.indexOf('btn-success') !== -1) return 'passed';
      if (cls.indexOf('btn-primary') !== -1) return 'blue';
      if (cls.indexOf('btn-danger') !== -1) return 'failed';
      if (cls.indexOf('btn-warning') !== -1) return 'pending';
      return 'exempt';
    }

    function shortStageValue(btn) {
      if (!btn) return 'Gözlənilir';
      var titleStr = getBtnTip(btn);
      if (titleStr) {
        var clean = titleStr
          .replace(/^[^:]+:\\s*/, '')
          .replace(/\\s*\\[.*$/, '')
          .replace(/\\s*-\\s*.*$/, '')
          .trim();
        if (clean) return clean;
      }
      var tone = stageToneFromBtn(btn);
      if (tone === 'passed') return 'Keçib';
      if (tone === 'blue') return 'Qiymətləndirildi';
      if (tone === 'failed') return 'Uyğunsuz';
      if (tone === 'exempt') return 'Azad';
      return 'Gözlənilir';
    }

    function statusTone(text) {
      var t = (text || '').toLowerCase();
      if (t.indexOf('imzalan') !== -1 || t.indexOf('aktiv') !== -1 || t.indexOf('təsdiq') !== -1) return 'adm-status-green';
      if (t.indexOf('imtina') !== -1 || t.indexOf('uyğunsuz') !== -1 || t.indexOf('ləğv') !== -1) return 'adm-status-red';
      if (t.indexOf('müqavilə') !== -1) return 'adm-status-blue';
      if (t.indexOf('gözlə') !== -1) return 'adm-status-amber';
      return '';
    }

    function classifyActions(actionTd) {
      var result = {
        examInfoBtn: null,
        psyInfoBtn: null,
        medInfoBtn: null,
        primaryBtn: null,
        primaryLabel: '',
        primaryIcon: 'fas fa-file-signature',
        primaryClass: '',
        allActions: []
      };
      if (!actionTd) return result;

      var controls = actionTd.querySelectorAll('a, button');
      controls.forEach(function(el) {
        var title = getBtnTip(el);
        var hasGrad = !!el.querySelector('.fa-graduation-cap');
        var hasBrain = !!el.querySelector('.fa-brain');
        var hasMed = !!el.querySelector('.fa-notes-medical');
        var hasUser = !!el.querySelector('.fa-user');
        var hasContract = !!el.querySelector('.fa-file-signature');
        var hasPdf = !!el.querySelector('.fa-file-pdf');
        var hasSchool = !!el.querySelector('.fa-school');
        var hasReject = el.classList.contains('btn-reject-student') || !!el.querySelector('.fa-user-slash');
        var hasReason = !!el.querySelector('.fa-comment-slash');
        var hasEdit = el.classList.contains('edit') || !!el.querySelector('.fa-edit, .fa-pen, .fa-pencil-alt');
        var hasDelete = el.classList.contains('delete-item') || !!el.querySelector('.fa-trash, .fa-trash-alt');
        var hasOnclick = !!el.getAttribute('onclick');

        // Separate passive stage indicator badges (İmtahan / Psixoloq / Tibb) from real clickable action buttons
        if (hasGrad && !hasOnclick) { result.examInfoBtn = el; return; }
        if (hasBrain && !hasOnclick) { result.psyInfoBtn = el; return; }
        if (hasMed && !hasOnclick) { result.medInfoBtn = el; return; }

        var item = { el: el, title: title || 'Əməliyyat', desc: '', icon: 'fas fa-ellipsis-h', bg: '#EFF6FF', color: '#1D4ED8', priority: 50 };

        if (hasContract) {
          item.title = title || 'Müqavilə yarat';
          item.desc = 'Şagird üçün təhsil müqaviləsi rəsmiləşdir';
          item.icon = 'fas fa-file-signature';
          item.bg = '#DBEAFE'; item.color = '#1D4ED8'; item.priority = 1;
          if (!result.primaryBtn) { result.primaryBtn = el; result.primaryLabel = 'Müqavilə yarat'; result.primaryIcon = 'fas fa-file-signature'; result.primaryClass = ''; }
        } else if (hasPdf) {
          item.title = title || 'Müqavilə PDF';
          item.desc = 'İmzalanmış müqaviləyə bax / çap et';
          item.icon = 'fas fa-file-pdf';
          item.bg = '#FEF3C7'; item.color = '#D97706'; item.priority = 2;
          if (!result.primaryBtn) { result.primaryBtn = el; result.primaryLabel = 'Müqavilə PDF'; result.primaryIcon = 'fas fa-file-pdf'; result.primaryClass = 'cta-pdf'; }
        } else if (hasSchool) {
          item.title = title || 'Sinif təyin et';
          item.desc = 'Şagirdi uyğun sinfə yerləşdir';
          item.icon = 'fas fa-school';
          item.bg = '#DCFCE7'; item.color = '#15803D'; item.priority = 3;
          if (!result.primaryBtn) { result.primaryBtn = el; result.primaryLabel = 'Sinif təyin et'; result.primaryIcon = 'fas fa-school'; result.primaryClass = 'cta-class'; }
        } else if (hasGrad && hasOnclick) {
          item.title = 'İmtahan Nəticəsi';
          item.desc = 'Fənlər üzrə bal detallarına bax';
          item.icon = 'fas fa-graduation-cap';
          item.bg = '#FEF3C7'; item.color = '#D97706'; item.priority = 4;
          if (!result.primaryBtn) { result.primaryBtn = el; result.primaryLabel = 'İmtahan Nəticəsi'; result.primaryIcon = 'fas fa-graduation-cap'; result.primaryClass = 'cta-pdf'; }
        } else if (hasBrain && hasOnclick) {
          item.title = 'Psixoloq Rəyi';
          item.desc = 'Psixoloqun yoxlanış rəyini oxu';
          item.icon = 'fas fa-brain';
          item.bg = '#FEE2E2'; item.color = '#DC2626'; item.priority = 4;
          if (!result.primaryBtn) { result.primaryBtn = el; result.primaryLabel = 'Psixoloq Rəyi'; result.primaryIcon = 'fas fa-brain'; result.primaryClass = 'cta-danger'; }
        } else if (hasReason) {
          item.title = 'İmtina Səbəbi';
          item.desc = 'Qəbuldan imtina qeydini gör';
          item.icon = 'fas fa-comment-slash';
          item.bg = '#FEE2E2'; item.color = '#DC2626'; item.priority = 4;
          if (!result.primaryBtn) { result.primaryBtn = el; result.primaryLabel = 'İmtina Səbəbi'; result.primaryIcon = 'fas fa-comment-slash'; result.primaryClass = 'cta-danger'; }
        } else if (hasUser) {
          item.title = title || 'Şagird Profili';
          item.desc = 'Şagirdin tam məlumat səhifəsini aç';
          item.icon = 'fas fa-user';
          item.bg = '#E0F2FE'; item.color = '#0284C7'; item.priority = 10;
        } else if (hasEdit) {
          item.title = title || 'Məlumatları düzəlt';
          item.desc = 'Qəbul və ailə məlumatlarını yenilə';
          item.icon = 'fas fa-pen';
          item.bg = '#DCFCE7'; item.color = '#15803D'; item.priority = 15;
        } else if (hasReject) {
          item.title = title || 'İmtina etdi';
          item.desc = 'Müraciəti imtina siyahısına keçir';
          item.icon = 'fas fa-user-slash';
          item.bg = '#FEE2E2'; item.color = '#DC2626'; item.priority = 25;
        } else if (hasDelete) {
          item.title = title || 'Sil';
          item.desc = 'Qəbul qeydini sil';
          item.icon = 'fas fa-trash';
          item.bg = '#FEE2E2'; item.color = '#B91C1C'; item.priority = 30;
        }

        result.allActions.push(item);
      });

      result.allActions.sort(function(a, b) { return a.priority - b.priority; });

      // Fallback primary CTA -> Şagird Profili
      if (!result.primaryBtn && result.allActions.length > 0) {
        var prof = result.allActions.find(function(x) { return x.icon === 'fas fa-user'; }) || result.allActions[0];
        result.primaryBtn = prof.el;
        result.primaryLabel = prof.title;
        result.primaryIcon = prof.icon;
        result.primaryClass = 'cta-soft';
      }

      return result;
    }

    function openActionsSheet(student) {
      var content = document.getElementById('adm-sheet-content');
      if (!content) return;

      var examTip = getBtnTip(student.actions.examInfoBtn) || ('İmtahan: ' + shortStageValue(student.actions.examInfoBtn));
      var psyTip = getBtnTip(student.actions.psyInfoBtn) || ('Psixoloq: ' + shortStageValue(student.actions.psyInfoBtn));
      var medTip = getBtnTip(student.actions.medInfoBtn) || ('Tibb: ' + shortStageValue(student.actions.medInfoBtn));

      var stagesSummary = '';
      if (examTip || psyTip || medTip) {
        stagesSummary =
          '<div style="background:#F8FAFC;border:1px solid #EEF2F6;border-radius:13px;padding:10px 12px;margin-bottom:12px;font-size:11.5px;color:#334155;display:flex;flex-direction:column;gap:4px;">' +
            (examTip ? '<div><i class="fas fa-graduation-cap text-primary me-2"></i>' + esc(examTip) + '</div>' : '') +
            (psyTip ? '<div><i class="fas fa-brain text-purple me-2"></i>' + esc(psyTip) + '</div>' : '') +
            (medTip ? '<div><i class="fas fa-notes-medical text-danger me-2"></i>' + esc(medTip) + '</div>' : '') +
          '</div>';
      }

      var rowsHtml = '';
      student.actions.allActions.forEach(function(act, idx) {
        rowsHtml +=
          '<button type="button" class="adm-action-row" data-act-idx="' + idx + '">' +
            '<div class="adm-action-row-left">' +
              '<div class="adm-action-ico" style="background:' + act.bg + ';color:' + act.color + ';"><i class="' + act.icon + '"></i></div>' +
              '<div style="min-width:0;">' +
                '<div class="adm-action-title">' + esc(act.title) + '</div>' +
                (act.desc ? '<div class="adm-action-desc">' + esc(act.desc) + '</div>' : '') +
              '</div>' +
            '</div>' +
            '<i class="fas fa-chevron-right text-muted" style="font-size:11px;"></i>' +
          '</button>';
      });

      content.innerHTML =
        '<div class="adm-sheet-handle"></div>' +
        '<div class="d-flex align-items-center justify-content-between mb-2">' +
          '<div>' +
            '<div style="font-size:15.5px;font-weight:800;color:#0F172A;">' + esc(student.fullName) + '</div>' +
            '<div style="font-size:11.5px;color:#64748B;">' +
              (student.targetClass !== '-' ? 'Sinif: ' + esc(student.targetClass) + ' • ' : '') +
              (student.finCode ? 'FİN: ' + esc(student.finCode) : '') +
            '</div>' +
          '</div>' +
          '<span class="adm-status-badge ' + statusTone(student.statusText) + '">' + esc(student.statusText) + '</span>' +
        '</div>' +
        stagesSummary +
        rowsHtml;

      content.querySelectorAll('.adm-action-row').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var idx = parseInt(btn.getAttribute('data-act-idx'), 10);
          var act = student.actions.allActions[idx];
          sheetBackdrop.classList.remove('open');
          if (act && act.el) {
            triggerRealControl(act.el);
          }
        });
      });

      sheetBackdrop.classList.add('open');
    }

    function renderCards() {
      var list = document.getElementById('adm-list');
      var metaCount = document.getElementById('adm-meta-count');
      var headerSub = document.getElementById('adm-header-sub');
      if (!list) return;

      var rows = table.querySelectorAll('tbody tr');
      var items = [];
      rows.forEach(function(tr) {
        if (tr.querySelector('.dataTables_empty')) return;
        var tds = tr.querySelectorAll('td');
        if (!tds || tds.length < 8) return;

        var offset = tds[0].querySelector('input[type="checkbox"]') ? 1 : 0;
        var code = (tds[offset + 1] ? tds[offset + 1].textContent : '').trim();
        var finCode = (tds[offset + 2] ? tds[offset + 2].textContent : '').trim();
        var firstName = (tds[offset + 3] ? tds[offset + 3].textContent : '').trim();
        var surname = (tds[offset + 4] ? tds[offset + 4].textContent : '').trim();
        var fatherName = (tds[offset + 5] ? tds[offset + 5].textContent : '').trim();
        var targetClass = (tds[offset + 6] ? tds[offset + 6].textContent : '-').trim();
        var statusText = (tds[offset + 7] ? tds[offset + 7].textContent : '').trim();

        var datesTd = tds[tds.length - 2];
        var dateChips = [];
        if (datesTd) {
          datesTd.querySelectorAll('div').forEach(function(d) {
            var t = d.textContent.trim();
            if (t && t !== '-') dateChips.push(t);
          });
        }

        var actionTd = tds[tds.length - 1];
        var actions = classifyActions(actionTd);
        var fullName = [firstName, surname, fatherName].filter(Boolean).join(' ') || 'Şagird';
        var initials = ((firstName[0] || '') + (surname[0] || '')).toUpperCase() || 'Ş';

        items.push({
          code: code && code !== '-' ? code : '',
          finCode: finCode && finCode !== '-' ? finCode : '',
          fullName: fullName,
          initials: initials,
          targetClass: targetClass || '-',
          statusText: statusText || 'Gözləyir',
          dateChips: dateChips,
          actions: actions
        });
      });

      if (metaCount) metaCount.textContent = items.length + ' müraciət göstərilir';
      if (headerSub) headerSub.textContent = items.length > 0 ? items.length + ' qəbul qeydi' : 'Qəbul müraciətləri və mərhələlər';

      if (items.length === 0) {
        list.innerHTML =
          '<div class="adm-empty">' +
            '<i class="fas fa-user-check" style="font-size:28px;color:#94A3B8;margin-bottom:8px;display:block;"></i>' +
            '<div style="font-size:14px;font-weight:700;color:#334155;">Müraciət tapılmadı</div>' +
            '<div style="font-size:12px;margin-top:4px;">Bu bölmədə uyğun qəbul qeydi yoxdur.</div>' +
          '</div>';
      } else {
        list.innerHTML = '';
        items.forEach(function(st) {
          var card = document.createElement('div');
          card.className = 'adm-card';

          var datesHtml = st.dateChips.length
            ? '<div class="adm-dates-strip">' + st.dateChips.map(function(dc) { return '<span class="adm-date-chip">' + esc(dc) + '</span>'; }).join('') + '</div>'
            : '';

          card.innerHTML =
            '<div class="adm-card-top">' +
              '<div class="adm-student-row">' +
                '<div class="adm-avatar">' + esc(st.initials) + '</div>' +
                '<div style="min-width:0;">' +
                  '<div class="adm-name">' + esc(st.fullName) + '</div>' +
                  '<div class="adm-subline">' +
                    (st.finCode ? '<span>FİN: ' + esc(st.finCode) + '</span>' : '') +
                    (st.code ? '<span>' + esc(st.code) + '</span>' : '') +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="adm-right-badges">' +
                (st.targetClass !== '-' ? '<span class="adm-class-badge">' + esc(st.targetClass) + '</span>' : '') +
                '<span class="adm-status-badge ' + statusTone(st.statusText) + '">' + esc(st.statusText) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="adm-stages-row">' +
              '<div class="adm-stage-pill adm-st-' + stageToneFromBtn(st.actions.examInfoBtn) + '">' +
                '<span class="adm-stage-k">İmtahan</span>' +
                '<span class="adm-stage-v">' + esc(shortStageValue(st.actions.examInfoBtn)) + '</span>' +
              '</div>' +
              '<div class="adm-stage-pill adm-st-' + stageToneFromBtn(st.actions.psyInfoBtn) + '">' +
                '<span class="adm-stage-k">Psixoloq</span>' +
                '<span class="adm-stage-v">' + esc(shortStageValue(st.actions.psyInfoBtn)) + '</span>' +
              '</div>' +
              '<div class="adm-stage-pill adm-st-' + stageToneFromBtn(st.actions.medInfoBtn) + '">' +
                '<span class="adm-stage-k">Tibb</span>' +
                '<span class="adm-stage-v">' + esc(shortStageValue(st.actions.medInfoBtn)) + '</span>' +
              '</div>' +
            '</div>' +
            datesHtml +
            '<div class="adm-card-footer">' +
              (st.actions.primaryBtn
                ? '<button type="button" class="adm-primary-cta ' + st.actions.primaryClass + '"><i class="' + st.actions.primaryIcon + '"></i> ' + esc(st.actions.primaryLabel) + '</button>'
                : '') +
              '<button type="button" class="adm-more-btn"><i class="fas fa-ellipsis-h"></i> Əməliyyatlar</button>' +
            '</div>';

          var pBtn = card.querySelector('.adm-primary-cta');
          if (pBtn && st.actions.primaryBtn) {
            pBtn.addEventListener('click', function() {
              triggerRealControl(st.actions.primaryBtn);
            });
          }
          card.querySelector('.adm-more-btn').addEventListener('click', function() { openActionsSheet(st); });
          card.querySelector('.adm-stages-row').addEventListener('click', function() { openActionsSheet(st); });

          list.appendChild(card);
        });
      }

      // Sync pagination
      var pagWrap = document.getElementById('adm-pagination');
      var prevBtn = document.getElementById('adm-prev-btn');
      var nextBtn = document.getElementById('adm-next-btn');
      var pageInfo = document.getElementById('adm-page-info');
      if (pagWrap && window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#students')) {
        var dt = window.$('#students').DataTable();
        var info = dt.page.info();
        if (info && info.pages > 1) {
          pagWrap.style.display = 'flex';
          pageInfo.textContent = (info.page + 1) + ' / ' + info.pages;
          prevBtn.disabled = info.page <= 0;
          nextBtn.disabled = info.page >= info.pages - 1;
          prevBtn.onclick = function() { dt.page('previous').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
          nextBtn.onclick = function() { dt.page('next').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
        } else {
          pagWrap.style.display = 'none';
        }
      }
    }

    if (window.$) {
      window.$(document).on('draw.dt', '#students', function() {
        renderCards();
      });
    }
    var tbody = table.querySelector('tbody');
    if (tbody) {
      var obs = new MutationObserver(function() { renderCards(); });
      obs.observe(tbody, { childList: true, subtree: true });
    }
    setTimeout(renderCards, 300);
    setTimeout(renderCards, 900);
  })();
`;
