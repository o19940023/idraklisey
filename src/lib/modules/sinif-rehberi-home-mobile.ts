/**
 * ============================================================================
 * 2026-2027 FLAGSHIP SİNİF RƏHBƏRİ (HOMEROOM ADVISOR) MOBILE HOME HUB
 * Target roles: Sinif Rəhbəri, Sinif Rəhbəri Koordinatoru
 * Page: /panel (dashboard only)
 *
 * 100% Mobile-Only — zero changes to Laravel backend, API, or database.
 * Scrapes live DOM widgets ($myClass, $nextLesson, $missingReports, Birthdays)
 * and renders only permitted sidebar shortcuts (Cədvəl, Qeydlər, Tapşırıqlar,
 * Yekun Qiymət, Davamiyyət Statistikası, Dərnəklər, Dəstək Biletləri).
 * ============================================================================
 */

export const SINIF_REHBERI_HOME_MOBILE_CSS = `
  /* =========================================================
     SİNİF RƏHBƏRİ ROLE CUSTOM MOBILE HOME HUB
     ========================================================= */
  .idrak-sinif-home-active .dash-hero-banner,
  .idrak-sinif-home-active > .container-fluid > .row:not(#idrak-sinif-home-row),
  .idrak-sinif-home-active .page-content > .container-fluid > .row:not(#idrak-sinif-home-row),
  .idrak-sinif-home-active .pr-hero-card,
  .idrak-sinif-home-active #idrak-staff-mobile-hub,
  .idrak-sinif-home-active #idrak-teacher-home-row,
  .idrak-sinif-home-active #idrak-hr-home-row,
  .idrak-sinif-home-active #idrak-it-home-row {
    display: none !important;
  }

  #idrak-sinif-home-row#idrak-sinif-home-row,
  #idrak-sinif-home-row {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  #idrak-sinif-home {
    display: flex !important;
    flex-direction: column !important;
    gap: 13px !important;
    margin: 4px 0 34px 0 !important;
    padding: 0 2px !important;
  }

  /* Section Title */
  .isr-sec-title {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-left: 9px !important;
    border-left: 3.5px solid #4F46E5 !important;
    margin: 4px 0 -4px 0 !important;
  }

  .isr-sec-title span {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.45px !important;
  }

  .isr-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #4F46E5 !important;
    text-decoration: none !important;
  }

  /* ── 1. HOMEROOM EXECUTIVE HERO CARD ── */
  .isr-hero-card {
    background: linear-gradient(135deg, #081028 0%, #172554 55%, #312E81 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 10px 28px rgba(15, 23, 42, 0.28) !important;
    position: relative !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 11px !important;
  }

  .isr-hero-card::after {
    content: '' !important;
    position: absolute !important;
    top: -36px !important;
    right: -36px !important;
    width: 145px !important;
    height: 145px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(129, 140, 248, 0.35) 0%, transparent 70%) !important;
    pointer-events: none !important;
  }

  .isr-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .isr-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    background: rgba(129, 140, 248, 0.2) !important;
    border: 1px solid rgba(165, 180, 252, 0.45) !important;
    color: #E0E7FF !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    letter-spacing: 0.3px !important;
    text-transform: uppercase !important;
  }

  .isr-pulse-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    background: #34D399 !important;
    box-shadow: 0 0 8px #34D399 !important;
  }

  .isr-hero-cta {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: #FFFFFF !important;
    color: #1E1B4B !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    padding: 6px 11px !important;
    border-radius: 11px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18) !important;
  }

  .isr-hero-cta:active {
    transform: scale(0.97) !important;
  }

  .isr-hero-title {
    font-size: 17.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.25 !important;
    letter-spacing: -0.3px !important;
  }

  .isr-hero-sub {
    font-size: 11.5px !important;
    color: rgba(226, 232, 240, 0.84) !important;
    margin: -5px 0 0 0 !important;
    line-height: 1.35 !important;
  }

  /* 3 KPI Strip inside Hero */
  .isr-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 7px !important;
  }

  .isr-kpi-box {
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 13px !important;
    padding: 8px 6px !important;
    text-align: center !important;
    text-decoration: none !important;
    color: #FFFFFF !important;
  }

  .isr-kpi-val {
    font-size: 17px !important;
    font-weight: 800 !important;
    line-height: 1.15 !important;
    color: #FFFFFF !important;
  }

  .isr-kpi-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.78) !important;
    margin-top: 2px !important;
  }

  /* ── 2. QUICK ACTIONS GRID ── */
  .isr-quick-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
  }

  .isr-q-card {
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

  .isr-q-card:active {
    transform: scale(0.97) !important;
    background: #F8FAFC !important;
  }

  .isr-q-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
  }

  .isr-q-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    text-align: center !important;
    line-height: 1.2 !important;
  }

  /* ── 3. HOMEROOM CLASS & NEXT LESSON / REPORTS CARDS ── */
  .isr-info-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 17px !important;
    padding: 13px 14px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    text-decoration: none !important;
    color: inherit !important;
  }

  .isr-info-left {
    display: flex !important;
    align-items: center !important;
    gap: 11px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .isr-info-ico {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    flex-shrink: 0 !important;
  }

  .isr-info-title {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .isr-info-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .isr-pill {
    padding: 4px 9px !important;
    border-radius: 999px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .isr-list-box {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 17px !important;
    overflow: hidden !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
  }

  .isr-list-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    padding: 11px 13px !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }

  .isr-list-row:last-child {
    border-bottom: none !important;
  }

  .isr-row-btn {
    border: none !important;
    background: #EEF2FF !important;
    color: #4F46E5 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 6px 10px !important;
    border-radius: 9px !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }
`;

export const SINIF_REHBERI_HOME_MOBILE_JS = `
(function() {
  var attempts = 0;
  var maxAttempts = 35;

  try {
    if (!document.getElementById('idrak-sinif-home-style')) {
      var srStyle = document.createElement('style');
      srStyle.id = 'idrak-sinif-home-style';
      srStyle.textContent = ${JSON.stringify(SINIF_REHBERI_HOME_MOBILE_CSS)};
      (document.head || document.documentElement).appendChild(srStyle);
    }
  } catch (se) {}

  function tryInitSinifHome() {
    attempts++;
    try {
      if (document.getElementById('idrak-sinif-home')) return true;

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

      var isSinifRole = (
        roleTxt.indexOf('sinif r') !== -1 ||
        roleTxt.indexOf('sinif rehber') !== -1 ||
        roleTxt.indexOf('homeroom') !== -1 ||
        roleTxt.indexOf('class advisor') !== -1
      );

      var isExcluded = (
        document.body.classList.contains('idrak-erh-active') ||
        !!document.getElementById('idrak-erh-root') ||
        roleTxt.indexOf('koordinator') !== -1 ||
        roleTxt.indexOf('super') !== -1 ||
        roleTxt.indexOf('hr') !== -1 ||
        roleTxt.indexOf('insan resurs') !== -1 ||
        roleTxt.indexOf('qebul') !== -1 ||
        roleTxt.indexOf('valideyn') !== -1 ||
        roleTxt.indexOf('parent') !== -1 ||
        roleTxt.indexOf('sagird') !== -1 ||
        roleTxt.indexOf('student') !== -1 ||
        roleTxt.indexOf('innovativ') !== -1 ||
        roleTxt.indexOf('ittd') !== -1
      );

      if (!isSinifRole || isExcluded) return false;

      var dash = document.querySelector('.dashboard-page') || document.querySelector('.page-content') || document.body;
      if (!dash) return false;

      dash.classList.add('idrak-sinif-home-active');
      dash.classList.remove('idrak-teacher-home-active');
      var oldTeacher = document.getElementById('idrak-teacher-home-row');
      if (oldTeacher && oldTeacher.parentNode) oldTeacher.parentNode.removeChild(oldTeacher);

      var origin = window.location.origin;
      var esc = function(s) {
        return String(s == null ? '' : s)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      };

      // 1. Scrape sidebar permitted links so we ONLY show real authorized shortcuts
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

      var URLS = {
        schedule: findLink('/academic/scheduling', origin + '/panel/academic/scheduling'),
        notes: findLink('/academic/notes', origin + '/panel/academic/notes'),
        assignments: findLink('/operations/assignments', origin + '/panel/academic/operations/assignments'),
        grading: findLink('/grading/final', origin + '/panel/academic/operations/grading/final'),
        attendanceStats: findLink('/statistics/attendance', origin + '/panel/statistics/attendance'),
        clubs: findLink('/academic/clubs', origin + '/panel/academic/clubs'),
        tickets: findLink('/tickets', origin + '/panel/tickets'),
        classes: findLink('/academic/classes', '')
      };

      // 2. Scrape Homeroom ($myClass) widget if present
      var homeroomData = null;
      try {
        var allCards = dash.querySelectorAll('.card');
        for (var c = 0; c < allCards.length; c++) {
          var card = allCards[c];
          var h5 = card.querySelector('h5');
          var countEl = card.querySelector('.text-danger');
          var linkEl = card.querySelector('a[href*="students"]');
          if (h5 && countEl && linkEl) {
            homeroomData = {
              title: h5.textContent.replace(/\\s+/g, ' ').trim(),
              absences: countEl.textContent.replace(/\\s+/g, ' ').trim() || '0',
              link: linkEl.getAttribute('href') || URLS.attendanceStats
            };
            break;
          }
        }
      } catch (he) {}

      // 3. Scrape Next Lesson (.card.bg-info) if present
      var nextLesson = null;
      try {
        var infoCard = dash.querySelector('.card.bg-info');
        if (infoCard) {
          var h3 = infoCard.querySelector('h3');
          var p = infoCard.querySelector('p');
          if (h3 && h3.textContent.trim()) {
            nextLesson = {
              title: h3.textContent.replace(/\\s+/g, ' ').trim(),
              meta: p ? p.textContent.replace(/\\s+/g, ' ').trim() : ''
            };
          }
        }
      } catch (ne) {}

      // 4. Scrape Pending Reports (.card.border-warning)
      var pendingReports = [];
      try {
        var warnCard = dash.querySelector('.card.border-warning');
        if (warnCard) {
          var lis = warnCard.querySelectorAll('li.list-group-item');
          for (var li = 0; li < lis.length; li++) {
            var st = lis[li].querySelector('strong');
            var sm = lis[li].querySelector('.small, small');
            var btn = lis[li].querySelector('button, a');
            if (st) {
              pendingReports.push({
                cls: st.textContent.trim(),
                desc: sm ? sm.textContent.trim() : 'Rəy yazılmayıb',
                btn: btn
              });
            }
          }
        }
      } catch (pe) {}

      // 5. Scrape Birthdays / Events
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

      // 6. Build Quick Shortcuts (filtered by real permissions in #side-menu when available)
      var catalog = [
        { needle: '/academic/scheduling', url: URLS.schedule, label: 'Dərs Cədvəli', ico: 'fa-calendar-alt', bg: '#EEF2FF', fg: '#4F46E5' },
        { needle: '/academic/notes', url: URLS.notes, label: 'Akademik Qeydlər', ico: 'fa-sticky-note', bg: '#FFF7ED', fg: '#EA580C' },
        { needle: '/operations/assignments', url: URLS.assignments, label: 'Tapşırıqlar', ico: 'fa-tasks', bg: '#F5F3FF', fg: '#7C3AED' },
        { needle: '/grading/final', url: URLS.grading, label: 'Yekun Qiymət', ico: 'fa-award', bg: '#ECFDF5', fg: '#059669' },
        { needle: '/statistics/attendance', url: URLS.attendanceStats, label: 'Davamiyyət', ico: 'fa-chart-bar', bg: '#EFF6FF', fg: '#2563EB' },
        { needle: '/academic/clubs', url: URLS.clubs, label: 'Dərnəklər', ico: 'fa-puzzle-piece', bg: '#FDF2F8', fg: '#DB2777' },
        { needle: '/tickets', url: URLS.tickets, label: 'Biletlər', ico: 'fa-headset', bg: '#FFF1F2', fg: '#E11D48' }
      ];
      if (URLS.classes) {
        catalog.push({ needle: '/academic/classes', url: URLS.classes, label: 'Siniflər', ico: 'fa-chalkboard', bg: '#ECFEFF', fg: '#0891B2' });
      }

      var shortcuts = catalog.filter(function(item) {
        if (hrefs.length === 0) return true;
        return hrefs.some(function(h) { return h.toLowerCase().indexOf(item.needle) !== -1; });
      }).slice(0, 6);

      var isCoord = roleTxt.indexOf('koordinator') !== -1;
      var heroTitle = homeroomData ? homeroomData.title : (isCoord ? 'Sinif Rəhbərləri Koordinatoru' : 'Sinif Rəhbərliyi Mərkəzi');
      var heroSub = nextLesson
        ? ('Növbəti dərs: ' + nextLesson.title + (nextLesson.meta ? ' (' + nextLesson.meta + ')' : ''))
        : 'Sinif davamiyyəti, akademik qeydlər, tapşırıqlar və yekun qiymətləndirmə';

      var shortcutsHtml = shortcuts.map(function(sc) {
        return '<a href="' + esc(sc.url) + '" class="isr-q-card">' +
          '<div class="isr-q-ico" style="background:' + sc.bg + ' !important;color:' + sc.fg + ' !important;">' +
            '<i class="fas ' + sc.ico + '"></i>' +
          '</div>' +
          '<div class="isr-q-lbl">' + esc(sc.label) + '</div>' +
        '</a>';
      }).join('');

      var reportsHtml = '';
      if (pendingReports.length > 0) {
        reportsHtml =
          '<div class="isr-sec-title"><span>Gözləyən Hesabatlar</span></div>' +
          '<div class="isr-list-box" id="isr-reports-box">' +
            pendingReports.slice(0, 6).map(function(rep, idx) {
              return '<div class="isr-list-row">' +
                '<div>' +
                  '<div class="isr-info-title">' + esc(rep.cls) + '</div>' +
                  '<div class="isr-info-sub">' + esc(rep.desc) + '</div>' +
                '</div>' +
                '<button type="button" class="isr-row-btn" data-rep-idx="' + idx + '">Bax</button>' +
              '</div>';
            }).join('') +
          '</div>';
      }

      var eventsHtml = '';
      if (eventsList.length > 0) {
        eventsHtml =
          '<div class="isr-sec-title"><span>Yaxınlaşan Ad Günləri</span></div>' +
          '<div class="isr-list-box">' +
            eventsList.slice(0, 5).map(function(ev) {
              return '<div class="isr-list-row">' +
                '<div class="isr-info-left">' +
                  '<div class="isr-info-ico" style="background:#FFF1F2 !important;color:#E11D48 !important;"><i class="fas fa-birthday-cake"></i></div>' +
                  '<div><div class="isr-info-title">' + esc(ev.name) + '</div><div class="isr-info-sub">Məktəb Kollektivi</div></div>' +
                '</div>' +
                '<span class="isr-pill" style="background:#FFF1F2 !important;color:#BE123C !important;">' + esc(ev.badge) + '</span>' +
              '</div>';
            }).join('') +
          '</div>';
      }

      var rowWrap = document.createElement('div');
      rowWrap.className = 'row';
      rowWrap.id = 'idrak-sinif-home-row';
      var colWrap = document.createElement('div');
      colWrap.className = 'col-12';

      var hub = document.createElement('div');
      hub.id = 'idrak-sinif-home';
      hub.innerHTML =
        '<div class="isr-hero-card">' +
          '<div class="isr-hero-top">' +
            '<div class="isr-badge"><span class="isr-pulse-dot"></span> ' + (isCoord ? 'KOORDİNATOR' : 'SİNİF RƏHBƏRİ') + '</div>' +
            '<a href="' + esc(homeroomData ? homeroomData.link : URLS.attendanceStats) + '" class="isr-hero-cta">' +
              '<i class="fas fa-chart-line me-1"></i> ' + (homeroomData ? 'Sinif Siyahısı' : 'Davamiyyət') +
            '</a>' +
          '</div>' +
          '<h2 class="isr-hero-title">' + esc(heroTitle) + '</h2>' +
          '<p class="isr-hero-sub">' + esc(heroSub) + '</p>' +
          '<div class="isr-kpi-grid">' +
            '<a href="' + esc(URLS.attendanceStats) + '" class="isr-kpi-box">' +
              '<div class="isr-kpi-val" style="color:#FCA5A5 !important;">' + esc(homeroomData ? homeroomData.absences : '—') + '</div>' +
              '<div class="isr-kpi-lbl">Bugün Qayıb</div>' +
            '</a>' +
            '<a href="' + esc(URLS.notes) + '" class="isr-kpi-box">' +
              '<div class="isr-kpi-val" style="color:#FCD34D !important;">' + pendingReports.length + '</div>' +
              '<div class="isr-kpi-lbl">Gözləyən Rəy</div>' +
            '</a>' +
            '<a href="' + esc(URLS.tickets) + '" class="isr-kpi-box">' +
              '<div class="isr-kpi-val" style="color:#6EE7B7 !important;">' + shortcuts.length + '</div>' +
              '<div class="isr-kpi-lbl">Aktiv Bölmə</div>' +
            '</a>' +
          '</div>' +
        '</div>' +

        '<div class="isr-sec-title"><span>Sürətli Keçidlər</span><a href="' + esc(URLS.schedule) + '" class="isr-sec-link">Dərs Cədvəli →</a></div>' +
        '<div class="isr-quick-grid">' + shortcutsHtml + '</div>' +

        (homeroomData
          ? '<a href="' + esc(homeroomData.link) + '" class="isr-info-card">' +
              '<div class="isr-info-left">' +
                '<div class="isr-info-ico" style="background:#EEF2FF !important;color:#4F46E5 !important;"><i class="fas fa-users"></i></div>' +
                '<div>' +
                  '<div class="isr-info-title">' + esc(homeroomData.title) + '</div>' +
                  '<div class="isr-info-sub">Sinif şagird siyahısı və davamiyyət nəzarəti</div>' +
                '</div>' +
              '</div>' +
              '<span class="isr-pill" style="background:#FEF2F2 !important;color:#DC2626 !important;">' + esc(homeroomData.absences) + ' qayıb</span>' +
            '</a>'
          : '') +

        reportsHtml +
        eventsHtml;

      colWrap.appendChild(hub);
      rowWrap.appendChild(colWrap);

      var container = dash.querySelector('.container-fluid') || dash;
      container.insertBefore(rowWrap, container.firstChild);

      // Bind pending report buttons to original DOM buttons
      hub.querySelectorAll('.isr-row-btn[data-rep-idx]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var idx = parseInt(btn.getAttribute('data-rep-idx') || '-1', 10);
          if (pendingReports[idx] && pendingReports[idx].btn) {
            pendingReports[idx].btn.click();
          }
        });
      });

      return true;
    } catch (err) {
      console.warn('[IDRAK-MOBILE] Sinif Rehberi Home Hub error:', err);
      return false;
    }
  }

  if (!tryInitSinifHome()) {
    var tmr = setInterval(function() {
      if (tryInitSinifHome() || attempts >= maxAttempts) {
        clearInterval(tmr);
      }
    }, 120);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', tryInitSinifHome);
    }
    window.addEventListener('load', tryInitSinifHome);
  }
})();
`;
