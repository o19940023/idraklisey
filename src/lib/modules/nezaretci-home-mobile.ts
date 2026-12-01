/**
 * IDRAK SCHOOL MOBILE — NƏZARƏTÇİ (SUPERVISOR / MONITOR) HOME HUB
 * Target role: "Nəzarətçi" (e.g. Gülnarə Səlimova)
 * Page: /panel (dashboard only)
 *
 * Features:
 *  - Executive Slate-Amber Monitor Hero with live KPIs (real web KPIs / DataTables)
 *  - 100% Dynamic Permission-Aware Shortcuts (prioritizes Davamiyyət, Qeydlər, Şagirdlər,
 *    Siniflər, Cədvəl, Tibbi/Ambulator, Müraciətlər + auto-discovers any other #side-menu links)
 *  - Clean "Gündəlik Nəzarət Bölmələri" operational list
 */

export const NEZARETCI_HOME_MOBILE_CSS = `
  .dashboard-page.idrak-nezaretci-home-active > .container-fluid > .dash-hero-banner,
  .dashboard-page.idrak-nezaretci-home-active > .container-fluid > .row:not(#idrak-nezaretci-home-row),
  .dashboard-page.idrak-nezaretci-home-active #idrak-staff-mobile-hub {
    display: none !important;
  }

  #idrak-nezaretci-home-row {
    display: block !important;
    margin: 0 !important;
    padding: 0 2px 98px 2px !important;
  }

  .inez-wrap {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }

  /* Slate-Amber Monitor Hero */
  .inez-hero {
    position: relative !important;
    overflow: hidden !important;
    background: linear-gradient(135deg, #0F172A 0%, #1E293B 54%, #B45309 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.24) !important;
  }

  .inez-hero::after {
    content: '' !important;
    position: absolute !important;
    top: -60px !important;
    right: -45px !important;
    width: 175px !important;
    height: 175px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(251, 191, 36, 0.28) 0%, rgba(251, 191, 36, 0) 70%) !important;
    pointer-events: none !important;
  }

  .inez-hero-top {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 13px !important;
  }

  .inez-role-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.16) !important;
    color: #FEF3C7 !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    margin-bottom: 6px !important;
  }

  .inez-hero-title {
    font-size: 17.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
    letter-spacing: -0.25px !important;
  }

  .inez-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(241, 245, 249, 0.84) !important;
    margin-top: 3px !important;
  }

  .inez-refresh {
    width: 34px !important;
    height: 34px !important;
    border-radius: 11px !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    background: rgba(255, 255, 255, 0.12) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  .inez-kpis {
    position: relative !important;
    z-index: 1 !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .inez-kpi {
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 14px !important;
    padding: 9px 8px !important;
    text-align: center !important;
    text-decoration: none !important;
  }

  .inez-kpi-v {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.1 !important;
  }

  .inez-kpi-v.amber { color: #FDE68A !important; }
  .inez-kpi-v.mint { color: #6EE7B7 !important; }

  .inez-kpi-k {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(241, 245, 249, 0.82) !important;
    text-transform: uppercase !important;
    margin-top: 3px !important;
  }

  /* Section Cards */
  .inez-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04) !important;
    padding: 13px 14px !important;
  }

  .inez-sec-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .inez-sec-title {
    font-size: 14px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
  }

  /* 3-Column Shortcuts Grid */
  .inez-grid {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .inez-tile {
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

  .inez-tile:active {
    transform: scale(0.96) !important;
  }

  .inez-tile-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
  }

  .inez-tile-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  /* Operational List */
  .inez-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .inez-item {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 10px 11px !important;
    border-radius: 15px !important;
    background: #F8FAFC !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    text-decoration: none !important;
  }

  .inez-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    flex-shrink: 0 !important;
  }

  .inez-item-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .inez-item-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .inez-item-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .inez-badge {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    background: #FEF3C7 !important;
    color: #B45309 !important;
  }
`;

export const NEZARETCI_HOME_MOBILE_JS = `
(function() {
  try {
    if (document.getElementById('idrak-nezaretci-home-row')) return;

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

    var isNezaretci = roleTxt.indexOf('nəzarətçi') !== -1
      || roleTxt.indexOf('nezaretci') !== -1
      || roleTxt.indexOf('nəzarətci') !== -1
      || roleTxt.indexOf('nezaretçi') !== -1
      || roleTxt.indexOf('supervisor') !== -1;

    if (!isNezaretci) return;

    dash.classList.add('idrak-nezaretci-home-active');

    var origin = window.location.origin;
    var esc = function(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };
    var stripHtml = function(h) {
      var d = document.createElement('div');
      d.innerHTML = String(h || '');
      return (d.textContent || '').replace(/\\s+/g, ' ').trim();
    };

    // Discover all permitted links from #side-menu
    var sideLinks = document.querySelectorAll('#side-menu a[href]');
    var allMenuLinks = [];
    var seenHref = {};
    for (var s = 0; s < sideLinks.length; s++) {
      var rawH = sideLinks[s].getAttribute('href') || '';
      if (!rawH || rawH === '#' || rawH.indexOf('javascript:') === 0) continue;
      var fullH = sideLinks[s].href || rawH;
      var lowH = fullH.toLowerCase();
      if (lowH === origin + '/panel' || lowH === origin + '/panel/') continue;
      if (seenHref[lowH]) continue;
      seenHref[lowH] = true;
      var txt = stripHtml(sideLinks[s].textContent);
      var icoEl = sideLinks[s].querySelector('i');
      allMenuLinks.push({
        url: fullH,
        low: lowH,
        label: txt || 'Bölmə',
        ico: icoEl ? icoEl.className : 'fas fa-shield-alt'
      });
    }

    var findAllowed = function(inc, exc) {
      for (var i = 0; i < allMenuLinks.length; i++) {
        if (allMenuLinks[i].low.indexOf(inc) !== -1 && (!exc || allMenuLinks[i].low.indexOf(exc) === -1)) {
          return allMenuLinks[i].url;
        }
      }
      return '';
    };

    var attStatsUrl = findAllowed('/statistics/attendance');
    var journalUrl = findAllowed('/operations/attendance');
    var notesUrl = findAllowed('/notes');
    var studentsUrl = findAllowed('/academic/students', '/admissions');
    var classesUrl = findAllowed('/academic/classes');
    var scheduleUrl = findAllowed('/academic/scheduling');
    var medicalUrl = findAllowed('/medical') || findAllowed('/ambulatory');
    var ticketsUrl = findAllowed('/tickets');
    var notifUrl = findAllowed('/notifications');
    var parentsUrl = findAllowed('/academic/parents');

    var catalog = [
      { label: 'Davamiyyət', url: attStatsUrl, ico: 'fas fa-chart-bar', bg: '#FEF3C7', fg: '#B45309' },
      { label: 'E-Jurnal', url: journalUrl, ico: 'fas fa-clipboard-check', bg: '#ECFDF5', fg: '#059669' },
      { label: 'Qeydlər', url: notesUrl, ico: 'fas fa-sticky-note', bg: '#FFF7ED', fg: '#EA580C' },
      { label: 'Şagirdlər', url: studentsUrl, ico: 'fas fa-user-graduate', bg: '#EFF6FF', fg: '#2563EB' },
      { label: 'Siniflər', url: classesUrl, ico: 'fas fa-chalkboard', bg: '#F0F9FF', fg: '#0284C7' },
      { label: 'Dərs Cədvəli', url: scheduleUrl, ico: 'fas fa-calendar-alt', bg: '#ECFEFF', fg: '#0891B2' },
      { label: 'Valideynlər', url: parentsUrl, ico: 'fas fa-users', bg: '#EEF2FF', fg: '#4F46E5' },
      { label: 'Tibbi Bölmə', url: medicalUrl, ico: 'fas fa-notes-medical', bg: '#FFF1F2', fg: '#E11D48' },
      { label: 'Müraciətlər', url: ticketsUrl, ico: 'fas fa-headset', bg: '#F5F3FF', fg: '#7C3AED' },
      { label: 'Bildirişlər', url: notifUrl, ico: 'fas fa-bell', bg: '#F8FAFC', fg: '#334155' }
    ];

    var shortcuts = [];
    var usedUrls = {};
    for (var ci = 0; ci < catalog.length; ci++) {
      if (catalog[ci].url && shortcuts.length < 6) {
        shortcuts.push(catalog[ci]);
        usedUrls[catalog[ci].url.toLowerCase()] = true;
      }
    }
    // Auto-fill from any remaining permitted #side-menu links if fewer than 6
    for (var mi = 0; mi < allMenuLinks.length && shortcuts.length < 6; mi++) {
      if (!usedUrls[allMenuLinks[mi].low]) {
        usedUrls[allMenuLinks[mi].low] = true;
        shortcuts.push({
          label: allMenuLinks[mi].label,
          url: allMenuLinks[mi].url,
          ico: allMenuLinks[mi].ico || 'fas fa-shield-alt',
          bg: '#F1F5F9',
          fg: '#334155'
        });
      }
    }

    // Read real web KPI cards if rendered on dashboard
    var webKpis = [];
    var metricEls = dash.querySelectorAll('.metric-card, .mini-stats-wid');
    for (var ki = 0; ki < metricEls.length && webKpis.length < 3; ki++) {
      var valEl = metricEls[ki].querySelector('h2, h3, h4, .metric-value, .fw-bold');
      var lblEl = metricEls[ki].querySelector('p, .metric-label, .text-muted');
      var v = valEl ? stripHtml(valEl.textContent) : '';
      var k = lblEl ? stripHtml(lblEl.textContent) : '';
      if (v && k) webKpis.push({ k: k, v: v });
    }

    var userNameEl = document.querySelector('#page-header-user-dropdown .d-none.d-xl-inline-block, #page-header-user-dropdown span');
    var userName = userNameEl ? (userNameEl.textContent || '').trim() : '';

    var now = new Date();
    var todayStr = ('0' + now.getDate()).slice(-2) + '.' + ('0' + (now.getMonth() + 1)).slice(-2) + '.' + now.getFullYear();

    var row = document.createElement('div');
    row.id = 'idrak-nezaretci-home-row';
    row.className = 'row';
    row.innerHTML = '<div class="col-12"><div class="inez-wrap">'
      + '<div class="inez-hero">'
      +   '<div class="inez-hero-top">'
      +     '<div>'
      +       '<div class="inez-role-pill"><i class="fas fa-shield-alt"></i><span>Nəzarətçi Paneli</span></div>'
      +       '<div class="inez-hero-title">' + (userName ? ('Xoş gəldiniz, ' + esc(userName.split(' ')[0])) : 'Nəzarət Paneli') + '</div>'
      +       '<div class="inez-hero-sub">Gündəlik nizam-intizam və davamiyyət nəzarəti · ' + esc(todayStr) + '</div>'
      +     '</div>'
      +     '<button type="button" class="inez-refresh" id="inez-refresh-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
      +   '</div>'
      +   '<div class="inez-kpis">'
      +     '<a class="inez-kpi" href="' + esc(studentsUrl || '#') + '"><div class="inez-kpi-v amber" id="inez-kpi-1">' + esc(webKpis[0] ? webKpis[0].v : '—') + '</div><div class="inez-kpi-k">' + esc(webKpis[0] ? webKpis[0].k : 'Şagirdlər') + '</div></a>'
      +     '<a class="inez-kpi" href="' + esc(classesUrl || '#') + '"><div class="inez-kpi-v mint" id="inez-kpi-2">' + esc(webKpis[1] ? webKpis[1].v : '—') + '</div><div class="inez-kpi-k">' + esc(webKpis[1] ? webKpis[1].k : 'Siniflər') + '</div></a>'
      +     '<a class="inez-kpi" href="' + esc(attStatsUrl || notesUrl || ticketsUrl || '#') + '"><div class="inez-kpi-v" id="inez-kpi-3">' + esc(webKpis[2] ? webKpis[2].v : String(allMenuLinks.length)) + '</div><div class="inez-kpi-k">' + esc(webKpis[2] ? webKpis[2].k : 'Aktiv Bölmə') + '</div></a>'
      +   '</div>'
      + '</div>'
      + (shortcuts.length
        ? ('<div class="inez-card">'
          + '<div class="inez-sec-head"><div class="inez-sec-title">Sürətli Keçidlər</div></div>'
          + '<div class="inez-grid">'
          + shortcuts.map(function(s) {
              return '<a class="inez-tile" href="' + esc(s.url) + '">'
                + '<span class="inez-tile-ico" style="background:' + s.bg + ';color:' + s.fg + ';"><i class="' + s.ico + '"></i></span>'
                + '<span class="inez-tile-lbl">' + esc(s.label) + '</span>'
                + '</a>';
            }).join('')
          + '</div>'
          + '</div>')
        : '')
      + '<div class="inez-card">'
      +   '<div class="inez-sec-head"><div class="inez-sec-title">Gündəlik Nəzarət Bölmələri</div></div>'
      +   '<div class="inez-list" id="inez-op-list"></div>'
      + '</div>'
      + '</div></div>';

    var container = dash.querySelector('.container-fluid') || dash;
    container.insertBefore(row, container.firstChild);

    var opList = document.getElementById('inez-op-list');
    if (opList) {
      var opItems = allMenuLinks.slice(0, 10);
      if (!opItems.length) {
        opList.innerHTML = '<div style="text-align:center;padding:16px;color:#64748B;font-size:12.5px;font-weight:700;">Sol menyudan bölmə seçin</div>';
      } else {
        opList.innerHTML = opItems.map(function(it) {
          return '<a class="inez-item" href="' + esc(it.url) + '">'
            + '<span class="inez-ico" style="background:#FEF3C7;color:#B45309;"><i class="' + esc(it.ico) + '"></i></span>'
            + '<div class="inez-item-body"><div class="inez-item-title">' + esc(it.label) + '</div><div class="inez-item-sub">Sürətli keçid</div></div>'
            + '<span class="inez-badge">Aç →</span>'
            + '</a>';
        }).join('');
      }
    }

    var fetchCount = function(dtName, targetId) {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', origin + '/panel/datatable/' + dtName + '?draw=1&start=0&length=1', true);
      xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
      xhr.setRequestHeader('Accept', 'application/json');
      xhr.onreadystatechange = function() {
        if (xhr.readyState !== 4 || xhr.status < 200 || xhr.status >= 300) return;
        try {
          var res = JSON.parse(xhr.responseText || '{}');
          var cnt = res.recordsTotal != null ? res.recordsTotal : res.recordsFiltered;
          var el = document.getElementById(targetId);
          if (el && cnt != null) el.textContent = String(cnt);
        } catch (e) {}
      };
      xhr.send();
    };

    var loadCounts = function() {
      if (!webKpis[0]) fetchCount('gopanel.academic.students.students', 'inez-kpi-1');
      if (!webKpis[1]) fetchCount('gopanel.academic.classSettings.classes', 'inez-kpi-2');
    };

    var refBtn = document.getElementById('inez-refresh-btn');
    if (refBtn) refBtn.addEventListener('click', loadCounts);
    loadCounts();
  } catch (neze) {}
})();
`;
