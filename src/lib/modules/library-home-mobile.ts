/**
 * IDRAK SCHOOL MOBILE — LIBRARY DEPARTMENT HEAD HOME HUB
 * Target role: "Kitabxana-informasiya və tədris resursları departamentinin rəhbəri"
 * Page: /panel (dashboard only)
 *
 * Features:
 *  - Executive Library Hero with live KPIs (Kitab Fondu, İcarələr, Rezervasiyalar)
 *  - Permission-aware Quick Shortcuts (Kitablar, İcarələr, Rezervasiyalar, Kateqoriyalar...)
 *  - Tabbed live feed: Son İcarələr | Rezervasiyalar
 *  - Tappable item detail Bottom Sheet with safe bottom-bar clearance
 */

export const LIBRARY_HOME_MOBILE_CSS = `
  .dashboard-page.idrak-library-home-active > .container-fluid > .dash-hero-banner,
  .dashboard-page.idrak-library-home-active > .container-fluid > .row:not(#idrak-library-home-row),
  .dashboard-page.idrak-library-home-active #idrak-staff-mobile-hub {
    display: none !important;
  }

  #idrak-library-home-row {
    display: block !important;
    margin: 0 !important;
    padding: 0 2px 98px 2px !important;
  }

  .ilib-wrap {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }

  /* Executive Forest-Teal Hero */
  .ilib-hero {
    position: relative !important;
    overflow: hidden !important;
    background: linear-gradient(135deg, #0B2520 0%, #114232 52%, #0F766E 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 12px 28px rgba(11, 37, 32, 0.24) !important;
  }

  .ilib-hero::after {
    content: '' !important;
    position: absolute !important;
    top: -60px !important;
    right: -45px !important;
    width: 175px !important;
    height: 175px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(251, 191, 36, 0.24) 0%, rgba(251, 191, 36, 0) 70%) !important;
    pointer-events: none !important;
  }

  .ilib-hero-top {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 13px !important;
  }

  .ilib-role-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.15) !important;
    color: #FEF3C7 !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    margin-bottom: 6px !important;
  }

  .ilib-hero-title {
    font-size: 17.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
    letter-spacing: -0.25px !important;
  }

  .ilib-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(226, 232, 240, 0.84) !important;
    margin-top: 3px !important;
  }

  .ilib-refresh {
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

  .ilib-kpis {
    position: relative !important;
    z-index: 1 !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ilib-kpi {
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 14px !important;
    padding: 9px 8px !important;
    text-align: center !important;
    text-decoration: none !important;
  }

  .ilib-kpi-v {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.1 !important;
  }

  .ilib-kpi-v.gold { color: #FDE68A !important; }
  .ilib-kpi-v.mint { color: #6EE7B7 !important; }

  .ilib-kpi-k {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.82) !important;
    text-transform: uppercase !important;
    margin-top: 3px !important;
  }

  /* Cards */
  .ilib-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04) !important;
    padding: 13px 14px !important;
  }

  .ilib-sec-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .ilib-sec-title {
    font-size: 14px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
  }

  .ilib-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #0F766E !important;
    text-decoration: none !important;
  }

  /* Shortcuts Grid */
  .ilib-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ilib-tile {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 11px 12px !important;
    border-radius: 15px !important;
    background: #F8FAFC !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    text-decoration: none !important;
    transition: transform 0.12s ease !important;
  }

  .ilib-tile:active {
    transform: scale(0.97) !important;
  }

  .ilib-tile-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    flex-shrink: 0 !important;
  }

  .ilib-tile-lbl {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  .ilib-tile-sub {
    font-size: 10px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  /* Segmented Feed Switcher */
  .ilib-pills {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 4px !important;
    background: #F1F5F9 !important;
    border-radius: 12px !important;
    padding: 3px !important;
    margin-bottom: 10px !important;
  }

  .ilib-pill {
    border: none !important;
    border-radius: 9px !important;
    padding: 8px 6px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    background: transparent !important;
    cursor: pointer !important;
  }

  .ilib-pill.is-active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08) !important;
  }

  /* Feed List */
  .ilib-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .ilib-item {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 10px 11px !important;
    border-radius: 15px !important;
    background: #F8FAFC !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    cursor: pointer !important;
  }

  .ilib-book-ico {
    width: 40px !important;
    height: 40px !important;
    border-radius: 13px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    flex-shrink: 0 !important;
  }

  .ilib-item-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ilib-item-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ilib-item-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ilib-badge {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    background: #E2E8F0 !important;
    color: #334155 !important;
  }

  .ilib-badge.ok { background: #ECFDF5 !important; color: #047857 !important; }
  .ilib-badge.warn { background: #FEF3C7 !important; color: #B45309 !important; }
  .ilib-badge.danger { background: #FEF2F2 !important; color: #DC2626 !important; }
  .ilib-badge.info { background: #EFF6FF !important; color: #1D4ED8 !important; }

  /* Bottom Sheet (with safe bottom-bar clearance!) */
  #ilib-sheet-backdrop {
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

  #ilib-sheet {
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

  .ilib-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 12px auto !important;
  }

  .ilib-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin: 12px 0 !important;
  }

  .ilib-sheet-cell {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 13px !important;
    padding: 9px 11px !important;
  }

  .ilib-sheet-k {
    font-size: 9.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
  }

  .ilib-sheet-v {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  .ilib-sheet-btn {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    width: 100% !important;
    height: 44px !important;
    border-radius: 14px !important;
    background: #0F766E !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    text-decoration: none !important;
  }
`;

export const LIBRARY_HOME_MOBILE_JS = `
(function() {
  try {
    if (document.getElementById('idrak-library-home-row')) return;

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

    var isLibraryRole = roleTxt.indexOf('kitabxana') !== -1
      || roleTxt.indexOf('library') !== -1
      || roleTxt.indexOf('tədris resurs') !== -1
      || roleTxt.indexOf('tedris resurs') !== -1;

    if (!isLibraryRole) return;

    dash.classList.add('idrak-library-home-active');

    var origin = window.location.origin;
    var booksUrl = origin + '/panel/academic/library/books';
    var loansUrl = origin + '/panel/academic/library/loans';
    var resUrl = origin + '/panel/academic/library/book-reservations';
    var catsUrl = origin + '/panel/academic/library/categories';

    var esc = function(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };
    var stripHtml = function(h) {
      var d = document.createElement('div');
      d.innerHTML = String(h || '');
      return (d.textContent || '').replace(/\\s+/g, ' ').trim();
    };

    var sideLinks = document.querySelectorAll('#side-menu a[href]');
    var findAllowed = function(inc) {
      for (var i = 0; i < sideLinks.length; i++) {
        var href = sideLinks[i].getAttribute('href') || '';
        if (!href || href === '#' || href.indexOf('javascript:') === 0) continue;
        var full = sideLinks[i].href || href;
        if (full.toLowerCase().indexOf(inc) !== -1) return full;
      }
      return '';
    };

    var tiles = [
      { label: 'Kitab Fondu', sub: 'Kataloq və nüsxələr', url: findAllowed('/library/books') || booksUrl, ico: 'fas fa-book', bg: '#ECFDF5', fg: '#059669' },
      { label: 'Kitab İcarələri', sub: 'Verilən və qaytarılan', url: findAllowed('/library/loans') || loansUrl, ico: 'fas fa-book-reader', bg: '#EFF6FF', fg: '#2563EB' },
      { label: 'Rezervasiyalar', sub: 'Şagird sorğuları', url: findAllowed('/library/book-reservations') || resUrl, ico: 'fas fa-bookmark', bg: '#FEF3C7', fg: '#D97706' },
      { label: 'Kateqoriyalar', sub: 'Bölmə və janrlar', url: findAllowed('/library/categories') || catsUrl, ico: 'fas fa-layer-group', bg: '#F5F3FF', fg: '#7C3AED' }
    ];

    var userNameEl = document.querySelector('#page-header-user-dropdown .d-none.d-xl-inline-block, #page-header-user-dropdown span');
    var userName = userNameEl ? (userNameEl.textContent || '').trim() : '';

    var row = document.createElement('div');
    row.id = 'idrak-library-home-row';
    row.className = 'row';
    row.innerHTML = '<div class="col-12"><div class="ilib-wrap">'
      + '<div class="ilib-hero">'
      +   '<div class="ilib-hero-top">'
      +     '<div>'
      +       '<div class="ilib-role-pill"><i class="fas fa-book-open"></i><span>Kitabxana və Tədris Resursları</span></div>'
      +       '<div class="ilib-hero-title">' + (userName ? ('Xoş gəldiniz, ' + esc(userName.split(' ')[0])) : 'Kitabxana İdarəetməsi') + '</div>'
      +       '<div class="ilib-hero-sub">Fond, icarə və rezervasiya statistikası</div>'
      +     '</div>'
      +     '<button type="button" class="ilib-refresh" id="ilib-refresh-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
      +   '</div>'
      +   '<div class="ilib-kpis">'
      +     '<a class="ilib-kpi" href="' + esc(booksUrl) + '"><div class="ilib-kpi-v mint" id="ilib-kpi-books">—</div><div class="ilib-kpi-k">Kitab Fondu</div></a>'
      +     '<a class="ilib-kpi" href="' + esc(loansUrl) + '"><div class="ilib-kpi-v" id="ilib-kpi-loans">—</div><div class="ilib-kpi-k">İcarələr</div></a>'
      +     '<a class="ilib-kpi" href="' + esc(resUrl) + '"><div class="ilib-kpi-v gold" id="ilib-kpi-res">—</div><div class="ilib-kpi-k">Rezervasiya</div></a>'
      +   '</div>'
      + '</div>'
      + '<div class="ilib-card">'
      +   '<div class="ilib-sec-head"><div class="ilib-sec-title">Kitabxana Bölmələri</div></div>'
      +   '<div class="ilib-grid">'
      +   tiles.map(function(t) {
            return '<a class="ilib-tile" href="' + esc(t.url) + '">'
              + '<span class="ilib-tile-ico" style="background:' + t.bg + ';color:' + t.fg + ';"><i class="' + t.ico + '"></i></span>'
              + '<div><div class="ilib-tile-lbl">' + esc(t.label) + '</div><div class="ilib-tile-sub">' + esc(t.sub) + '</div></div>'
              + '</a>';
          }).join('')
      +   '</div>'
      + '</div>'
      + '<div class="ilib-card">'
      +   '<div class="ilib-sec-head">'
      +     '<div class="ilib-sec-title">Son Fəaliyyətlər</div>'
      +     '<a class="ilib-sec-link" id="ilib-feed-more" href="' + esc(loansUrl) + '">Hamısına bax →</a>'
      +   '</div>'
      +   '<div class="ilib-pills">'
      +     '<button type="button" class="ilib-pill is-active" data-tab="loans">Son İcarələr</button>'
      +     '<button type="button" class="ilib-pill" data-tab="reservations">Rezervasiyalar</button>'
      +   '</div>'
      +   '<div class="ilib-list" id="ilib-feed-list">'
      +     '<div style="text-align:center;padding:20px 10px;color:#64748B;font-size:12.5px;font-weight:700;"><i class="fas fa-spinner fa-spin me-2"></i>Yüklənir...</div>'
      +   '</div>'
      + '</div>'
      + '</div></div>';

    var container = dash.querySelector('.container-fluid') || dash;
    container.insertBefore(row, container.firstChild);

    var state = { tab: 'loans', loans: [], reservations: [] };

    var openLibSheet = function(item) {
      var old = document.getElementById('ilib-sheet-backdrop');
      if (old && old.parentNode) old.parentNode.removeChild(old);

      var bd = document.createElement('div');
      bd.id = 'ilib-sheet-backdrop';
      bd.innerHTML = '<div id="ilib-sheet">'
        + '<div class="ilib-sheet-handle"></div>'
        + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">'
        +   '<div style="flex:1;min-width:0;">'
        +     '<div style="font-size:16px;font-weight:900;color:#0F172A;">' + esc(item.title) + '</div>'
        +     '<div style="font-size:11.5px;font-weight:600;color:#64748B;margin-top:3px;">' + esc(item.person) + '</div>'
        +   '</div>'
        +   '<button type="button" id="ilib-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
        + '</div>'
        + '<div class="ilib-sheet-grid">'
        +   '<div class="ilib-sheet-cell"><div class="ilib-sheet-k">Status</div><div class="ilib-sheet-v">' + esc(item.status) + '</div></div>'
        +   '<div class="ilib-sheet-cell"><div class="ilib-sheet-k">' + esc(item.dateLabel) + '</div><div class="ilib-sheet-v">' + esc(item.dateVal || '-') + '</div></div>'
        +   (item.extraVal ? '<div class="ilib-sheet-cell" style="grid-column:1/3;"><div class="ilib-sheet-k">' + esc(item.extraLabel) + '</div><div class="ilib-sheet-v">' + esc(item.extraVal) + '</div></div>' : '')
        + '</div>'
        + '<a class="ilib-sheet-btn" href="' + esc(item.targetUrl) + '"><i class="fas fa-external-link-alt"></i><span>Bölmədə Aç</span></a>'
        + '</div>';
      document.body.appendChild(bd);

      bd.addEventListener('click', function(ev) {
        if (ev.target === bd || (ev.target && ev.target.id === 'ilib-sheet-close')) {
          if (bd.parentNode) bd.parentNode.removeChild(bd);
        }
      });
    };

    var renderFeed = function() {
      var listEl = document.getElementById('ilib-feed-list');
      var moreEl = document.getElementById('ilib-feed-more');
      if (!listEl) return;

      var items = state.tab === 'loans' ? state.loans : state.reservations;
      if (moreEl) moreEl.setAttribute('href', state.tab === 'loans' ? loansUrl : resUrl);

      if (!items.length) {
        listEl.innerHTML = '<div style="text-align:center;padding:22px 10px;color:#64748B;font-size:12.5px;font-weight:700;">Qeyd tapılmadı</div>';
        return;
      }

      listEl.innerHTML = '';
      for (var i = 0; i < items.length && i < 8; i++) {
        (function(it) {
          var div = document.createElement('div');
          div.className = 'ilib-item';
          div.innerHTML = '<div class="ilib-book-ico" style="background:' + it.icoBg + ';color:' + it.icoFg + ';"><i class="' + it.ico + '"></i></div>'
            + '<div class="ilib-item-body">'
            +   '<div class="ilib-item-title">' + esc(it.title) + '</div>'
            +   '<div class="ilib-item-sub">' + esc(it.person + (it.dateVal ? (' · ' + it.dateVal) : '')) + '</div>'
            + '</div>'
            + '<span class="ilib-badge ' + esc(it.tone) + '">' + esc(it.status) + '</span>';
          div.addEventListener('click', function() { openLibSheet(it); });
          listEl.appendChild(div);
        })(items[i]);
      }
    };

    var fetchDt = function(dtName, len, cb) {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', origin + '/panel/datatable/' + dtName + '?draw=1&start=0&length=' + len, true);
      xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
      xhr.setRequestHeader('Accept', 'application/json');
      xhr.onreadystatechange = function() {
        if (xhr.readyState !== 4) return;
        try {
          cb(JSON.parse(xhr.responseText || '{}'));
        } catch (e) { cb({}); }
      };
      xhr.send();
    };

    var loadAll = function() {
      fetchDt('gopanel.academic.library.libraryBooks', 1, function(res) {
        var el = document.getElementById('ilib-kpi-books');
        if (el) el.textContent = String(res.recordsTotal || res.recordsFiltered || 0);
      });

      fetchDt('gopanel.academic.library.bookLoans', 10, function(res) {
        var el = document.getElementById('ilib-kpi-loans');
        var rows = Array.isArray(res.data) ? res.data : [];
        if (el) el.textContent = String(res.recordsTotal || res.recordsFiltered || rows.length || 0);
        state.loans = rows.map(function(r) {
          var title = stripHtml(r.book || 'Kitab');
          var person = stripHtml(r['giving_to.get_name'] || r.giving_to || 'Oxucu');
          var retDate = stripHtml(r.return_date || '');
          var dueDate = stripHtml(r.due_date || '');
          var loanDate = stripHtml(r.loan_date || '');
          var isReturned = retDate && retDate !== '-' && retDate !== '—';
          return {
            title: title,
            person: person,
            status: isReturned ? 'Qaytarılıb' : 'İcarədə',
            tone: isReturned ? 'ok' : 'info',
            ico: 'fas fa-book-reader',
            icoBg: isReturned ? '#ECFDF5' : '#EFF6FF',
            icoFg: isReturned ? '#059669' : '#2563EB',
            dateLabel: isReturned ? 'Qaytarılma tarixi' : 'Son qaytarma tarixi',
            dateVal: isReturned ? retDate : (dueDate || loanDate),
            extraLabel: 'Qeyd',
            extraVal: stripHtml(r.loan_note || ''),
            targetUrl: loansUrl
          };
        });
        if (state.tab === 'loans') renderFeed();
      });

      fetchDt('gopanel.academic.library.bookReservations', 10, function(res) {
        var el = document.getElementById('ilib-kpi-res');
        var rows = Array.isArray(res.data) ? res.data : [];
        if (el) el.textContent = String(res.recordsTotal || res.recordsFiltered || rows.length || 0);
        state.reservations = rows.map(function(r) {
          var title = stripHtml(r.book || 'Kitab');
          var person = stripHtml(r.student || 'Şagird');
          var stTxt = stripHtml(r.status || 'Gözləyir');
          var stLow = stTxt.toLowerCase();
          var tone = 'warn';
          if (stLow.indexOf('təsdiq') !== -1 || stLow.indexOf('tesdiq') !== -1) tone = 'ok';
          else if (stLow.indexOf('imtina') !== -1 || stLow.indexOf('ləğv') !== -1) tone = 'danger';
          return {
            title: title,
            person: person,
            status: stTxt,
            tone: tone,
            ico: 'fas fa-bookmark',
            icoBg: '#FEF3C7',
            icoFg: '#D97706',
            dateLabel: 'Tarix',
            dateVal: stripHtml(r.created_at || r.reserved_at || ''),
            extraLabel: '',
            extraVal: '',
            targetUrl: resUrl
          };
        });
        if (state.tab === 'reservations') renderFeed();
      });
    };

    var pillBtns = row.querySelectorAll('.ilib-pill');
    for (var pi = 0; pi < pillBtns.length; pi++) {
      pillBtns[pi].addEventListener('click', function() {
        for (var pj = 0; pj < pillBtns.length; pj++) pillBtns[pj].classList.remove('is-active');
        this.classList.add('is-active');
        state.tab = this.getAttribute('data-tab') || 'loans';
        renderFeed();
      });
    }

    var refBtn = document.getElementById('ilib-refresh-btn');
    if (refBtn) refBtn.addEventListener('click', loadAll);

    loadAll();
  } catch (libe) {}
})();
`;
