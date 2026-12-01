/**
 * IDRAK SCHOOL MOBILE — METODBİRLƏŞMƏ RƏHBƏRİ HOME HUB
 * Target role: "Metodbirləşmə Rəhbəri" (Methodological / Subject Department Head)
 * Page: /panel (dashboard only)
 *
 * Features:
 *  - Indigo-Violet Academic Executive Hero with live KPIs (real web KPIs / DataTables)
 *  - Permission-aware Quick Shortcuts (only real links present in #side-menu)
 *  - Today's Lessons strip (extracted from real web dashboard if user also teaches)
 *  - Live Recent Exams & Academic Control feed with safe bottom-bar sheet clearance
 */

export const METOD_HOME_MOBILE_CSS = `
  .dashboard-page.idrak-metod-home-active > .container-fluid > .dash-hero-banner,
  .dashboard-page.idrak-metod-home-active > .container-fluid > .row:not(#idrak-metod-home-row),
  .dashboard-page.idrak-metod-home-active #idrak-staff-mobile-hub {
    display: none !important;
  }

  #idrak-metod-home-row {
    display: block !important;
    margin: 0 !important;
    padding: 0 2px 98px 2px !important;
  }

  .imet-wrap {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }

  /* Indigo-Violet Executive Academic Hero */
  .imet-hero {
    position: relative !important;
    overflow: hidden !important;
    background: linear-gradient(135deg, #1E1B4B 0%, #312E81 52%, #4F46E5 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 12px 28px rgba(30, 27, 75, 0.26) !important;
  }

  .imet-hero::after {
    content: '' !important;
    position: absolute !important;
    top: -60px !important;
    right: -45px !important;
    width: 175px !important;
    height: 175px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(167, 139, 250, 0.3) 0%, rgba(167, 139, 250, 0) 70%) !important;
    pointer-events: none !important;
  }

  .imet-hero-top {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 13px !important;
  }

  .imet-role-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.16) !important;
    color: #E0E7FF !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    margin-bottom: 6px !important;
  }

  .imet-hero-title {
    font-size: 17.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
    letter-spacing: -0.25px !important;
  }

  .imet-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(224, 231, 255, 0.84) !important;
    margin-top: 3px !important;
  }

  .imet-refresh {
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

  .imet-kpis {
    position: relative !important;
    z-index: 1 !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .imet-kpi {
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 14px !important;
    padding: 9px 8px !important;
    text-align: center !important;
    text-decoration: none !important;
  }

  .imet-kpi-v {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.1 !important;
  }

  .imet-kpi-v.lav { color: #DDD6FE !important; }
  .imet-kpi-v.sky { color: #7DD3FC !important; }

  .imet-kpi-k {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(224, 231, 255, 0.82) !important;
    text-transform: uppercase !important;
    margin-top: 3px !important;
  }

  /* Section Cards */
  .imet-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04) !important;
    padding: 13px 14px !important;
  }

  .imet-sec-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .imet-sec-title {
    font-size: 14px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
  }

  .imet-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #4F46E5 !important;
    text-decoration: none !important;
  }

  /* 3-Column Shortcuts Grid */
  .imet-grid {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .imet-tile {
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

  .imet-tile:active {
    transform: scale(0.96) !important;
  }

  .imet-tile-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
  }

  .imet-tile-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  /* Academic Modules / Live List */
  .imet-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .imet-item {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 10px 11px !important;
    border-radius: 15px !important;
    background: #F8FAFC !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .imet-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    flex-shrink: 0 !important;
  }

  .imet-item-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .imet-item-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .imet-item-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .imet-badge {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    background: #EEF2FF !important;
    color: #4338CA !important;
  }
`;

export const METOD_HOME_MOBILE_JS = `
(function() {
  try {
    if (document.getElementById('idrak-metod-home-row')) return;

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

    var isMetodRole = roleTxt.indexOf('metodbirləşmə') !== -1
      || roleTxt.indexOf('metodbirlesme') !== -1
      || roleTxt.indexOf('metod birləşmə') !== -1
      || roleTxt.indexOf('metod birlesme') !== -1
      || roleTxt.indexOf('metodist') !== -1;

    if (!isMetodRole) return;

    dash.classList.add('idrak-metod-home-active');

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

    var teachersUrl = findAllowed('/academic/teachers/teachers', '/workload');
    var workloadUrl = findAllowed('/workload-report-v2') || findAllowed('/workload-report');
    var classesUrl = findAllowed('/academic/classes');
    var journalUrl = findAllowed('/operations/attendance');
    var scheduleUrl = findAllowed('/academic/scheduling');
    var examsUrl = findAllowed('/exams');
    var curriculumUrl = findAllowed('/curriculum');
    var qualityUrl = findAllowed('/quality-control');
    var assignmentsUrl = findAllowed('/assignments');
    var attStatsUrl = findAllowed('/statistics/attendance');
    var studentsUrl = findAllowed('/academic/students', '/admissions');

    var catalog = [
      { label: 'E-Jurnal', url: journalUrl, ico: 'fas fa-clipboard-check', bg: '#ECFDF5', fg: '#059669' },
      { label: 'Dərs Cədvəli', url: scheduleUrl, ico: 'fas fa-calendar-alt', bg: '#EFF6FF', fg: '#2563EB' },
      { label: 'Müəllimlər', url: teachersUrl, ico: 'fas fa-chalkboard-teacher', bg: '#EEF2FF', fg: '#4F46E5' },
      { label: 'İş Yükü', url: workloadUrl, ico: 'fas fa-briefcase', bg: '#F5F3FF', fg: '#7C3AED' },
      { label: 'İmtahanlar', url: examsUrl, ico: 'fas fa-file-signature', bg: '#FEF3C7', fg: '#D97706' },
      { label: 'Kurikulum', url: curriculumUrl, ico: 'fas fa-book-open', bg: '#ECFEFF', fg: '#0891B2' },
      { label: 'Keyfiyyət', url: qualityUrl, ico: 'fas fa-award', bg: '#FFF1F2', fg: '#E11D48' },
      { label: 'Siniflər', url: classesUrl, ico: 'fas fa-chalkboard', bg: '#F0F9FF', fg: '#0284C7' },
      { label: 'Tapşırıqlar', url: assignmentsUrl, ico: 'fas fa-tasks', bg: '#ECFDF5', fg: '#0D9488' },
      { label: 'Davamiyyət', url: attStatsUrl, ico: 'fas fa-chart-bar', bg: '#EFF6FF', fg: '#1D4ED8' },
      { label: 'Şagirdlər', url: studentsUrl, ico: 'fas fa-user-graduate', bg: '#F8FAFC', fg: '#334155' }
    ];

    var shortcuts = [];
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].url && shortcuts.length < 6) shortcuts.push(catalog[i]);
    }

    // Extract any existing web dashboard KPI cards as fallback numbers
    var webKpis = [];
    var metricEls = dash.querySelectorAll('.metric-card, .mini-stats-wid');
    for (var mi = 0; mi < metricEls.length && webKpis.length < 3; mi++) {
      var valEl = metricEls[mi].querySelector('h2, h3, h4, .metric-value, .fw-bold');
      var lblEl = metricEls[mi].querySelector('p, .metric-label, .text-muted');
      var v = valEl ? stripHtml(valEl.textContent) : '';
      var k = lblEl ? stripHtml(lblEl.textContent) : '';
      if (v && k) webKpis.push({ k: k, v: v });
    }

    var userNameEl = document.querySelector('#page-header-user-dropdown .d-none.d-xl-inline-block, #page-header-user-dropdown span');
    var userName = userNameEl ? (userNameEl.textContent || '').trim() : '';

    var row = document.createElement('div');
    row.id = 'idrak-metod-home-row';
    row.className = 'row';
    row.innerHTML = '<div class="col-12"><div class="imet-wrap">'
      + '<div class="imet-hero">'
      +   '<div class="imet-hero-top">'
      +     '<div>'
      +       '<div class="imet-role-pill"><i class="fas fa-graduation-cap"></i><span>Metodbirləşmə Rəhbəri</span></div>'
      +       '<div class="imet-hero-title">' + (userName ? ('Xoş gəldiniz, ' + esc(userName.split(' ')[0])) : 'Metodik İdarəetmə') + '</div>'
      +       '<div class="imet-hero-sub">Tədris keyfiyyəti, müəllimlər və fənn nəzarəti</div>'
      +     '</div>'
      +     '<button type="button" class="imet-refresh" id="imet-refresh-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
      +   '</div>'
      +   '<div class="imet-kpis">'
      +     '<a class="imet-kpi" href="' + esc(teachersUrl || '#') + '"><div class="imet-kpi-v lav" id="imet-kpi-1">' + esc(webKpis[0] ? webKpis[0].v : '—') + '</div><div class="imet-kpi-k" id="imet-kpi-k1">' + esc(webKpis[0] ? webKpis[0].k : 'Müəllimlər') + '</div></a>'
      +     '<a class="imet-kpi" href="' + esc(classesUrl || '#') + '"><div class="imet-kpi-v sky" id="imet-kpi-2">' + esc(webKpis[1] ? webKpis[1].v : '—') + '</div><div class="imet-kpi-k" id="imet-kpi-k2">' + esc(webKpis[1] ? webKpis[1].k : 'Siniflər') + '</div></a>'
      +     '<a class="imet-kpi" href="' + esc(examsUrl || scheduleUrl || '#') + '"><div class="imet-kpi-v" id="imet-kpi-3">' + esc(webKpis[2] ? webKpis[2].v : '—') + '</div><div class="imet-kpi-k" id="imet-kpi-k3">' + esc(webKpis[2] ? webKpis[2].k : 'İmtahanlar') + '</div></a>'
      +   '</div>'
      + '</div>'
      + (shortcuts.length
        ? ('<div class="imet-card">'
          + '<div class="imet-sec-head"><div class="imet-sec-title">Sürətli Keçidlər</div></div>'
          + '<div class="imet-grid">'
          + shortcuts.map(function(s) {
              return '<a class="imet-tile" href="' + esc(s.url) + '">'
                + '<span class="imet-tile-ico" style="background:' + s.bg + ';color:' + s.fg + ';"><i class="' + s.ico + '"></i></span>'
                + '<span class="imet-tile-lbl">' + esc(s.label) + '</span>'
                + '</a>';
            }).join('')
          + '</div>'
          + '</div>')
        : '')
      + '<div class="imet-card">'
      +   '<div class="imet-sec-head">'
      +     '<div class="imet-sec-title">Metodik Nəzarət Bölmələri</div>'
      +   '</div>'
      +   '<div class="imet-list" id="imet-control-list"></div>'
      + '</div>'
      + '</div></div>';

    var container = dash.querySelector('.container-fluid') || dash;
    container.insertBefore(row, container.firstChild);

    // Populate academic control items based on real permitted links
    var controlItems = [
      { title: 'Müəllim İş Yükü Hesabatı', sub: 'Fənn və saat bölgüsü üzrə yoxlama', url: workloadUrl, ico: 'fas fa-briefcase', bg: '#F5F3FF', fg: '#7C3AED', badge: 'Hesabat' },
      { title: 'Keyfiyyət Nəzarəti', sub: 'Doldurulmayan dərslər və jurnal nəzarəti', url: qualityUrl, ico: 'fas fa-award', bg: '#FFF1F2', fg: '#E11D48', badge: 'Nəzarət' },
      { title: 'Davamiyyət Statistikası', sub: 'Siniflər üzrə günlük və aylıq davamiyyət', url: attStatsUrl, ico: 'fas fa-chart-bar', bg: '#EFF6FF', fg: '#2563EB', badge: 'Statistika' },
      { title: 'İmtahanlar və Nəticələr', sub: 'Fənn imtahanları və qiymətləndirmə', url: examsUrl, ico: 'fas fa-file-signature', bg: '#FEF3C7', fg: '#D97706', badge: 'İmtahan' },
      { title: 'E-Jurnal və Dərslər', sub: 'Gündəlik qiymət və iştirak jurnalı', url: journalUrl, ico: 'fas fa-clipboard-check', bg: '#ECFDF5', fg: '#059669', badge: 'Jurnal' },
      { title: 'Dərs Cədvəli', sub: 'Həftəlik dərs cədvəli və otaqlar', url: scheduleUrl, ico: 'fas fa-calendar-alt', bg: '#ECFEFF', fg: '#0891B2', badge: 'Cədvəl' }
    ].filter(function(ci) { return !!ci.url; });

    var ctrlList = document.getElementById('imet-control-list');
    if (ctrlList) {
      if (!controlItems.length) {
        ctrlList.innerHTML = '<div style="text-align:center;padding:16px;color:#64748B;font-size:12.5px;font-weight:700;">Sol menyudan bölmə seçin</div>';
      } else {
        ctrlList.innerHTML = controlItems.map(function(ci) {
          return '<a class="imet-item" href="' + esc(ci.url) + '">'
            + '<span class="imet-ico" style="background:' + ci.bg + ';color:' + ci.fg + ';"><i class="' + ci.ico + '"></i></span>'
            + '<div class="imet-item-body"><div class="imet-item-title">' + esc(ci.title) + '</div><div class="imet-item-sub">' + esc(ci.sub) + '</div></div>'
            + '<span class="imet-badge">' + esc(ci.badge) + '</span>'
            + '</a>';
        }).join('');
      }
    }

    // Live DataTable counts if web KPIs weren't present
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
      if (!webKpis[0]) fetchCount('gopanel.academic.teachers.teachers', 'imet-kpi-1');
      if (!webKpis[1]) fetchCount('gopanel.academic.classSettings.classes', 'imet-kpi-2');
      if (!webKpis[2]) fetchCount('gopanel.exams.exams', 'imet-kpi-3');
    };

    var refBtn = document.getElementById('imet-refresh-btn');
    if (refBtn) refBtn.addEventListener('click', loadCounts);
    loadCounts();
  } catch (mete) {}
})();
`;
