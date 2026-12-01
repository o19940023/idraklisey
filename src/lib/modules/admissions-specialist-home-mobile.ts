/**
 * IDRAK SCHOOL MOBILE — ADMISSIONS SPECIALIST HOME HUB
 * Target role: "Şagird qəbulu və Valideynlərlə iş Departamentinin mütəxəssisi"
 *              (including dual-role "Müəllim, Şagird qəbulu və Valideynlərlə iş Departamentinin mütəxəssisi")
 * Page: /panel (dashboard only)
 *
 * Features:
 *  - Clean operational Hero with live Admissions pipeline KPIs (same-origin DataTable JSON)
 *  - Permission-aware Quick Shortcuts (Qəbul, Şagirdlər, Valideynlər, Müqavilələr, plus E-Jurnal / Dərs Cədvəli if Müəllim)
 *  - Live "Gündəlik Qəbul Növbəsi" list with instant Hamısı / Gözləyən / Aktiv filter pills
 *  - Tappable applicant cards -> Native Bottom Sheet with safe bottom-bar clearance
 */

export const ADMISSIONS_SPECIALIST_HOME_MOBILE_CSS = `
  .dashboard-page.idrak-adm-spec-home-active > .container-fluid > .dash-hero-banner,
  .dashboard-page.idrak-adm-spec-home-active > .container-fluid > .row:not(#idrak-adm-spec-home-row),
  .dashboard-page.idrak-adm-spec-home-active #idrak-staff-mobile-hub {
    display: none !important;
  }

  #idrak-adm-spec-home-row {
    display: block !important;
    margin: 0 !important;
    padding: 0 2px 98px 2px !important;
  }

  .ias-wrap {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }

  /* Hero */
  .ias-hero {
    position: relative !important;
    overflow: hidden !important;
    background: linear-gradient(135deg, #0B1E3D 0%, #0F3460 55%, #0D9488 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 12px 28px rgba(11, 30, 61, 0.22) !important;
  }

  .ias-hero::after {
    content: '' !important;
    position: absolute !important;
    top: -60px !important;
    right: -45px !important;
    width: 170px !important;
    height: 170px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(45, 212, 191, 0.28) 0%, rgba(45, 212, 191, 0) 70%) !important;
    pointer-events: none !important;
  }

  .ias-hero-top {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 13px !important;
  }

  .ias-role-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.16) !important;
    color: #CCFBF1 !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    letter-spacing: 0.2px !important;
    margin-bottom: 6px !important;
  }

  .ias-hero-title {
    font-size: 17.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
    letter-spacing: -0.25px !important;
  }

  .ias-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(226, 232, 240, 0.84) !important;
    margin-top: 3px !important;
  }

  .ias-refresh {
    width: 34px !important;
    height: 34px !important;
    border-radius: 11px !important;
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
    background: rgba(255, 255, 255, 0.12) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  .ias-kpis {
    position: relative !important;
    z-index: 1 !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ias-kpi {
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 14px !important;
    padding: 9px 8px !important;
    text-align: center !important;
    text-decoration: none !important;
  }

  .ias-kpi-v {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.1 !important;
  }

  .ias-kpi-v.warn { color: #FDE68A !important; }
  .ias-kpi-v.ok { color: #6EE7B7 !important; }

  .ias-kpi-k {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.8) !important;
    text-transform: uppercase !important;
    margin-top: 3px !important;
  }

  /* Section card */
  .ias-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04) !important;
    padding: 13px 14px !important;
  }

  .ias-sec-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .ias-sec-title {
    font-size: 14px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    letter-spacing: -0.2px !important;
  }

  .ias-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #0D9488 !important;
    text-decoration: none !important;
  }

  /* Quick Shortcuts Grid */
  .ias-grid {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ias-tile {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    padding: 12px 6px !important;
    border-radius: 16px !important;
    background: #F8FAFC !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    text-decoration: none !important;
    text-align: center !important;
    transition: transform 0.12s ease !important;
  }

  .ias-tile:active {
    transform: scale(0.96) !important;
  }

  .ias-tile-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
  }

  .ias-tile-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  /* Filter Pills inside Queue */
  .ias-pills {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 4px !important;
    background: #F1F5F9 !important;
    border-radius: 12px !important;
    padding: 3px !important;
    margin-bottom: 10px !important;
  }

  .ias-pill {
    border: none !important;
    border-radius: 9px !important;
    padding: 7px 4px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    background: transparent !important;
    cursor: pointer !important;
  }

  .ias-pill.is-active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08) !important;
  }

  /* Queue List */
  .ias-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .ias-item {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 10px 11px !important;
    border-radius: 15px !important;
    background: #F8FAFC !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    cursor: pointer !important;
  }

  .ias-item:active {
    transform: scale(0.985) !important;
  }

  .ias-avatar {
    width: 40px !important;
    height: 40px !important;
    border-radius: 13px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 900 !important;
    flex-shrink: 0 !important;
  }

  .ias-item-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ias-item-name {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ias-item-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ias-badge {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    background: #E2E8F0 !important;
    color: #334155 !important;
  }

  .ias-badge.warn { background: #FEF3C7 !important; color: #B45309 !important; }
  .ias-badge.ok { background: #ECFDF5 !important; color: #047857 !important; }
  .ias-badge.info { background: #EFF6FF !important; color: #1D4ED8 !important; }

  /* Bottom Sheet (with safe bottom-bar clearance!) */
  #ias-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(2, 6, 23, 0.65) !important;
    backdrop-filter: blur(6px) !important;
    -webkit-backdrop-filter: blur(6px) !important;
    z-index: 99997 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #ias-sheet {
    width: 100% !important;
    max-height: 88vh !important;
    background: #F8FAFC !important;
    border-top-left-radius: 26px !important;
    border-top-right-radius: 26px !important;
    padding: 12px 16px calc(104px + env(safe-area-inset-bottom, 0px)) 16px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    box-shadow: 0 -14px 44px rgba(15, 23, 42, 0.32) !important;
  }

  .ias-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 12px auto !important;
  }

  .ias-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin: 12px 0 !important;
  }

  .ias-sheet-cell {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 13px !important;
    padding: 9px 11px !important;
  }

  .ias-sheet-k {
    font-size: 9.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
  }

  .ias-sheet-v {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
  }

  .ias-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ias-sheet-act {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 7px !important;
    height: 44px !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    text-decoration: none !important;
  }

  .ias-sheet-act.primary {
    background: #0D9488 !important;
    border-color: #0D9488 !important;
    color: #FFFFFF !important;
  }
`;

export const ADMISSIONS_SPECIALIST_HOME_MOBILE_JS = `
(function() {
  try {
    if (document.getElementById('idrak-adm-spec-home-row')) return;

    var dash = document.querySelector('.dashboard-page') || document.querySelector('.page-content');
    if (!dash) return;

    var path = (window.location.pathname || '').replace(/\\/+$/, '');
    if (path !== '/panel' && path !== '/panel/dashboard' && path !== '') return;

    var roleEl = document.querySelector('#page-header-user-dropdown small, .vertical-menu small');
    var roleTxt = String(
      window.__IDRAK_USER_ROLE ||
      (window.IDRAK_USER && window.IDRAK_USER.role) ||
      (roleEl ? roleEl.textContent : '') ||
      ''
    ).toLowerCase();

    var isAdmissionsDept = roleTxt.indexOf('qəbul') !== -1
      || roleTxt.indexOf('qebul') !== -1
      || roleTxt.indexOf('valideynlərlə') !== -1
      || roleTxt.indexOf('valideynlerle') !== -1
      || roleTxt.indexOf('admission') !== -1;

    var isSpecialist = roleTxt.indexOf('mütəxəssis') !== -1
      || roleTxt.indexOf('mutexessis') !== -1
      || roleTxt.indexOf('mütexessis') !== -1
      || roleTxt.indexOf('specialist') !== -1;

    if (!isAdmissionsDept || !isSpecialist) return;

    dash.classList.add('idrak-adm-spec-home-active');

    var origin = window.location.origin;
    var admissionsUrl = origin + '/panel/academic/students/admissions';
    var dtBase = origin + '/panel/datatable/gopanel.academic.students.admissions';

    var esc = function(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };
    var stripHtml = function(h) {
      var d = document.createElement('div');
      d.innerHTML = String(h || '');
      return (d.textContent || '').replace(/\\s+/g, ' ').trim();
    };
    var getInitials = function(name) {
      var parts = String(name || '').trim().split(/\\s+/).filter(Boolean);
      if (parts.length >= 2) return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
      return (parts[0] ? parts[0].slice(0, 2) : 'M').toUpperCase();
    };

    var GRADS = [
      'linear-gradient(135deg,#0D9488,#2DD4BF)',
      'linear-gradient(135deg,#2563EB,#60A5FA)',
      'linear-gradient(135deg,#7C3AED,#A78BFA)',
      'linear-gradient(135deg,#D97706,#FBBF24)',
      'linear-gradient(135deg,#0891B2,#22D3EE)'
    ];
    var gradFor = function(name) {
      var sum = 0;
      for (var i = 0; i < name.length; i++) sum += name.charCodeAt(i);
      return GRADS[sum % GRADS.length];
    };

    // Permission-aware shortcuts discovered from real #side-menu
    var sideLinks = document.querySelectorAll('#side-menu a[href]');
    var findAllowed = function(inc, exc) {
      for (var i = 0; i < sideLinks.length; i++) {
        var href = sideLinks[i].getAttribute('href') || '';
        if (!href || href === '#' || href.indexOf('javascript:') === 0) continue;
        var full = sideLinks[i].href || href;
        var low = full.toLowerCase();
        if (low.indexOf(inc) !== -1 && (!exc || low.indexOf(exc) === -1)) return full;
      }
      return '';
    };

    var isDualTeacher = roleTxt.indexOf('müəllim') !== -1 || roleTxt.indexOf('muellim') !== -1;

    var shortcutCatalog = [
      { label: 'Şagird Qəbulu', url: findAllowed('/academic/students/admissions') || admissionsUrl, ico: 'fas fa-user-plus', bg: '#CCFBF1', fg: '#0F766E' },
      { label: 'Şagirdlər', url: findAllowed('/academic/students', '/admissions'), ico: 'fas fa-user-graduate', bg: '#EFF6FF', fg: '#2563EB' },
      { label: 'Valideynlər', url: findAllowed('/academic/parents'), ico: 'fas fa-users', bg: '#EEF2FF', fg: '#4F46E5' },
      { label: 'Müqavilələr', url: findAllowed('/finance/student-invoices'), ico: 'fas fa-file-contract', bg: '#FEF3C7', fg: '#D97706' },
      { label: 'E-Jurnal', url: findAllowed('/operations/attendance'), ico: 'fas fa-clipboard-check', bg: '#ECFDF5', fg: '#059669' },
      { label: 'Dərs Cədvəli', url: findAllowed('/academic/scheduling'), ico: 'fas fa-calendar-alt', bg: '#ECFEFF', fg: '#0891B2' },
      { label: 'Siniflər', url: findAllowed('/academic/classes'), ico: 'fas fa-chalkboard', bg: '#F0F9FF', fg: '#0284C7' },
      { label: 'Müraciətlər', url: findAllowed('/tickets'), ico: 'fas fa-headset', bg: '#FFF1F2', fg: '#E11D48' },
      { label: 'Bildirişlər', url: findAllowed('/notifications'), ico: 'fas fa-bell', bg: '#F5F3FF', fg: '#7C3AED' }
    ];

    var shortcuts = [];
    for (var sc = 0; sc < shortcutCatalog.length; sc++) {
      if (shortcutCatalog[sc].url && shortcuts.length < 6) {
        shortcuts.push(shortcutCatalog[sc]);
      }
    }

    var userNameEl = document.querySelector('#page-header-user-dropdown .d-none.d-xl-inline-block, #page-header-user-dropdown span');
    var userName = userNameEl ? (userNameEl.textContent || '').trim() : '';

    var row = document.createElement('div');
    row.id = 'idrak-adm-spec-home-row';
    row.className = 'row';
    row.innerHTML = '<div class="col-12"><div class="ias-wrap">'
      + '<div class="ias-hero">'
      +   '<div class="ias-hero-top">'
      +     '<div>'
      +       '<div class="ias-role-pill"><i class="fas fa-user-check"></i><span>' + (isDualTeacher ? 'Müəllim · Qəbul Mütəxəssisi' : 'Qəbul & Valideynlərlə İş Mütəxəssisi') + '</span></div>'
      +       '<div class="ias-hero-title">' + (userName ? ('Xoş gəldiniz, ' + esc(userName.split(' ')[0])) : 'Gündəlik İş Paneli') + '</div>'
      +       '<div class="ias-hero-sub">Qəbul müraciətləri və valideyn əməliyyatları</div>'
      +     '</div>'
      +     '<button type="button" class="ias-refresh" id="ias-refresh-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
      +   '</div>'
      +   '<div class="ias-kpis">'
      +     '<a class="ias-kpi" href="' + esc(admissionsUrl) + '"><div class="ias-kpi-v warn" id="ias-kpi-pending">—</div><div class="ias-kpi-k">Gözləyən</div></a>'
      +     '<a class="ias-kpi" href="' + esc(admissionsUrl) + '"><div class="ias-kpi-v ok" id="ias-kpi-active">—</div><div class="ias-kpi-k">Təsdiqlənmiş</div></a>'
      +     '<a class="ias-kpi" href="' + esc(admissionsUrl) + '"><div class="ias-kpi-v" id="ias-kpi-total">—</div><div class="ias-kpi-k">Cəmi Müraciət</div></a>'
      +   '</div>'
      + '</div>'
      + (shortcuts.length
        ? ('<div class="ias-card">'
          + '<div class="ias-sec-head"><div class="ias-sec-title">Sürətli Keçidlər</div></div>'
          + '<div class="ias-grid">'
          + shortcuts.map(function(s) {
              return '<a class="ias-tile" href="' + esc(s.url) + '">'
                + '<span class="ias-tile-ico" style="background:' + s.bg + ';color:' + s.fg + ';"><i class="' + s.ico + '"></i></span>'
                + '<span class="ias-tile-lbl">' + esc(s.label) + '</span>'
                + '</a>';
            }).join('')
          + '</div>'
          + '</div>')
        : '')
      + '<div class="ias-card">'
      +   '<div class="ias-sec-head">'
      +     '<div class="ias-sec-title">Son Qəbul Müraciətləri</div>'
      +     '<a class="ias-sec-link" href="' + esc(admissionsUrl) + '">Hamısına bax →</a>'
      +   '</div>'
      +   '<div class="ias-pills">'
      +     '<button type="button" class="ias-pill is-active" data-f="all">Hamısı</button>'
      +     '<button type="button" class="ias-pill" data-f="pending">Gözləyən</button>'
      +     '<button type="button" class="ias-pill" data-f="approved">Təsdiqlənib</button>'
      +   '</div>'
      +   '<div class="ias-list" id="ias-recent-list">'
      +     '<div style="text-align:center;padding:20px 10px;color:#64748B;font-size:12.5px;font-weight:700;"><i class="fas fa-spinner fa-spin me-2"></i>Müraciətlər yüklənir...</div>'
      +   '</div>'
      + '</div>'
      + '</div></div>';

    var container = dash.querySelector('.container-fluid') || dash;
    container.insertBefore(row, container.firstChild);

    var cachedItems = [];
    var activeFilter = 'all';

    var openApplicantSheet = function(item) {
      var old = document.getElementById('ias-sheet-backdrop');
      if (old && old.parentNode) old.parentNode.removeChild(old);

      var bd = document.createElement('div');
      bd.id = 'ias-sheet-backdrop';
      bd.innerHTML = '<div id="ias-sheet">'
        + '<div class="ias-sheet-handle"></div>'
        + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">'
        +   '<div style="flex:1;min-width:0;">'
        +     '<div style="font-size:16.5px;font-weight:900;color:#0F172A;">' + esc(item.name) + '</div>'
        +     '<div style="font-size:11.5px;font-weight:600;color:#64748B;margin-top:3px;">' + esc(item.meta || 'Qəbul müraciəti') + '</div>'
        +   '</div>'
        +   '<button type="button" id="ias-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
        + '</div>'
        + '<div class="ias-sheet-grid">'
        +   '<div class="ias-sheet-cell"><div class="ias-sheet-k">Status</div><div class="ias-sheet-v">' + esc(item.statusText || '-') + '</div></div>'
        +   '<div class="ias-sheet-cell"><div class="ias-sheet-k">Sinif / Bölmə</div><div class="ias-sheet-v">' + esc(item.grade || '-') + '</div></div>'
        +   '<div class="ias-sheet-cell"><div class="ias-sheet-k">Valideyn / Telefon</div><div class="ias-sheet-v">' + esc(item.phone || '-') + '</div></div>'
        +   '<div class="ias-sheet-cell"><div class="ias-sheet-k">Tarix</div><div class="ias-sheet-v">' + esc(item.date || '-') + '</div></div>'
        + '</div>'
        + '<div class="ias-sheet-actions">'
        +   '<a class="ias-sheet-act primary" href="' + esc(item.profileUrl || admissionsUrl) + '"><i class="fas fa-external-link-alt"></i><span>Qəbulda Aç</span></a>'
        +   (item.tel ? '<a class="ias-sheet-act" href="tel:' + esc(item.tel) + '"><i class="fas fa-phone"></i><span>Zəng et</span></a>' : '<a class="ias-sheet-act" href="' + esc(admissionsUrl) + '"><i class="fas fa-list"></i><span>Bütün Siyahı</span></a>')
        + '</div>'
        + '</div>';
      document.body.appendChild(bd);

      bd.addEventListener('click', function(ev) {
        if (ev.target === bd || (ev.target && ev.target.id === 'ias-sheet-close')) {
          if (bd.parentNode) bd.parentNode.removeChild(bd);
        }
      });
    };

    var renderQueue = function() {
      var listEl = document.getElementById('ias-recent-list');
      if (!listEl) return;

      var filtered = cachedItems.filter(function(it) {
        if (activeFilter === 'all') return true;
        return it.bucket === activeFilter;
      });

      if (!filtered.length) {
        listEl.innerHTML = '<div style="text-align:center;padding:22px 10px;color:#64748B;font-size:12.5px;font-weight:700;">Bu filtr üzrə müraciət yoxdur</div>';
        return;
      }

      listEl.innerHTML = '';
      for (var i = 0; i < filtered.length && i < 10; i++) {
        (function(it) {
          var div = document.createElement('div');
          div.className = 'ias-item';
          div.innerHTML = '<div class="ias-avatar" style="background:' + gradFor(it.name) + ';">' + esc(getInitials(it.name)) + '</div>'
            + '<div class="ias-item-body">'
            +   '<div class="ias-item-name">' + esc(it.name) + '</div>'
            +   '<div class="ias-item-sub">' + esc(it.meta || it.date || 'Yeni müraciət') + '</div>'
            + '</div>'
            + '<span class="ias-badge ' + esc(it.tone) + '">' + esc(it.statusText || 'Gözləyir') + '</span>';
          div.addEventListener('click', function() { openApplicantSheet(it); });
          listEl.appendChild(div);
        })(filtered[i]);
      }
    };

    var loadAdmissions = function() {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', dtBase + '?draw=1&start=0&length=15', true);
      xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
      xhr.setRequestHeader('Accept', 'application/json');
      xhr.onreadystatechange = function() {
        if (xhr.readyState !== 4) return;
        try {
          var res = JSON.parse(xhr.responseText || '{}');
          var rows = Array.isArray(res.data) ? res.data : [];
          var total = Number(res.recordsTotal || res.recordsFiltered || rows.length || 0);
          var pendCount = 0;
          var apprCount = 0;

          cachedItems = rows.map(function(r) {
            var name = stripHtml(r.full_name || r.student_name || ((r.name || '') + ' ' + (r.surname || '')) || 'Namizəd');
            var statusText = stripHtml(r.status || r.admission_status || r.stage || 'Gözləyir');
            var stLow = statusText.toLowerCase();
            var bucket = 'pending';
            var tone = 'warn';
            if (stLow.indexOf('təsdiq') !== -1 || stLow.indexOf('tesdiq') !== -1 || stLow.indexOf('qəbul') !== -1 || stLow.indexOf('qebul') !== -1 || stLow.indexOf('aktiv') !== -1) {
              bucket = 'approved';
              tone = 'ok';
              apprCount++;
            } else {
              pendCount++;
            }
            var grade = stripHtml(r.grade_level || r.class_name || r.class || '');
            var phone = stripHtml(r.phone || r.parent_phone || r.contact || '');
            var telMatch = phone.match(/\\+?\\d[\\d\\s-]{6,}/);
            var date = stripHtml(r.created_at || r.date || '');
            var profileUrl = admissionsUrl;
            var rawAct = String(r.actions || r.name || '');
            var hrefM = rawAct.match(/href=["']([^"']+)["']/i);
            if (hrefM && hrefM[1] && hrefM[1].indexOf('javascript:') !== 0) profileUrl = hrefM[1];

            return {
              name: name || 'Namizəd',
              statusText: statusText,
              bucket: bucket,
              tone: tone,
              grade: grade,
              phone: phone,
              tel: telMatch ? telMatch[0].replace(/\\s+/g, '') : '',
              date: date,
              meta: [grade, date].filter(Boolean).join(' · '),
              profileUrl: profileUrl
            };
          });

          var pEl = document.getElementById('ias-kpi-pending');
          var aEl = document.getElementById('ias-kpi-active');
          var tEl = document.getElementById('ias-kpi-total');
          if (pEl) pEl.textContent = String(pendCount);
          if (aEl) aEl.textContent = String(apprCount);
          if (tEl) tEl.textContent = String(total);

          renderQueue();
        } catch (e) {
          var listEl = document.getElementById('ias-recent-list');
          if (listEl) listEl.innerHTML = '<div style="text-align:center;padding:18px;color:#64748B;font-size:12.5px;font-weight:700;">Məlumat yüklənmədi</div>';
        }
      };
      xhr.send();
    };

    var pillEls = row.querySelectorAll('.ias-pill');
    for (var pi = 0; pi < pillEls.length; pi++) {
      pillEls[pi].addEventListener('click', function() {
        for (var pj = 0; pj < pillEls.length; pj++) pillEls[pj].classList.remove('is-active');
        this.classList.add('is-active');
        activeFilter = this.getAttribute('data-f') || 'all';
        renderQueue();
      });
    }

    var refBtn = document.getElementById('ias-refresh-btn');
    if (refBtn) refBtn.addEventListener('click', loadAdmissions);

    loadAdmissions();
  } catch (iase) {}
})();
`;
