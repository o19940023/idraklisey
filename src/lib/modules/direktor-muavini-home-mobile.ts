/**
 * ============================================================================
 * 2026-2027 FLAGSHIP DİREKTOR MÜAVİNİ (VICE PRINCIPAL) MOBILE HOME HUB
 * Target roles: Direktor Müavini - Bölmələr üzrə,
 *               Təlim-Tərbiyyə və Təşkilati işlər üzrə Direktor Müavini
 * Page: /panel (dashboard only)
 *
 * 100% Mobile-Only — zero changes to Laravel backend, API, or database.
 * Features:
 *   1. Midnight Navy Executive Hero with live Journal Fill Leader stats &
 *      interactive Sector / Class filters (synced to #journal_filter_sector)
 *   2. Real live KPIs scraped from .metric-card (Students, Tickets, Modules)
 *   3. 3-column Quick Actions Grid strictly filtered by #side-menu permissions
 *   4. School Birthdays / Upcoming Events list scraped from dashboard DOM
 * ============================================================================
 */

export const DIREKTOR_MUAVINI_HOME_MOBILE_CSS = `
  /* =========================================================
     DİREKTOR MÜAVİNİ ROLE CUSTOM MOBILE HOME HUB
     ========================================================= */
  .idrak-deputy-home-active .dash-hero-banner,
  .idrak-deputy-home-active > .container-fluid > .row:not(#idrak-deputy-home-row),
  .idrak-deputy-home-active .page-content > .container-fluid > .row:not(#idrak-deputy-home-row),
  .idrak-deputy-home-active .pr-hero-card,
  .idrak-deputy-home-active #idrak-staff-mobile-hub,
  .idrak-deputy-home-active #idrak-teacher-home-row,
  .idrak-deputy-home-active #idrak-sinif-home-row,
  .idrak-deputy-home-active #idrak-hr-home-row,
  .idrak-deputy-home-active #idrak-it-home-row {
    display: none !important;
  }

  #idrak-deputy-home-row#idrak-deputy-home-row,
  #idrak-deputy-home-row {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  #idrak-deputy-home {
    display: flex !important;
    flex-direction: column !important;
    gap: 13px !important;
    margin: 4px 0 34px 0 !important;
    padding: 0 2px !important;
  }

  .idm-sec-title {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-left: 9px !important;
    border-left: 3.5px solid #0284C7 !important;
    margin: 4px 0 -4px 0 !important;
  }

  .idm-sec-title span {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.45px !important;
  }

  .idm-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #0284C7 !important;
    text-decoration: none !important;
  }

  /* ── 1. EXECUTIVE HERO CARD ── */
  .idm-hero-card {
    background: linear-gradient(135deg, #070E24 0%, #0F234B 55%, #0369A1 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 10px 28px rgba(7, 14, 36, 0.28) !important;
    position: relative !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 11px !important;
  }

  .idm-hero-card::after {
    content: '' !important;
    position: absolute !important;
    top: -38px !important;
    right: -38px !important;
    width: 150px !important;
    height: 150px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.32) 0%, transparent 70%) !important;
    pointer-events: none !important;
  }

  .idm-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .idm-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    background: rgba(56, 189, 248, 0.18) !important;
    border: 1px solid rgba(125, 211, 252, 0.45) !important;
    color: #E0F2FE !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    letter-spacing: 0.3px !important;
    text-transform: uppercase !important;
  }

  .idm-pulse-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    background: #34D399 !important;
    box-shadow: 0 0 8px #34D399 !important;
  }

  .idm-hero-cta {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: #FFFFFF !important;
    color: #0C4A6E !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 6px 11px !important;
    border-radius: 11px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18) !important;
  }

  .idm-hero-title {
    font-size: 17px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.25 !important;
    letter-spacing: -0.3px !important;
  }

  .idm-hero-sub {
    font-size: 11px !important;
    color: rgba(226, 232, 240, 0.84) !important;
    margin: -5px 0 0 0 !important;
    line-height: 1.35 !important;
  }

  /* Journal Fill Leader Widget inside Hero */
  .idm-jbox {
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 14px !important;
    padding: 10px 11px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .idm-jbox-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .idm-jbox-pct {
    font-size: 20px !important;
    font-weight: 800 !important;
    color: #6EE7B7 !important;
    line-height: 1 !important;
  }

  .idm-jbox-filters {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 6px !important;
  }

  .idm-jselect {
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

  /* 3 KPI Strip */
  .idm-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 7px !important;
  }

  .idm-kpi-box {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 13px !important;
    padding: 8px 6px !important;
    text-align: center !important;
    text-decoration: none !important;
    color: #FFFFFF !important;
  }

  .idm-kpi-val {
    font-size: 17px !important;
    font-weight: 800 !important;
    line-height: 1.15 !important;
    color: #FFFFFF !important;
  }

  .idm-kpi-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.78) !important;
    margin-top: 2px !important;
  }

  /* ── 2. QUICK ACTIONS 3-COL GRID ── */
  .idm-quick-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
  }

  .idm-q-card {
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

  .idm-q-card:active {
    transform: scale(0.97) !important;
    background: #F8FAFC !important;
  }

  .idm-q-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
  }

  .idm-q-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    text-align: center !important;
    line-height: 1.2 !important;
  }

  /* ── 3. LIST BOX (Birthdays / Events) ── */
  .idm-list-box {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 17px !important;
    overflow: hidden !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
  }

  .idm-list-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    padding: 11px 13px !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }

  .idm-list-row:last-child {
    border-bottom: none !important;
  }

  .idm-info-left {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .idm-info-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    flex-shrink: 0 !important;
  }

  .idm-info-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .idm-info-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }

  .idm-pill {
    padding: 4px 9px !important;
    border-radius: 999px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }
`;

export const DIREKTOR_MUAVINI_HOME_MOBILE_JS = `
(function() {
  var attempts = 0;
  var maxAttempts = 35;

  try {
    if (!document.getElementById('idrak-deputy-home-style')) {
      var dmStyle = document.createElement('style');
      dmStyle.id = 'idrak-deputy-home-style';
      dmStyle.textContent = ${JSON.stringify(DIREKTOR_MUAVINI_HOME_MOBILE_CSS)};
      (document.head || document.documentElement).appendChild(dmStyle);
    }
  } catch (se) {}

  function tryInitDeputyHome() {
    attempts++;
    try {
      if (document.getElementById('idrak-deputy-home')) return true;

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

      var isDeputyRole = (
        roleTxt.indexOf('muavin') !== -1 ||
        roleTxt.indexOf('direktor m') !== -1 ||
        roleTxt.indexOf('vice principal') !== -1 ||
        roleTxt.indexOf('deputy') !== -1
      );

      var isExcluded = (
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

      if (!isDeputyRole || isExcluded) return false;

      var dash = document.querySelector('.dashboard-page') || document.querySelector('.page-content') || document.body;
      if (!dash) return false;

      dash.classList.add('idrak-deputy-home-active');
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
        { needle: '/operations/attendance', url: findLink('/operations/attendance', origin + '/panel/academic/operations/attendance'), label: 'E-Jurnal', ico: 'fa-book-open', bg: '#ECFDF5', fg: '#059669' },
        { needle: '/academic/scheduling', url: findLink('/academic/scheduling', origin + '/panel/academic/scheduling'), label: 'Dərs Cədvəli', ico: 'fa-calendar-alt', bg: '#EFF6FF', fg: '#2563EB' },
        { needle: '/statistics/attendance', url: findLink('/statistics/attendance', origin + '/panel/statistics/attendance'), label: 'Davamiyyət Stat.', ico: 'fa-chart-bar', bg: '#ECFEFF', fg: '#0891B2' },
        { needle: '/academic/students', url: findLink('/academic/students', origin + '/panel/academic/students'), label: 'Şagirdlər', ico: 'fa-user-graduate', bg: '#EEF2FF', fg: '#4F46E5' },
        { needle: '/academic/teachers', url: findLink('/academic/teachers', origin + '/panel/academic/teachers'), label: 'Müəllimlər', ico: 'fa-chalkboard-teacher', bg: '#F5F3FF', fg: '#7C3AED' },
        { needle: '/academic/classes', url: findLink('/academic/classes', origin + '/panel/academic/classes'), label: 'Siniflər', ico: 'fa-chalkboard', bg: '#F0F9FF', fg: '#0284C7' },
        { needle: '/grading/final', url: findLink('/grading/final', origin + '/panel/academic/operations/grading/final'), label: 'Yekun Qiymət', ico: 'fa-award', bg: '#FFFBEB', fg: '#D97706' },
        { needle: '/academic/clubs', url: findLink('/academic/clubs', origin + '/panel/academic/clubs'), label: 'Dərnək Jurnalı', ico: 'fa-puzzle-piece', bg: '#FDF2F8', fg: '#DB2777' },
        { needle: '/tickets', url: findLink('/tickets', origin + '/panel/tickets'), label: 'Dəstək Biletləri', ico: 'fa-headset', bg: '#FFF1F2', fg: '#E11D48' }
      ];

      var shortcuts = catalog.filter(function(item) {
        if (hrefs.length === 0) return true;
        return hrefs.some(function(h) { return h.toLowerCase().indexOf(item.needle) !== -1; });
      }).slice(0, 9);

      // 2. Scrape Metric Cards (Students, Tickets)
      var studentsCount = '—';
      var ticketsCount = '—';
      try {
        var mCards = dash.querySelectorAll('.metric-card');
        for (var mc = 0; mc < mCards.length; mc++) {
          var lbl = norm((mCards[mc].querySelector('.metric-label') || {}).textContent || '');
          var num = ((mCards[mc].querySelector('.metric-num') || {}).textContent || '').trim();
          if (lbl.indexOf('sagird') !== -1 && num) studentsCount = num;
          if ((lbl.indexOf('bilet') !== -1 || lbl.indexOf('tiket') !== -1 || lbl.indexOf('muraciet') !== -1) && num) ticketsCount = num;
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
          '<div class="idm-jbox">' +
            '<div class="idm-jbox-top">' +
              '<div>' +
                '<div style="font-size:11px;font-weight:700;color:rgba(226,232,240,0.85);">Jurnal Doldurulma Göstəricisi</div>' +
                '<div style="font-size:11px;font-weight:600;color:rgba(148,163,184,0.95);" id="idm-j-cnt">' + esc(jCnt) + '</div>' +
              '</div>' +
              '<div class="idm-jbox-pct" id="idm-j-pct">' + esc(jPct) + '</div>' +
            '</div>' +
            '<div class="idm-jbox-filters">' +
              '<select id="idm-j-sector" class="idm-jselect">' + (webSecSel ? webSecSel.innerHTML : '<option value="">Bütün bölmələr</option>') + '</select>' +
              '<select id="idm-j-class" class="idm-jselect">' + (webClsSel ? webClsSel.innerHTML : '<option value="">Bütün siniflər</option>') + '</select>' +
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
        return '<a href="' + esc(sc.url) + '" class="idm-q-card">' +
          '<div class="idm-q-ico" style="background:' + sc.bg + ' !important;color:' + sc.fg + ' !important;">' +
            '<i class="fas ' + sc.ico + '"></i>' +
          '</div>' +
          '<div class="idm-q-lbl">' + esc(sc.label) + '</div>' +
        '</a>';
      }).join('');

      var eventsHtml = '';
      if (eventsList.length > 0) {
        eventsHtml =
          '<div class="idm-sec-title"><span>Yaxınlaşan Ad Günləri</span></div>' +
          '<div class="idm-list-box">' +
            eventsList.slice(0, 5).map(function(ev) {
              return '<div class="idm-list-row">' +
                '<div class="idm-info-left">' +
                  '<div class="idm-info-ico" style="background:#FFF1F2 !important;color:#E11D48 !important;"><i class="fas fa-birthday-cake"></i></div>' +
                  '<div><div class="idm-info-title">' + esc(ev.name) + '</div><div class="idm-info-sub">Məktəb Kollektivi</div></div>' +
                '</div>' +
                '<span class="idm-pill" style="background:#FFF1F2 !important;color:#BE123C !important;">' + esc(ev.badge) + '</span>' +
              '</div>';
            }).join('') +
          '</div>';
      }

      var primaryCtaUrl = findLink('/statistics/attendance', findLink('/tickets', origin + '/panel/notifications'));
      var primaryCtaLabel = primaryCtaUrl.indexOf('/statistics/attendance') !== -1 ? 'Statistika' : 'Biletlər';

      var rowWrap = document.createElement('div');
      rowWrap.className = 'row';
      rowWrap.id = 'idrak-deputy-home-row';
      var colWrap = document.createElement('div');
      colWrap.className = 'col-12';

      var hub = document.createElement('div');
      hub.id = 'idrak-deputy-home';
      hub.innerHTML =
        '<div class="idm-hero-card">' +
          '<div class="idm-hero-top">' +
            '<div class="idm-badge"><span class="idm-pulse-dot"></span> DİREKTOR MÜAVİNİ</div>' +
            '<a href="' + esc(primaryCtaUrl) + '" class="idm-hero-cta"><i class="fas fa-chart-pie me-1"></i> ' + primaryCtaLabel + '</a>' +
          '</div>' +
          '<h2 class="idm-hero-title">Akademik İdarəetmə Mərkəzi</h2>' +
          '<p class="idm-hero-sub">' + esc(roleStr.trim() || 'Tədris, jurnal nəzarəti, cədvəl və müraciətlər') + '</p>' +
          jBoxHtml +
          '<div class="idm-kpi-grid">' +
            '<a href="' + esc(findLink('/academic/students', origin + '/panel/academic/students')) + '" class="idm-kpi-box">' +
              '<div class="idm-kpi-val" style="color:#93C5FD !important;">' + esc(studentsCount) + '</div>' +
              '<div class="idm-kpi-lbl">Şagird</div>' +
            '</a>' +
            '<a href="' + esc(findLink('/tickets', origin + '/panel/tickets')) + '" class="idm-kpi-box">' +
              '<div class="idm-kpi-val" style="color:#FCD34D !important;">' + esc(ticketsCount) + '</div>' +
              '<div class="idm-kpi-lbl">Bilet / Müraciət</div>' +
            '</a>' +
            '<a href="' + esc(findLink('/academic/scheduling', origin + '/panel/academic/scheduling')) + '" class="idm-kpi-box">' +
              '<div class="idm-kpi-val" style="color:#6EE7B7 !important;">' + shortcuts.length + '</div>' +
              '<div class="idm-kpi-lbl">Aktiv Bölmə</div>' +
            '</a>' +
          '</div>' +
        '</div>' +

        '<div class="idm-sec-title"><span>Sürətli Keçidlər</span><a href="' + esc(findLink('/academic/scheduling', origin + '/panel/academic/scheduling')) + '" class="idm-sec-link">Cədvəl →</a></div>' +
        '<div class="idm-quick-grid">' + shortcutsHtml + '</div>' +

        eventsHtml;

      colWrap.appendChild(hub);
      rowWrap.appendChild(colWrap);

      var container = dash.querySelector('.container-fluid') || dash;
      container.insertBefore(rowWrap, container.firstChild);

      // Wire Journal Fill Leader Filters <-> Original Web Selects
      var mobSec = document.getElementById('idm-j-sector');
      var mobCls = document.getElementById('idm-j-class');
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
          var mp = document.getElementById('idm-j-pct');
          var mc = document.getElementById('idm-j-cnt');
          if (mp) mp.textContent = webPctEl.textContent;
          if (mc && webCntEl) mc.textContent = webCntEl.textContent;
        }).observe(webPctEl, { childList: true, characterData: true, subtree: true });
      }

      return true;
    } catch (err) {
      console.warn('[IDRAK-MOBILE] Deputy Director Home Hub error:', err);
      return false;
    }
  }

  if (!tryInitDeputyHome()) {
    var tmr = setInterval(function() {
      if (tryInitDeputyHome() || attempts >= maxAttempts) {
        clearInterval(tmr);
      }
    }, 120);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', tryInitDeputyHome);
    }
    window.addEventListener('load', tryInitDeputyHome);
  }
})();
`;
