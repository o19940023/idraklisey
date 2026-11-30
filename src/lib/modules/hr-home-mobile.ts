/**
 * 2026-2027 PREMIUM HR ROLE HOME HUB (100% Mobile-Only)
 * Target role: HR / İnsan Resursları / Kadrlar
 * Page: /panel (dashboard only)
 *
 * Zero changes on the Laravel server — fetches 100% real live counts & rows
 * from existing authenticated DataTable endpoints:
 *   - /panel/datatable/gopanel.employee.employee
 *   - /panel/datatable/gopanel.employee.contracts
 *   - Existing dashboard birthday widget (fallback + enrichment)
 *
 * Includes:
 *   1. Quick Shortcuts (İşçilər, Yeni İşçi, Əmək Müqavilələri, Davamiyyət/Tabel)
 *   2. 3 Executive KPI Cards (Ümumi İşçi Sayı, Əmək Müqavilələri, Yaxınlaşan Ad Günləri)
 *   3. Dark Midnight Navy "Müqavilə Növləri & Bitmə Müddətləri" SVG Donut + Timeline Chart
 *   4. Expiring-Soon Contracts & Upcoming Birthdays live cards
 */

export const HR_HOME_MOBILE_CSS = `
  /* =========================================================
     HR ROLE CUSTOM MOBILE HOME HUB (HR role only)
     ========================================================= */
  .dashboard-page.idrak-hr-home-active > .container-fluid > .dash-hero-banner,
  .dashboard-page.idrak-hr-home-active > .container-fluid > .row:not(#idrak-hr-home-row),
  .dashboard-page.idrak-hr-home-active #idrak-staff-mobile-hub {
    display: none !important;
  }

  #idrak-hr-home {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    margin: 2px 0 18px !important;
  }

  .ihr-sec-title {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-left: 9px !important;
    border-left: 3px solid #2563EB !important;
    margin: 2px 0 -4px 0 !important;
  }

  .ihr-sec-title span {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.45px !important;
  }

  .ihr-sec-link {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #2563EB !important;
    text-decoration: none !important;
  }

  /* ---------- 1. Quick Shortcuts (2x2 Flagship Action Grid) ---------- */
  .ihr-shortcuts {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 9px !important;
  }

  .ihr-sc-btn {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 17px !important;
    padding: 12px 11px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 11px rgba(15, 23, 42, 0.04) !important;
    transition: transform 0.14s ease !important;
  }

  .ihr-sc-btn:active {
    transform: scale(0.97) !important;
  }

  .ihr-sc-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    flex-shrink: 0 !important;
  }

  .ihr-sc-txt {
    min-width: 0 !important;
    flex: 1 !important;
  }

  .ihr-sc-lbl {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  .ihr-sc-sub {
    font-size: 10px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* ---------- 2. Executive KPI Cards ---------- */
  .ihr-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 9px !important;
  }

  .ihr-kpi-card {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    border-radius: 18px !important;
    padding: 13px 12px !important;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.035) !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
    gap: 8px !important;
    text-decoration: none !important;
    position: relative !important;
    overflow: hidden !important;
  }

  .ihr-kpi-card.full {
    grid-column: 1 / -1 !important;
    flex-direction: row !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 13px 14px !important;
  }

  .ihr-kpi-card::before {
    content: '' !important;
    position: absolute !important;
    left: 0 !important;
    top: 12px !important;
    bottom: 12px !important;
    width: 3.5px !important;
    border-radius: 0 4px 4px 0 !important;
    background: var(--ihr-accent, #2563EB) !important;
  }

  .ihr-kpi-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 6px !important;
  }

  .ihr-kpi-lbl {
    font-size: 9.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.35px !important;
  }

  .ihr-kpi-ico {
    width: 30px !important;
    height: 30px !important;
    border-radius: 10px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    flex-shrink: 0 !important;
  }

  .ihr-kpi-num {
    font-size: 22px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    letter-spacing: -0.6px !important;
    line-height: 1.08 !important;
  }

  .ihr-kpi-pills {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    padding-top: 6px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .ihr-pill {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    padding: 2.5px 6px !important;
    border-radius: 6px !important;
    line-height: 1.2 !important;
    white-space: nowrap !important;
  }

  /* ---------- 3. Dark Midnight Navy Contracts Chart Card ---------- */
  .ihr-chart-card {
    position: relative !important;
    overflow: hidden !important;
    background: linear-gradient(145deg, #081028 0%, #0E1D42 55%, #162E63 100%) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 22px !important;
    box-shadow: 0 10px 26px rgba(8, 16, 40, 0.22) !important;
    padding: 15px 14px 14px !important;
    color: #FFFFFF !important;
  }

  .ihr-chart-card::after {
    content: '' !important;
    position: absolute !important;
    top: -65px !important;
    right: -45px !important;
    width: 180px !important;
    height: 180px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(96, 165, 250, 0.24) 0%, rgba(96, 165, 250, 0) 70%) !important;
    pointer-events: none !important;
  }

  .ihr-chart-head {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 12px !important;
  }

  .ihr-chart-kicker {
    font-size: 9px !important;
    font-weight: 800 !important;
    color: rgba(203, 213, 225, 0.68) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.7px !important;
  }

  .ihr-chart-title {
    font-size: 15px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.25px !important;
    margin-top: 2px !important;
  }

  .ihr-chart-sub {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: rgba(203, 213, 225, 0.65) !important;
    margin-top: 2px !important;
  }

  .ihr-donut-wrap {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    align-items: center !important;
    gap: 14px !important;
    background: rgba(255, 255, 255, 0.06) !important;
    border: 1px solid rgba(255, 255, 255, 0.09) !important;
    border-radius: 16px !important;
    padding: 11px 12px !important;
    margin-bottom: 12px !important;
  }

  .ihr-donut-svg-box {
    position: relative !important;
    width: 82px !important;
    height: 82px !important;
    flex-shrink: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .ihr-donut-center {
    position: absolute !important;
    inset: 0 !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    pointer-events: none !important;
  }

  .ihr-donut-center b {
    font-size: 16px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1 !important;
  }

  .ihr-donut-center span {
    font-size: 8px !important;
    font-weight: 700 !important;
    color: rgba(203, 213, 225, 0.72) !important;
    text-transform: uppercase !important;
    margin-top: 2px !important;
  }

  .ihr-legend {
    flex: 1 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
    min-width: 0 !important;
  }

  .ihr-leg-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 6px !important;
    font-size: 11px !important;
  }

  .ihr-leg-left {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    color: rgba(241, 245, 249, 0.9) !important;
    font-weight: 700 !important;
    min-width: 0 !important;
  }

  .ihr-dot {
    width: 8px !important;
    height: 8px !important;
    border-radius: 50% !important;
    flex-shrink: 0 !important;
  }

  .ihr-leg-val {
    font-weight: 900 !important;
    color: #FFFFFF !important;
    white-space: nowrap !important;
  }

  .ihr-bars {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .ihr-bar-row {
    display: flex !important;
    flex-direction: column !important;
    gap: 4px !important;
  }

  .ihr-bar-meta {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.9) !important;
  }

  .ihr-bar-track {
    width: 100% !important;
    height: 7px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.1) !important;
    overflow: hidden !important;
  }

  .ihr-bar-fill {
    height: 100% !important;
    border-radius: 999px !important;
    transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1) !important;
  }

  /* ---------- 4. White List Cards (Expiring Contracts & Birthdays) ---------- */
  .ihr-list-card {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    border-radius: 18px !important;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.035) !important;
    overflow: hidden !important;
  }

  .ihr-list-item {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 10px 12px !important;
    border-bottom: 1px solid #F1F5F9 !important;
    text-decoration: none !important;
  }

  .ihr-list-item:last-child {
    border-bottom: none !important;
  }

  .ihr-avatar {
    width: 34px !important;
    height: 34px !important;
    border-radius: 11px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    color: #FFFFFF !important;
    font-size: 11.5px !important;
    font-weight: 900 !important;
    flex-shrink: 0 !important;
  }

  .ihr-item-info {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ihr-item-name {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ihr-item-sub {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ihr-badge {
    font-size: 10px !important;
    font-weight: 800 !important;
    padding: 4px 8px !important;
    border-radius: 9px !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .ihr-empty {
    padding: 14px !important;
    text-align: center !important;
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }
`;

export const HR_HOME_MOBILE_JS = `
(function() {
  try {
    if (document.getElementById('idrak-hr-home')) return;

    var dash = document.querySelector('.dashboard-page');
    if (!dash) return;

    var roleEl = document.querySelector('#page-header-user-dropdown small, .vertical-menu small');
    var roleTxt = roleEl ? (roleEl.textContent || '').trim().toLowerCase() : '';

    // Strictly match ONLY HR role (never Super Admin, Admissions, Teacher, Student, Parent)
    var isHrRole = (
      roleTxt === 'hr'
      || roleTxt.indexOf('hr ') === 0
      || roleTxt.indexOf(' hr') !== -1
      || roleTxt.indexOf('insan resurs') !== -1
      || roleTxt.indexOf('insan resur') !== -1
      || roleTxt.indexOf('kadr') !== -1
      || roleTxt.indexOf('human resource') !== -1
    );
    var isExcluded = roleTxt.indexOf('super') !== -1
      || roleTxt.indexOf('qəbul') !== -1
      || roleTxt.indexOf('qebul') !== -1
      || roleTxt.indexOf('direktor') !== -1;

    if (!isHrRole || isExcluded) return;

    dash.classList.add('idrak-hr-home-active');

    var container = dash.querySelector('.container-fluid') || dash;
    var origin = window.location.origin;

    var URLS = {
      employees: origin + '/panel/employee/employees',
      newEmployee: origin + '/panel/employee/employees/store',
      contracts: origin + '/panel/employee/contracts',
      attendances: origin + '/panel/employee/attendances',
      dtEmployees: origin + '/panel/datatable/gopanel.employee.employee',
      dtContracts: origin + '/panel/datatable/gopanel.employee.contracts'
    };

    var esc = function(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    };

    var stripHtml = function(s) {
      if (!s) return '';
      var tmp = document.createElement('div');
      tmp.innerHTML = String(s);
      return (tmp.textContent || tmp.innerText || '').replace(/\\s+/g, ' ').trim();
    };

    var getInitials = function(name) {
      var parts = String(name || '').trim().split(/\\s+/).filter(Boolean);
      if (parts.length >= 2) return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
      return (parts[0] ? parts[0].slice(0, 2) : 'HR').toUpperCase();
    };

    var AV_BG = [
      'linear-gradient(135deg,#2563EB,#60A5FA)',
      'linear-gradient(135deg,#7C3AED,#A78BFA)',
      'linear-gradient(135deg,#059669,#34D399)',
      'linear-gradient(135deg,#D97706,#FBBF24)',
      'linear-gradient(135deg,#DB2777,#F472B6)',
      'linear-gradient(135deg,#0891B2,#22D3EE)'
    ];

    // Scrape upcoming birthdays if already present on the web dashboard DOM
    var domBirthdays = [];
    try {
      var cards = dash.querySelectorAll('.card');
      for (var ci = 0; ci < cards.length; ci++) {
        var hdr = (cards[ci].querySelector('.card-header, .card-title, h5, h6') || {}).textContent || '';
        if (/ad\\s*gün|ad\\s*gun|birthday|doğum/i.test(hdr)) {
          var items = cards[ci].querySelectorAll('.list-group-item, tr, .d-flex.align-items-center');
          for (var ii = 0; ii < items.length; ii++) {
            var txt = (items[ii].textContent || '').replace(/\\s+/g, ' ').trim();
            if (txt && txt.length > 3 && txt.length < 140) {
              var nameEl = items[ii].querySelector('strong, b, h6, .fw-bold, .fw-semibold, a');
              var bName = nameEl ? (nameEl.textContent || '').replace(/\\s+/g, ' ').trim() : txt.split(' ').slice(0, 2).join(' ');
              var badgeEl = items[ii].querySelector('.badge, small, .text-muted');
              var bDate = badgeEl ? (badgeEl.textContent || '').replace(/\\s+/g, ' ').trim() : '';
              if (bName && !/tapılmadı|yoxdur/i.test(bName)) {
                domBirthdays.push({ name: bName, sub: 'Əməkdaş', dateLabel: bDate || 'Yaxında', daysLeft: 99 });
              }
            }
          }
          break;
        }
      }
    } catch (e) {}

    // Create root shell immediately (Zero-Flash!)
    var rowWrap = document.createElement('div');
    rowWrap.id = 'idrak-hr-home-row';
    rowWrap.className = 'row';
    var colWrap = document.createElement('div');
    colWrap.className = 'col-12';

    var hub = document.createElement('div');
    hub.id = 'idrak-hr-home';
    hub.innerHTML = ''
      // 1. Quick Shortcuts
      + '<div class="ihr-sec-title"><span>HR Sürətli Keçidlər</span></div>'
      + '<div class="ihr-shortcuts">'
      +   '<a href="' + URLS.employees + '" class="ihr-sc-btn">'
      +     '<div class="ihr-sc-ico" style="background:#EFF6FF;color:#2563EB;"><i class="fas fa-users"></i></div>'
      +     '<div class="ihr-sc-txt"><div class="ihr-sc-lbl">İşçilər</div><div class="ihr-sc-sub">Tam siyahı & profil</div></div>'
      +   '</a>'
      +   '<a href="' + URLS.newEmployee + '" class="ihr-sc-btn">'
      +     '<div class="ihr-sc-ico" style="background:#ECFDF5;color:#059669;"><i class="fas fa-user-plus"></i></div>'
      +     '<div class="ihr-sc-txt"><div class="ihr-sc-lbl">Yeni İşçi</div><div class="ihr-sc-sub">Qeydiyyat əlavə et</div></div>'
      +   '</a>'
      +   '<a href="' + URLS.contracts + '" class="ihr-sc-btn">'
      +     '<div class="ihr-sc-ico" style="background:#F5F3FF;color:#7C3AED;"><i class="fas fa-file-signature"></i></div>'
      +     '<div class="ihr-sc-txt"><div class="ihr-sc-lbl">Müqavilələr</div><div class="ihr-sc-sub">Əmək müqavilələri</div></div>'
      +   '</a>'
      +   '<a href="' + URLS.attendances + '" class="ihr-sc-btn">'
      +     '<div class="ihr-sc-ico" style="background:#FFF7ED;color:#EA580C;"><i class="fas fa-calendar-check"></i></div>'
      +     '<div class="ihr-sc-txt"><div class="ihr-sc-lbl">Davamiyyət</div><div class="ihr-sc-sub">Aylıq işçi tabeli</div></div>'
      +   '</a>'
      + '</div>'

      // 2. KPI Cards
      + '<div class="ihr-sec-title"><span>Əsas HR Göstəriciləri</span></div>'
      + '<div class="ihr-kpi-grid">'
      +   '<a href="' + URLS.employees + '" class="ihr-kpi-card" style="--ihr-accent:#2563EB;">'
      +     '<div class="ihr-kpi-top"><span class="ihr-kpi-lbl">Ümumi İşçilər</span><span class="ihr-kpi-ico" style="background:#EFF6FF;color:#2563EB;"><i class="fas fa-user-tie"></i></span></div>'
      +     '<div class="ihr-kpi-num" id="ihr-emp-total">...</div>'
      +     '<div class="ihr-kpi-pills" id="ihr-emp-pills"><span class="ihr-pill" style="background:#F1F5F9;color:#64748B;">Yüklənir...</span></div>'
      +   '</a>'
      +   '<a href="' + URLS.contracts + '" class="ihr-kpi-card" style="--ihr-accent:#7C3AED;">'
      +     '<div class="ihr-kpi-top"><span class="ihr-kpi-lbl">Əmək Müqaviləsi</span><span class="ihr-kpi-ico" style="background:#F5F3FF;color:#7C3AED;"><i class="fas fa-file-contract"></i></span></div>'
      +     '<div class="ihr-kpi-num" id="ihr-con-total">...</div>'
      +     '<div class="ihr-kpi-pills" id="ihr-con-pills"><span class="ihr-pill" style="background:#F1F5F9;color:#64748B;">Yüklənir...</span></div>'
      +   '</a>'
      +   '<a href="#ihr-bday-section" class="ihr-kpi-card full" style="--ihr-accent:#EC4899;">'
      +     '<div style="display:flex;align-items:center;gap:10px;">'
      +       '<span class="ihr-kpi-ico" style="background:#FDF2F8;color:#DB2777;width:36px;height:36px;font-size:15px;"><i class="fas fa-birthday-cake"></i></span>'
      +       '<div>'
      +         '<div class="ihr-kpi-lbl">Yaxınlaşan Ad Günləri</div>'
      +         '<div style="font-size:11px;font-weight:600;color:#64748B;margin-top:2px;" id="ihr-bday-sub">Bu həftə və bu ay ərzində</div>'
      +       '</div>'
      +     '</div>'
      +     '<div style="text-align:right;">'
      +       '<div class="ihr-kpi-num" id="ihr-bday-total" style="color:#DB2777;">' + (domBirthdays.length || '...') + '</div>'
      +       '<span class="ihr-pill" id="ihr-bday-week-pill" style="background:#FDF2F8;color:#BE185D;">Bu ay</span>'
      +     '</div>'
      +   '</a>'
      + '</div>'

      // 3. Dark Midnight Navy Contracts Chart Card
      + '<div class="ihr-chart-card">'
      +   '<div class="ihr-chart-head">'
      +     '<div>'
      +       '<div class="ihr-chart-kicker">HR Analitika • Canlı Məlumat</div>'
      +       '<div class="ihr-chart-title">Müqavilə Növləri & Bitmə Müddətləri</div>'
      +       '<div class="ihr-chart-sub" id="ihr-chart-sub">Müddətli, müddətsiz və bitməyə yaxın müqavilələr</div>'
      +     '</div>'
      +   '</div>'
      +   '<div class="ihr-donut-wrap">'
      +     '<div class="ihr-donut-svg-box" id="ihr-donut-svg">'
      +       '<svg width="82" height="82" viewBox="0 0 82 82">'
      +         '<circle cx="41" cy="41" r="32" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="10"></circle>'
      +       '</svg>'
      +       '<div class="ihr-donut-center"><b id="ihr-donut-total">...</b><span>Cəmi</span></div>'
      +     '</div>'
      +     '<div class="ihr-legend" id="ihr-donut-legend">'
      +       '<div class="ihr-leg-row"><span class="ihr-leg-left"><i class="ihr-dot" style="background:#38BDF8;"></i>Müddətsiz</span><span class="ihr-leg-val">...</span></div>'
      +       '<div class="ihr-leg-row"><span class="ihr-leg-left"><i class="ihr-dot" style="background:#A78BFA;"></i>Müddətli</span><span class="ihr-leg-val">...</span></div>'
      +       '<div class="ihr-leg-row"><span class="ihr-leg-left"><i class="ihr-dot" style="background:#F43F5E;"></i>Xitam / Passiv</span><span class="ihr-leg-val">...</span></div>'
      +     '</div>'
      +   '</div>'
      +   '<div class="ihr-bars" id="ihr-exp-bars">'
      +     '<div class="ihr-bar-row"><div class="ihr-bar-meta"><span>30 gün içində bitənlər</span><b>...</b></div><div class="ihr-bar-track"><div class="ihr-bar-fill" style="width:0%;background:#F43F5E;"></div></div></div>'
      +     '<div class="ihr-bar-row"><div class="ihr-bar-meta"><span>31–90 gün içində bitənlər</span><b>...</b></div><div class="ihr-bar-track"><div class="ihr-bar-fill" style="width:0%;background:#F59E0B;"></div></div></div>'
      +     '<div class="ihr-bar-row"><div class="ihr-bar-meta"><span>90+ gün aktiv qalanlar</span><b>...</b></div><div class="ihr-bar-track"><div class="ihr-bar-fill" style="width:0%;background:#10B981;"></div></div></div>'
      +   '</div>'
      + '</div>'

      // 4. Expiring Soon Contracts Card
      + '<div class="ihr-sec-title"><span>Bitməyə Yaxın Müqavilələr</span><a class="ihr-sec-link" href="' + URLS.contracts + '">Hamısı →</a></div>'
      + '<div class="ihr-list-card" id="ihr-exp-list"><div class="ihr-empty">Yüklənir...</div></div>'

      // 5. Upcoming Birthdays Card
      + '<div class="ihr-sec-title" id="ihr-bday-section"><span>Yaxınlaşan Ad Günləri</span><a class="ihr-sec-link" href="' + URLS.employees + '">İşçilər →</a></div>'
      + '<div class="ihr-list-card" id="ihr-bday-list"><div class="ihr-empty">Yüklənir...</div></div>';

    colWrap.appendChild(hub);
    rowWrap.appendChild(colWrap);
    container.insertBefore(rowWrap, container.firstChild);

    // Date parser supporting YYYY-MM-DD, DD.MM.YYYY, DD/MM/YYYY
    var parseDateFlexible = function(raw) {
      var s = stripHtml(raw);
      if (!s || s === '-' || s === '—') return null;
      var m1 = s.match(/(\\d{4})-(\\d{1,2})-(\\d{1,2})/);
      if (m1) return new Date(parseInt(m1[1], 10), parseInt(m1[2], 10) - 1, parseInt(m1[3], 10));
      var m2 = s.match(/(\\d{1,2})[\\.\\/](\\d{1,2})[\\.\\/](\\d{4})/);
      if (m2) return new Date(parseInt(m2[3], 10), parseInt(m2[2], 10) - 1, parseInt(m2[1], 10));
      return null;
    };

    var MONTHS_AZ = ['Yanvar','Fevral','Mart','Aprel','May','İyun','İyul','Avqust','Sentyabr','Oktyabr','Noyabr','Dekabr'];

    var renderBirthdays = function(list) {
      var bEl = document.getElementById('ihr-bday-list');
      var tEl = document.getElementById('ihr-bday-total');
      var wEl = document.getElementById('ihr-bday-week-pill');
      var sEl = document.getElementById('ihr-bday-sub');
      if (!bEl) return;

      var weekCount = 0;
      for (var i = 0; i < list.length; i++) {
        if (list[i].daysLeft <= 7) weekCount++;
      }
      if (tEl) tEl.textContent = String(list.length);
      if (wEl) wEl.textContent = weekCount > 0 ? ('Bu həftə: ' + weekCount) : 'Bu ay';
      if (sEl) sEl.textContent = weekCount > 0
        ? ('Bu həftə ' + weekCount + ' • 30 gün ərzində ' + list.length + ' əməkdaş')
        : ('Növbəti 30 gün ərzində ' + list.length + ' əməkdaş');

      if (!list.length) {
        bEl.innerHTML = '<div class="ihr-empty">Yaxın 30 gündə ad günü qeyd olunmayıb.</div>';
        return;
      }

      var html = '';
      var maxShow = Math.min(list.length, 6);
      for (var k = 0; k < maxShow; k++) {
        var b = list[k];
        var av = AV_BG[k % AV_BG.length];
        var isToday = b.daysLeft === 0;
        var badgeStyle = isToday
          ? 'background:#FDF2F8;color:#DB2777;border:1px solid #FBCFE8;'
          : (b.daysLeft <= 7 ? 'background:#EFF6FF;color:#1D4ED8;' : 'background:#F1F5F9;color:#475569;');
        var badgeTxt = isToday ? 'Bu gün!' : (b.daysLeft <= 7 ? (b.daysLeft + ' gün • ' + b.dateLabel) : b.dateLabel);
        html += '<a href="' + URLS.employees + '" class="ihr-list-item">'
          + '<div class="ihr-avatar" style="background:' + av + ';">' + esc(getInitials(b.name)) + '</div>'
          + '<div class="ihr-item-info">'
          +   '<div class="ihr-item-name">' + esc(b.name) + '</div>'
          +   '<div class="ihr-item-sub">' + esc(b.sub || 'Əməkdaş') + '</div>'
          + '</div>'
          + '<span class="ihr-badge" style="' + badgeStyle + '">' + esc(badgeTxt) + '</span>'
          + '</a>';
      }
      bEl.innerHTML = html;
    };

    // Fetch REAL Employees DataTable (length=500 to get exact counts + birthdays)
    fetch(URLS.dtEmployees + '?draw=1&start=0&length=500', {
      credentials: 'same-origin',
      headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
    })
      .then(function(r) { return r.json(); })
      .then(function(json) {
        var rows = Array.isArray(json && json.data) ? json.data : [];
        var total = Number(json && (json.recordsTotal || json.recordsFiltered) || rows.length);
        var teachers = 0;
        var adminStaff = 0;
        var activeCnt = 0;
        var passiveCnt = 0;

        var today = new Date();
        today.setHours(0, 0, 0, 0);
        var foundBdays = [];

        for (var i = 0; i < rows.length; i++) {
          var row = rows[i] || {};
          var roleStr = stripHtml(row.role_name || '').toLowerCase();
          var posStr = stripHtml(row.hr_positions || '').toLowerCase();
          var isTeacher = roleStr.indexOf('müəllim') !== -1 || roleStr.indexOf('muellim') !== -1 || posStr.indexOf('müəllim') !== -1 || posStr.indexOf('muellim') !== -1;
          if (isTeacher) teachers++; else adminStaff++;

          var rowAllTxt = (stripHtml(row.is_active || '') + ' ' + stripHtml(row.status || '')).toLowerCase();
          if (rowAllTxt.indexOf('passiv') !== -1 || rowAllTxt.indexOf('deaktiv') !== -1) passiveCnt++; else activeCnt++;

          // Look for birth date field across dynamic fields
          var bRaw = row.birth_date || row.dynamic_field_birth_date || row.dynamic_field_dogum_tarixi || row.dynamic_field_birthdate || '';
          if (!bRaw) {
            var keys = Object.keys(row);
            for (var ki = 0; ki < keys.length; ki++) {
              if (/birth|dogum|doğum/i.test(keys[ki]) && row[keys[ki]]) {
                bRaw = row[keys[ki]];
                break;
              }
            }
          }
          var bd = parseDateFlexible(bRaw);
          if (bd) {
            var nextBd = new Date(today.getFullYear(), bd.getMonth(), bd.getDate());
            if (nextBd < today) nextBd.setFullYear(today.getFullYear() + 1);
            var diffDays = Math.round((nextBd.getTime() - today.getTime()) / 86400000);
            if (diffDays >= 0 && diffDays <= 30) {
              var fn = stripHtml(row.dynamic_field_first_name || row.first_name || row.name || '');
              var ln = stripHtml(row.dynamic_field_last_name || row.last_name || row.surname || '');
              var fullNm = (fn + ' ' + ln).trim() || stripHtml(row.email || 'Əməkdaş');
              foundBdays.push({
                name: fullNm,
                sub: stripHtml(row.hr_positions || row.role_name || 'Əməkdaş'),
                dateLabel: bd.getDate() + ' ' + MONTHS_AZ[bd.getMonth()],
                daysLeft: diffDays
              });
            }
          }
        }

        var empTotalEl = document.getElementById('ihr-emp-total');
        var empPillsEl = document.getElementById('ihr-emp-pills');
        if (empTotalEl) empTotalEl.textContent = String(total);
        if (empPillsEl) {
          empPillsEl.innerHTML = ''
            + '<span class="ihr-pill" style="background:#EFF6FF;color:#1D4ED8;">Müəllim: ' + teachers + '</span>'
            + '<span class="ihr-pill" style="background:#F1F5F9;color:#334155;">İnzibati: ' + adminStaff + '</span>'
            + (passiveCnt > 0 ? '<span class="ihr-pill" style="background:#FEF2F2;color:#DC2626;">Passiv: ' + passiveCnt + '</span>' : '<span class="ihr-pill" style="background:#ECFDF5;color:#059669;">Aktiv: ' + activeCnt + '</span>');
        }

        foundBdays.sort(function(a, b) { return a.daysLeft - b.daysLeft; });
        renderBirthdays(foundBdays.length > 0 ? foundBdays : domBirthdays);
      })
      .catch(function() {
        var empTotalEl = document.getElementById('ihr-emp-total');
        if (empTotalEl) empTotalEl.textContent = '—';
        renderBirthdays(domBirthdays);
      });

    // Fetch REAL Contracts DataTable (length=500) -> KPI + Donut Chart + Expiration Bars + Expiring Soon List
    fetch(URLS.dtContracts + '?draw=1&start=0&length=500', {
      credentials: 'same-origin',
      headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
    })
      .then(function(r) { return r.json(); })
      .then(function(json) {
        var rows = Array.isArray(json && json.data) ? json.data : [];
        var total = Number(json && (json.recordsTotal || json.recordsFiltered) || rows.length);

        var indefiniteCnt = 0;
        var fixedCnt = 0;
        var inactiveCnt = 0;
        var activeCnt = 0;
        var exp30 = 0;
        var exp90 = 0;
        var expMore = 0;
        var expiringList = [];

        var today = new Date();
        today.setHours(0, 0, 0, 0);

        for (var i = 0; i < rows.length; i++) {
          var row = rows[i] || {};
          var statusTxt = (stripHtml(row.status || '') + ' ' + stripHtml(row.is_active || '')).toLowerCase();
          var typeTxt = stripHtml(row.type || '').toLowerCase();
          var endDate = parseDateFlexible(row.end_date || '');

          var isInactive = statusTxt.indexOf('xitam') !== -1 || statusTxt.indexOf('passiv') !== -1 || statusTxt.indexOf('terminated') !== -1 || statusTxt.indexOf('lğv') !== -1 || statusTxt.indexOf('ləğv') !== -1;
          if (isInactive) {
            inactiveCnt++;
            continue;
          }
          activeCnt++;

          var isIndefinite = typeTxt.indexOf('müddətsiz') !== -1 || typeTxt.indexOf('muddetsiz') !== -1 || typeTxt.indexOf('indefinite') !== -1 || !endDate;
          if (isIndefinite) {
            indefiniteCnt++;
          } else {
            fixedCnt++;
            var diffDays = Math.round((endDate.getTime() - today.getTime()) / 86400000);
            if (diffDays <= 30) {
              exp30++;
              var empName = (stripHtml(row['employee.first_name'] || '') + ' ' + stripHtml(row['employee.last_name'] || '')).trim() || stripHtml(row['employee.code'] || 'Əməkdaş');
              var posTitle = stripHtml(row['position.title'] || row['structure.title'] || 'Müddətli müqavilə');
              expiringList.push({
                name: empName,
                sub: posTitle,
                endLabel: stripHtml(row.end_date || ''),
                daysLeft: diffDays
              });
            } else if (diffDays <= 90) {
              exp90++;
            } else {
              expMore++;
            }
          }
        }

        // Update Contracts KPI Card
        var conTotalEl = document.getElementById('ihr-con-total');
        var conPillsEl = document.getElementById('ihr-con-pills');
        if (conTotalEl) conTotalEl.textContent = String(activeCnt);
        if (conPillsEl) {
          conPillsEl.innerHTML = ''
            + '<span class="ihr-pill" style="background:#EFF6FF;color:#1D4ED8;">Cəmi: ' + total + '</span>'
            + (exp30 > 0
              ? '<span class="ihr-pill" style="background:#FEF2F2;color:#DC2626;">≤30 gün: ' + exp30 + '</span>'
              : '<span class="ihr-pill" style="background:#ECFDF5;color:#059669;">Müddətsiz: ' + indefiniteCnt + '</span>');
        }

        // Render SVG Donut Chart (r=32 -> circumference = 201.06)
        var C = 201.06;
        var sumAll = Math.max(1, indefiniteCnt + fixedCnt + inactiveCnt);
        var seg1 = (indefiniteCnt / sumAll) * C;
        var seg2 = (fixedCnt / sumAll) * C;
        var seg3 = (inactiveCnt / sumAll) * C;

        var donutEl = document.getElementById('ihr-donut-svg');
        if (donutEl) {
          donutEl.innerHTML = ''
            + '<svg width="82" height="82" viewBox="0 0 82 82" style="transform:rotate(-90deg);">'
            +   '<circle cx="41" cy="41" r="32" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="10"></circle>'
            +   '<circle cx="41" cy="41" r="32" fill="none" stroke="#38BDF8" stroke-width="10" stroke-dasharray="' + seg1.toFixed(1) + ' ' + C + '" stroke-dashoffset="0"></circle>'
            +   '<circle cx="41" cy="41" r="32" fill="none" stroke="#A78BFA" stroke-width="10" stroke-dasharray="' + seg2.toFixed(1) + ' ' + C + '" stroke-dashoffset="' + (-seg1).toFixed(1) + '"></circle>'
            +   '<circle cx="41" cy="41" r="32" fill="none" stroke="#F43F5E" stroke-width="10" stroke-dasharray="' + seg3.toFixed(1) + ' ' + C + '" stroke-dashoffset="' + (-(seg1 + seg2)).toFixed(1) + '"></circle>'
            + '</svg>'
            + '<div class="ihr-donut-center"><b>' + total + '</b><span>Müqavilə</span></div>';
        }

        var legEl = document.getElementById('ihr-donut-legend');
        if (legEl) {
          legEl.innerHTML = ''
            + '<div class="ihr-leg-row"><span class="ihr-leg-left"><i class="ihr-dot" style="background:#38BDF8;"></i>Müddətsiz</span><span class="ihr-leg-val">' + indefiniteCnt + '</span></div>'
            + '<div class="ihr-leg-row"><span class="ihr-leg-left"><i class="ihr-dot" style="background:#A78BFA;"></i>Müddətli</span><span class="ihr-leg-val">' + fixedCnt + '</span></div>'
            + '<div class="ihr-leg-row"><span class="ihr-leg-left"><i class="ihr-dot" style="background:#F43F5E;"></i>Xitam / Passiv</span><span class="ihr-leg-val">' + inactiveCnt + '</span></div>';
        }

        // Render Expiration Timeline Bars
        var fixedDenom = Math.max(1, fixedCnt);
        var p30 = Math.round((exp30 / fixedDenom) * 100);
        var p90 = Math.round((exp90 / fixedDenom) * 100);
        var pMore = Math.round((expMore / fixedDenom) * 100);
        var barsEl = document.getElementById('ihr-exp-bars');
        if (barsEl) {
          barsEl.innerHTML = ''
            + '<div class="ihr-bar-row"><div class="ihr-bar-meta"><span>30 gün içində bitənlər (Təcili)</span><b style="color:#FDA4AF;">' + exp30 + '</b></div><div class="ihr-bar-track"><div class="ihr-bar-fill" style="width:' + Math.max(exp30 > 0 ? 8 : 0, p30) + '%;background:linear-gradient(90deg,#F43F5E,#FB7185);"></div></div></div>'
            + '<div class="ihr-bar-row"><div class="ihr-bar-meta"><span>31–90 gün içində bitənlər</span><b style="color:#FCD34D;">' + exp90 + '</b></div><div class="ihr-bar-track"><div class="ihr-bar-fill" style="width:' + Math.max(exp90 > 0 ? 8 : 0, p90) + '%;background:linear-gradient(90deg,#F59E0B,#FBBF24);"></div></div></div>'
            + '<div class="ihr-bar-row"><div class="ihr-bar-meta"><span>90+ gün aktiv qalanlar</span><b style="color:#6EE7B7;">' + expMore + '</b></div><div class="ihr-bar-track"><div class="ihr-bar-fill" style="width:' + Math.max(expMore > 0 ? 8 : 0, pMore) + '%;background:linear-gradient(90deg,#10B981,#34D399);"></div></div></div>';
        }

        // Render Expiring Soon List
        expiringList.sort(function(a, b) { return a.daysLeft - b.daysLeft; });
        var expListEl = document.getElementById('ihr-exp-list');
        if (expListEl) {
          if (!expiringList.length) {
            expListEl.innerHTML = '<div class="ihr-empty"><i class="fas fa-check-circle text-success me-1"></i> Növbəti 30 gün içində müddəti bitən müqavilə yoxdur.</div>';
          } else {
            var eHtml = '';
            var maxE = Math.min(expiringList.length, 5);
            for (var ei = 0; ei < maxE; ei++) {
              var it = expiringList[ei];
              var isPast = it.daysLeft < 0;
              var bStyle = isPast
                ? 'background:#FEF2F2;color:#DC2626;border:1px solid #FECACA;'
                : 'background:#FFF7ED;color:#C2410C;border:1px solid #FED7AA;';
              var bLbl = isPast ? 'Müddəti bitib' : (it.daysLeft === 0 ? 'Bu gün bitir' : (it.daysLeft + ' gün qaldı'));
              eHtml += '<a href="' + URLS.contracts + '" class="ihr-list-item">'
                + '<div class="ihr-avatar" style="background:' + AV_BG[(ei + 2) % AV_BG.length] + ';">' + esc(getInitials(it.name)) + '</div>'
                + '<div class="ihr-item-info">'
                +   '<div class="ihr-item-name">' + esc(it.name) + '</div>'
                +   '<div class="ihr-item-sub">' + esc(it.sub) + (it.endLabel ? ' • ' + esc(it.endLabel) : '') + '</div>'
                + '</div>'
                + '<span class="ihr-badge" style="' + bStyle + '">' + esc(bLbl) + '</span>'
                + '</a>';
            }
            expListEl.innerHTML = eHtml;
          }
        }
      })
      .catch(function() {
        var conTotalEl = document.getElementById('ihr-con-total');
        if (conTotalEl) conTotalEl.textContent = '—';
        var expListEl = document.getElementById('ihr-exp-list');
        if (expListEl) expListEl.innerHTML = '<div class="ihr-empty">Müqavilə məlumatları yüklənə bilmədi.</div>';
      });
  } catch (e) {}
})();
`;
