/**
 * ============================================================================
 * 2026-2027 FLAGSHIP DİREKTOR (SCHOOL PRINCIPAL / DIRECTOR) MOBILE HOME HUB
 * Target roles: Direktor, Məktəb Direktoru, Baş Direktor (excludes Direktor Müavini)
 * Page: /panel (dashboard only)
 *
 * 100% Mobile-Only — zero changes to Laravel backend, API, or database.
 * Features:
 *   1. Executive Midnight Navy & Gold-Accent Hero with live Journal Fill Leader
 *      widget & interactive Sector / Class filters (synced to web selects)
 *   2. Live KPIs scraped from .metric-card (Students, Teachers/Staff, Tickets, Modules)
 *   3. 3-column Executive Quick Actions Grid filtered by #side-menu permissions
 *   4. Live School Birthdays / Upcoming Events scraped from dashboard DOM
 * ============================================================================
 */

export const DIREKTOR_HOME_MOBILE_CSS = `
  /* =========================================================
     DİREKTOR ROLE CUSTOM MOBILE HOME HUB
     ========================================================= */
  .idrak-direktor-home-active .dash-hero-banner,
  .idrak-direktor-home-active > .container-fluid > .row:not(#idrak-direktor-home-row),
  .idrak-direktor-home-active .page-content > .container-fluid > .row:not(#idrak-direktor-home-row),
  .idrak-direktor-home-active .pr-hero-card,
  .idrak-direktor-home-active #idrak-staff-mobile-hub,
  .idrak-direktor-home-active #idrak-teacher-home-row,
  .idrak-direktor-home-active #idrak-sinif-home-row,
  .idrak-direktor-home-active #idrak-deputy-home-row,
  .idrak-direktor-home-active #idrak-hr-home-row,
  .idrak-direktor-home-active #idrak-it-home-row {
    display: none !important;
  }

  #idrak-direktor-home-row#idrak-direktor-home-row,
  #idrak-direktor-home-row {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  #idrak-direktor-home {
    display: flex !important;
    flex-direction: column !important;
    gap: 13px !important;
    margin: 4px 0 34px 0 !important;
    padding: 0 2px !important;
  }

  .idr-sec-title {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-left: 9px !important;
    border-left: 3.5px solid #D97706 !important;
    margin: 4px 0 -4px 0 !important;
  }

  .idr-sec-title span {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.45px !important;
  }

  .idr-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #1D4ED8 !important;
    text-decoration: none !important;
  }

  /* ── 1. EXECUTIVE HERO CARD ── */
  .idr-hero-card {
    background: linear-gradient(145deg, #060C1F 0%, #0D1B3E 52%, #1E3A8A 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 12px 30px rgba(6, 12, 31, 0.30) !important;
    border: 1px solid rgba(251, 191, 36, 0.22) !important;
    position: relative !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 11px !important;
  }

  .idr-hero-card::after {
    content: '' !important;
    position: absolute !important;
    top: -42px !important;
    right: -42px !important;
    width: 165px !important;
    height: 165px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(251, 191, 36, 0.22) 0%, transparent 70%) !important;
    pointer-events: none !important;
  }

  .idr-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .idr-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    background: rgba(251, 191, 36, 0.16) !important;
    border: 1px solid rgba(251, 191, 36, 0.45) !important;
    color: #FEF3C7 !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    letter-spacing: 0.35px !important;
    text-transform: uppercase !important;
  }

  .idr-pulse-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    background: #FBBF24 !important;
    box-shadow: 0 0 8px #FBBF24 !important;
  }

  .idr-hero-cta {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 6px 11px !important;
    border-radius: 11px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2) !important;
  }

  .idr-hero-title {
    font-size: 17.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.25 !important;
    letter-spacing: -0.3px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .idr-hero-sub {
    font-size: 11px !important;
    color: rgba(226, 232, 240, 0.85) !important;
    margin: -5px 0 0 0 !important;
    line-height: 1.35 !important;
    position: relative !important;
    z-index: 2 !important;
  }

  /* Journal Fill Leader Widget inside Hero */
  .idr-jbox {
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 14px !important;
    padding: 10px 11px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .idr-jbox-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .idr-jbox-pct {
    font-size: 20px !important;
    font-weight: 800 !important;
    color: #6EE7B7 !important;
    line-height: 1 !important;
  }

  .idr-jbox-filters {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 6px !important;
  }

  .idr-jselect {
    width: 100% !important;
    height: 32px !important;
    border-radius: 9px !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    background: rgba(15, 23, 42, 0.55) !important;
    color: #FFFFFF !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 0 8px !important;
    outline: none !important;
  }

  /* 4 KPI Grid (2x2) */
  .idr-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 7px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .idr-kpi-box {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 13px !important;
    padding: 9px 10px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    text-decoration: none !important;
    color: #FFFFFF !important;
  }

  .idr-kpi-box:active {
    background: rgba(255, 255, 255, 0.16) !important;
    transform: scale(0.98) !important;
  }

  .idr-kpi-val {
    font-size: 17px !important;
    font-weight: 800 !important;
    line-height: 1.15 !important;
    color: #FFFFFF !important;
  }

  .idr-kpi-lbl {
    font-size: 10px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.8) !important;
    margin-top: 2px !important;
  }

  .idr-kpi-ico {
    width: 32px !important;
    height: 32px !important;
    border-radius: 10px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13.5px !important;
    flex-shrink: 0 !important;
  }

  /* ── 2. QUICK ACTIONS 3-COL GRID ── */
  .idr-quick-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
  }

  .idr-q-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 11px 6px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 7px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    min-height: 82px !important;
  }

  .idr-q-card:active {
    transform: scale(0.97) !important;
    background: #F8FAFC !important;
  }

  .idr-q-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
  }

  .idr-q-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    text-align: center !important;
    line-height: 1.2 !important;
  }

  /* ── 3. LIST BOX (Birthdays / Events) ── */
  .idr-list-box {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 17px !important;
    overflow: hidden !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
  }

  .idr-list-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    padding: 11px 13px !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }

  .idr-list-row:last-child {
    border-bottom: none !important;
  }

  .idr-info-left {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .idr-info-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    flex-shrink: 0 !important;
  }

  .idr-info-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .idr-info-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }

  .idr-pill {
    padding: 4px 9px !important;
    border-radius: 999px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }
`;

export const DIREKTOR_HOME_MOBILE_JS = `
(function() {
  var attempts = 0;
  var maxAttempts = 35;

  try {
    if (!document.getElementById('idrak-direktor-home-style')) {
      var drStyle = document.createElement('style');
      drStyle.id = 'idrak-direktor-home-style';
      drStyle.textContent = ${JSON.stringify(DIREKTOR_HOME_MOBILE_CSS)};
      (document.head || document.documentElement).appendChild(drStyle);
    }
  } catch (se) {}

  function tryInitDirektorHome() {
    attempts++;
    try {
      if (document.getElementById('idrak-direktor-home')) return true;

      var norm = function(s) {
        var str = String(s || '').trim().toLowerCase();
        if (typeof str.normalize === 'function') {
          str = str.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
        }
        return str;
      };

      var roleEl = document.querySelector('#page-header-user-dropdown small, .vertical-menu small, .user-name-text small');
      var breadcrumbEl = document.querySelector('.breadcrumb-item.active, .page-title-right');
      var roleStr = window.__IDRAK_USER_ROLE || (roleEl ? roleEl.textContent : '') || (breadcrumbEl ? breadcrumbEl.textContent : '');
      var roleTxt = norm(roleStr);

      var isDirektorRole = (
        roleTxt.indexOf('direktor') !== -1 ||
        roleTxt.indexOf('director') !== -1
      );

      var isExcluded = (
        roleTxt.indexOf('muavin') !== -1 ||
        roleTxt.indexOf('deputy') !== -1 ||
        roleTxt.indexOf('vice') !== -1 ||
        roleTxt.indexOf('super') !== -1 ||
        roleTxt.indexOf('insan resurs') !== -1 ||
        roleTxt.indexOf('qebul') !== -1 ||
        roleTxt.indexOf('valideyn') !== -1 ||
        roleTxt.indexOf('parent') !== -1 ||
        roleTxt.indexOf('sagird') !== -1 ||
        roleTxt.indexOf('student') !== -1 ||
        roleTxt.indexOf('innovativ') !== -1 ||
        roleTxt.indexOf('ittd') !== -1 ||
        roleTxt.indexOf('sinif r') !== -1
      );

      if (!isDirektorRole || isExcluded) return false;

      var dash = document.querySelector('.dashboard-page') || document.querySelector('.page-content') || document.body;
      if (!dash) return false;

      dash.classList.add('idrak-direktor-home-active');
      dash.classList.remove('idrak-teacher-home-active');
      var oldT = document.getElementById('idrak-teacher-home-row');
      if (oldT && oldT.parentNode) oldT.parentNode.removeChild(oldT);

      var origin = window.location.origin;
      var esc = function(s) {
        return String(s == null ? '' : s)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      };

      // 1. Collect permitted links from #side-menu
      var sideLinks = document.querySelectorAll('#side-menu a[href]');
      var hrefs = [];
      for (var i = 0; i < sideLinks.length; i++) {
        var h = sideLinks[i].href || sideLinks[i].getAttribute('href') || '';
        if (h && h !== '#' && h.indexOf('javascript:') !== 0) {
          hrefs.push(h);
        }
      }
      var findLink = function(needle, fallback) {
        for (var k = 0; k < hrefs.length; k++) {
          if (hrefs[k].toLowerCase().indexOf(needle) !== -1) return hrefs[k];
        }
        return fallback;
      };

      var catalog = [
        { needle: '/statistics/overview', url: findLink('/statistics/overview', origin + '/panel/statistics/overview'), label: 'Ümumi Stat.', ico: 'fa-chart-line', bg: '#EFF6FF', fg: '#1D4ED8' },
        { needle: '/statistics/attendance', url: findLink('/statistics/attendance', origin + '/panel/statistics/attendance'), label: 'Davamiyyət', ico: 'fa-chart-bar', bg: '#ECFEFF', fg: '#0891B2' },
        { needle: '/operations/attendance', url: findLink('/operations/attendance', origin + '/panel/academic/operations/attendance'), label: 'E-Jurnal', ico: 'fa-book-open', bg: '#ECFDF5', fg: '#059669' },
        { needle: '/academic/students', url: findLink('/academic/students', origin + '/panel/academic/students'), label: 'Şagirdlər', ico: 'fa-user-graduate', bg: '#EEF2FF', fg: '#4F46E5' },
        { needle: '/academic/teachers', url: findLink('/academic/teachers', origin + '/panel/academic/teachers/teachers'), label: 'Müəllimlər', ico: 'fa-chalkboard-teacher', bg: '#F5F3FF', fg: '#7C3AED' },
        { needle: '/employee/employees', url: findLink('/employee/employees', origin + '/panel/employee/employees'), label: 'Əməkdaşlar', ico: 'fa-users-cog', bg: '#F0F9FF', fg: '#0284C7' },
        { needle: '/academic/scheduling', url: findLink('/academic/scheduling', origin + '/panel/academic/scheduling'), label: 'Dərs Cədvəli', ico: 'fa-calendar-alt', bg: '#FEF3C7', fg: '#B45309' },
        { needle: '/finance/student-payments', url: findLink('/finance/student-payments', origin + '/panel/academic/finance/student-payments'), label: 'Ödənişlər', ico: 'fa-wallet', bg: '#ECFDF5', fg: '#047857' },
        { needle: '/grading/final', url: findLink('/grading/final', origin + '/panel/academic/operations/grading/final'), label: 'Yekun Qiymət', ico: 'fa-award', bg: '#FFFBEB', fg: '#D97706' },
        { needle: '/academic/classes', url: findLink('/academic/classes', origin + '/panel/academic/classes'), label: 'Siniflər', ico: 'fa-chalkboard', bg: '#F0F9FF', fg: '#0369A1' },
        { needle: '/tickets', url: findLink('/tickets', origin + '/panel/tickets'), label: 'Biletlər', ico: 'fa-headset', bg: '#FFF1F2', fg: '#E11D48' },
        { needle: '/notifications', url: findLink('/notifications', origin + '/panel/notifications'), label: 'Bildirişlər', ico: 'fa-bell', bg: '#F8FAFC', fg: '#334155' }
      ];

      var shortcuts = catalog.filter(function(item) {
        if (hrefs.length === 0) return true;
        return hrefs.some(function(h) { return h.toLowerCase().indexOf(item.needle) !== -1; });
      }).slice(0, 9);

      // 2. Scrape Metric Cards (Students, Teachers/Employees, Tickets)
      var studentsCount = '—';
      var staffCount = '—';
      var ticketsCount = '—';
      try {
        var mCards = dash.querySelectorAll('.metric-card');
        for (var mc = 0; mc < mCards.length; mc++) {
          var lbl = norm((mCards[mc].querySelector('.metric-label') || {}).textContent || '');
          var num = ((mCards[mc].querySelector('.metric-num') || {}).textContent || '').trim();
          if (!num) continue;
          if (lbl.indexOf('sagird') !== -1) studentsCount = num;
          else if (lbl.indexOf('muellim') !== -1 || lbl.indexOf('emekdas') !== -1 || lbl.indexOf('isci') !== -1) staffCount = num;
          else if (lbl.indexOf('bilet') !== -1 || lbl.indexOf('tiket') !== -1 || lbl.indexOf('muraciet') !== -1) ticketsCount = num;
        }
      } catch (me) {}

      // 3. Scrape Journal Fill Leader Widget
      var jWidget = document.getElementById('journal-leader-widget');
      var jPct = (document.getElementById('journal-pct-text') || {}).textContent || '';
      var jCnt = (document.getElementById('journal-count-text') || {}).textContent || '';
      var webSecSel = document.getElementById('journal_filter_sector');
      var webClsSel = document.getElementById('journal_filter_class');

      var jBoxHtml = '';
      if (jWidget && jPct) {
        jBoxHtml =
          '<div class="idr-jbox">' +
            '<div class="idr-jbox-top">' +
              '<div>' +
                '<div style="font-size:11px;font-weight:700;color:rgba(226,232,240,0.88);">Jurnal Doldurulma Göstəricisi</div>' +
                '<div style="font-size:11px;font-weight:600;color:rgba(148,163,184,0.95);" id="idr-j-cnt">' + esc(jCnt) + '</div>' +
              '</div>' +
              '<div class="idr-jbox-pct" id="idr-j-pct">' + esc(jPct) + '</div>' +
            '</div>' +
            '<div class="idr-jbox-filters">' +
              '<select id="idr-j-sector" class="idr-jselect">' + (webSecSel ? webSecSel.innerHTML : '<option value="">Bütün bölmələr</option>') + '</select>' +
              '<select id="idr-j-class" class="idr-jselect">' + (webClsSel ? webClsSel.innerHTML : '<option value="">Bütün siniflər</option>') + '</select>' +
            '</div>' +
          '</div>';
      }

      // 4. Scrape Birthdays / Events
      var eventsList = [];
      try {
        var cards = dash.querySelectorAll('.card');
        for (var b = 0; b < cards.length; b++) {
          var hdr = (cards[b].querySelector('.card-header, .card-title, h5, h6') || {}).textContent || '';
          if (/ad\\s*gün|ad\\s*gun|birthday|təqvim|elan/i.test(hdr)) {
            var rows = cards[b].querySelectorAll('.list-group-item, tr');
            for (var r = 0; r < rows.length; r++) {
              var nm = rows[r].querySelector('strong, b, h6, .fw-bold, a');
              var bg = rows[r].querySelector('.badge, small, .text-muted');
              if (nm && nm.textContent.trim() && !/tapılmadı|yoxdur/i.test(nm.textContent)) {
                eventsList.push({
                  name: nm.textContent.replace(/\\s+/g, ' ').trim(),
                  badge: bg ? bg.textContent.replace(/\\s+/g, ' ').trim() : 'Yaxında'
                });
              }
            }
          }
        }
      } catch (ee) {}

      var shortcutsHtml = shortcuts.map(function(sc) {
        return '<a href="' + esc(sc.url) + '" class="idr-q-card">' +
          '<div class="idr-q-ico" style="background:' + sc.bg + ' !important;color:' + sc.fg + ' !important;">' +
            '<i class="fas ' + sc.ico + '"></i>' +
          '</div>' +
          '<div class="idr-q-lbl">' + esc(sc.label) + '</div>' +
        '</a>';
      }).join('');

      var eventsHtml = '';
      if (eventsList.length > 0) {
        eventsHtml =
          '<div class="idr-sec-title"><span>Yaxınlaşan Ad Günləri</span></div>' +
          '<div class="idr-list-box">' +
            eventsList.slice(0, 5).map(function(ev) {
              return '<div class="idr-list-row">' +
                '<div class="idr-info-left">' +
                  '<div class="idr-info-ico" style="background:#FFF1F2 !important;color:#E11D48 !important;"><i class="fas fa-birthday-cake"></i></div>' +
                  '<div><div class="idr-info-title">' + esc(ev.name) + '</div><div class="idr-info-sub">Məktəb Kollektivi</div></div>' +
                '</div>' +
                '<span class="idr-pill" style="background:#FFF1F2 !important;color:#BE123C !important;">' + esc(ev.badge) + '</span>' +
              '</div>';
            }).join('') +
          '</div>';
      }

      var primaryCtaUrl = findLink('/statistics/overview', findLink('/statistics/attendance', findLink('/tickets', origin + '/panel/notifications')));
      var primaryCtaLabel = primaryCtaUrl.indexOf('/statistics') !== -1 ? 'Statistika' : 'Biletlər';

      var rowWrap = document.createElement('div');
      rowWrap.className = 'row';
      rowWrap.id = 'idrak-direktor-home-row';
      var colWrap = document.createElement('div');
      colWrap.className = 'col-12';

      var hub = document.createElement('div');
      hub.id = 'idrak-direktor-home';
      hub.innerHTML =
        '<div class="idr-hero-card">' +
          '<div class="idr-hero-top">' +
            '<div class="idr-badge"><span class="idr-pulse-dot"></span> DİREKTOR</div>' +
            '<a href="' + esc(primaryCtaUrl) + '" class="idr-hero-cta"><i class="fas fa-chart-pie me-1"></i> ' + primaryCtaLabel + '</a>' +
          '</div>' +
          '<h2 class="idr-hero-title">Məktəb İdarəetmə Mərkəzi</h2>' +
          '<p class="idr-hero-sub">' + esc(roleStr.trim() || 'Ümumi nəzarət, akademik göstəricilər, maliyyə və kollektiv') + '</p>' +
          jBoxHtml +
          '<div class="idr-kpi-grid">' +
            '<a href="' + esc(findLink('/academic/students', origin + '/panel/academic/students')) + '" class="idr-kpi-box">' +
              '<div><div class="idr-kpi-val" style="color:#93C5FD !important;">' + esc(studentsCount) + '</div><div class="idr-kpi-lbl">Şagird</div></div>' +
              '<div class="idr-kpi-ico" style="color:#93C5FD !important;"><i class="fas fa-user-graduate"></i></div>' +
            '</a>' +
            '<a href="' + esc(findLink('/academic/teachers', findLink('/employee/employees', origin + '/panel/academic/teachers/teachers'))) + '" class="idr-kpi-box">' +
              '<div><div class="idr-kpi-val" style="color:#C4B5FD !important;">' + esc(staffCount) + '</div><div class="idr-kpi-lbl">Müəllim / Heyət</div></div>' +
              '<div class="idr-kpi-ico" style="color:#C4B5FD !important;"><i class="fas fa-chalkboard-teacher"></i></div>' +
            '</a>' +
            '<a href="' + esc(findLink('/tickets', origin + '/panel/tickets')) + '" class="idr-kpi-box">' +
              '<div><div class="idr-kpi-val" style="color:#FCD34D !important;">' + esc(ticketsCount) + '</div><div class="idr-kpi-lbl">Bilet / Müraciət</div></div>' +
              '<div class="idr-kpi-ico" style="color:#FCD34D !important;"><i class="fas fa-headset"></i></div>' +
            '</a>' +
            '<a href="' + esc(findLink('/operations/attendance', origin + '/panel/academic/operations/attendance')) + '" class="idr-kpi-box">' +
              '<div><div class="idr-kpi-val" style="color:#6EE7B7 !important;">' + shortcuts.length + '</div><div class="idr-kpi-lbl">Aktiv Bölmə</div></div>' +
              '<div class="idr-kpi-ico" style="color:#6EE7B7 !important;"><i class="fas fa-th-large"></i></div>' +
            '</a>' +
          '</div>' +
        '</div>' +

        '<div class="idr-sec-title"><span>İdarəetmə Bölmələri</span><a href="' + esc(findLink('/operations/attendance', origin + '/panel/academic/operations/attendance')) + '" class="idr-sec-link">Jurnallar →</a></div>' +
        '<div class="idr-quick-grid">' + shortcutsHtml + '</div>' +

        eventsHtml;

      colWrap.appendChild(hub);
      rowWrap.appendChild(colWrap);

      var container = dash.querySelector('.container-fluid') || dash;
      container.insertBefore(rowWrap, container.firstChild);

      // Wire Journal Fill Leader Filters <-> Original Web Selects
      var mobSec = document.getElementById('idr-j-sector');
      var mobCls = document.getElementById('idr-j-class');
      if (mobSec && webSecSel) {
        mobSec.value = webSecSel.value;
        mobSec.addEventListener('change', function() {
          webSecSel.value = mobSec.value;
          webSecSel.dispatchEvent(new Event('change', { bubbles: true }));
        });
      }
      if (mobCls && webClsSel) {
        mobCls.value = webClsSel.value;
        mobCls.addEventListener('change', function() {
          webClsSel.value = mobCls.value;
          webClsSel.dispatchEvent(new Event('change', { bubbles: true }));
        });
      }

      // Observe #journal-pct-text updates when filter changes
      var webPctEl = document.getElementById('journal-pct-text');
      var webCntEl = document.getElementById('journal-count-text');
      if (webPctEl && typeof MutationObserver !== 'undefined') {
        new MutationObserver(function() {
          var mp = document.getElementById('idr-j-pct');
          var mc = document.getElementById('idr-j-cnt');
          if (mp) mp.textContent = webPctEl.textContent;
          if (mc && webCntEl) mc.textContent = webCntEl.textContent;
        }).observe(webPctEl, { childList: true, characterData: true, subtree: true });
      }

      return true;
    } catch (err) {
      console.warn('[IDRAK-MOBILE] Direktor Home Hub error:', err);
      return false;
    }
  }

  if (!tryInitDirektorHome()) {
    var tmr = setInterval(function() {
      if (tryInitDirektorHome() || attempts >= maxAttempts) {
        clearInterval(tmr);
      }
    }, 120);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', tryInitDirektorHome);
    }
    window.addEventListener('load', tryInitDirektorHome);
  }
})();
`;
