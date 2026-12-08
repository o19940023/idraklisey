/**
 * ============================================================================
 * 2026-2027 PREMIUM MÜƏLLİM (TEACHER) ROLE HOME HUB (100% Mobile-Only)
 * Target role: Müəllim / Teacher / Fənn Müəllimi
 * Page: /panel (dashboard only)
 *
 * Zero changes on the Laravel server — scrapes real live DOM data and
 * links seamlessly to all existing teacher operations:
 *   - Növbəti Dərs (Class, Subject, Room, TimeSlot)
 *   - Sürətli Keçidlər (Dərs Cədvəli, Elektron Jurnal, Ev Tapşırıqları,
 *     Akademik Qeydlər, Qiymətləndirmə, Dərnəklər)
 *   - 4 Əsas Göstərici (Bugünkü Dərslər, Jurnal İcrası %, Tapşırıqlar, Sinif Qayıbları)
 *   - Gözləyən Rəylər & Qeydlər (Missing Reports)
 *   - Məktəb Hadisələri & Kolleqaların Yaxınlaşan Ad Günləri
 * ============================================================================
 */

export const TEACHER_HOME_MOBILE_CSS = `
  /* =========================================================
     MÜƏLLİM ROLE CUSTOM MOBILE HOME HUB (Teacher role only)
     ========================================================= */
  .dashboard-page.idrak-teacher-home-active > .container-fluid > .dash-hero-banner,
  .dashboard-page.idrak-teacher-home-active > .container-fluid > .row:not(#idrak-teacher-home-row),
  .dashboard-page.idrak-teacher-home-active .row:not(#idrak-teacher-home-row),
  .dashboard-page.idrak-teacher-home-active .pr-hero-card,
  .dashboard-page.idrak-teacher-home-active #idrak-staff-mobile-hub,
  .dashboard-page.idrak-teacher-home-active #idrak-hr-home-row {
    display: none !important;
  }

  #idrak-teacher-home-row#idrak-teacher-home-row,
  #idrak-teacher-home-row {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  #idrak-teacher-home {
    display: flex !important;
    flex-direction: column !important;
    gap: 13px !important;
    margin: 2px 0 20px !important;
  }

  /* Section Title */
  .it-sec-title {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-left: 9px !important;
    border-left: 3.5px solid #2563EB !important;
    margin: 4px 0 -4px 0 !important;
  }

  .it-sec-title span {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.4px !important;
  }

  .it-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #2563EB !important;
    text-decoration: none !important;
  }

  /* ── 1. HERO NEXT LESSON CARD ── */
  .it-next-card {
    background: linear-gradient(135deg, #0A1128 0%, #102354 55%, #1D4ED8 100%) !important;
    border-radius: 22px !important;
    padding: 16px 16px 14px 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 10px 28px rgba(16, 35, 84, 0.28) !important;
    position: relative !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .it-next-card::after {
    content: '' !important;
    position: absolute !important;
    right: -25px !important;
    bottom: -25px !important;
    width: 120px !important;
    height: 120px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(96, 165, 250, 0.25) 0%, transparent 70%) !important;
    pointer-events: none !important;
  }

  .it-next-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .it-next-tag {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.14) !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    border-radius: 999px !important;
    padding: 3.5px 10px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #93C5FD !important;
  }

  .it-next-tag .it-pulse-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    background: #34D399 !important;
    box-shadow: 0 0 8px #34D399 !important;
    animation: itPulse 1.8s infinite ease-in-out !important;
  }

  @keyframes itPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.4); opacity: 0.6; }
  }

  .it-next-subject {
    font-size: 19px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.25 !important;
    margin: 2px 0 0 0 !important;
  }

  .it-next-details {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    flex-wrap: wrap !important;
    font-size: 12px !important;
    color: #E2E8F0 !important;
  }

  .it-detail-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: rgba(0, 0, 0, 0.22) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 8px !important;
    padding: 3px 8px !important;
    font-weight: 700 !important;
  }

  .it-detail-pill i {
    color: #60A5FA !important;
    font-size: 11px !important;
  }

  .it-next-actions {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin-top: 4px !important;
  }

  .it-btn-open-journal {
    flex: 1 !important;
    height: 38px !important;
    background: #FFFFFF !important;
    border-radius: 12px !important;
    color: #0F172A !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    text-decoration: none !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
    transition: transform 0.12s ease !important;
  }

  .it-btn-open-journal:active {
    transform: scale(0.97) !important;
  }

  .it-btn-open-journal i {
    color: #2563EB !important;
  }

  .it-btn-schedule-icon {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.15) !important;
    border: 1px solid rgba(255, 255, 255, 0.25) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    text-decoration: none !important;
  }

  /* ── 2. QUICK SHORTCUTS GRID (2x3) ── */
  .it-shortcuts-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 9px !important;
  }

  .it-sc-btn {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 18px !important;
    padding: 12px 11px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.035) !important;
    transition: transform 0.12s ease !important;
  }

  .it-sc-btn:active {
    transform: scale(0.97) !important;
  }

  .it-sc-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    flex-shrink: 0 !important;
  }

  .it-sc-txt {
    min-width: 0 !important;
    flex: 1 !important;
  }

  .it-sc-lbl {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  .it-sc-sub {
    font-size: 10px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* ── 3. CORE TEACHER KPIS (4-Grid) ── */
  .it-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 9px !important;
  }

  .it-kpi-card {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    border-radius: 18px !important;
    padding: 13px 12px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.035) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    text-decoration: none !important;
    position: relative !important;
    overflow: hidden !important;
  }

  .it-kpi-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }

  .it-kpi-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  .it-kpi-ico {
    width: 28px !important;
    height: 28px !important;
    border-radius: 9px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12.5px !important;
  }

  .it-kpi-num {
    font-size: 22px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    line-height: 1 !important;
  }

  .it-kpi-pills {
    display: flex !important;
    align-items: center !important;
    gap: 5px !important;
    flex-wrap: wrap !important;
  }

  .it-pill {
    padding: 2.5px 7px !important;
    border-radius: 7px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
  }

  /* ── 4. PENDING REPORTS & HOMEROOM CARDS ── */
  .it-card-box {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.035) !important;
    padding: 14px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .it-card-box-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }

  .it-box-title {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
  }

  .it-report-item {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 10px 11px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 12px !important;
    gap: 8px !important;
  }

  .it-report-info {
    min-width: 0 !important;
    flex: 1 !important;
  }

  .it-report-class {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .it-report-sub {
    font-size: 11px !important;
    color: #D97706 !important;
    font-weight: 700 !important;
    margin-top: 2px !important;
  }

  .it-btn-write-report {
    padding: 6px 12px !important;
    border-radius: 9px !important;
    background: #FEF3C7 !important;
    border: 1px solid #FDE68A !important;
    color: #B45309 !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  /* ── 5. RECENT EVENTS & BIRTHDAYS ── */
  .it-events-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .it-event-item {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 8px 10px !important;
    border-radius: 12px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
  }

  .it-event-avatar {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    flex-shrink: 0 !important;
  }

  .it-event-titles {
    min-width: 0 !important;
    flex: 1 !important;
  }

  .it-event-name {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .it-event-sub {
    font-size: 10.5px !important;
    color: #64748B !important;
  }

  .it-event-badge {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    background: #ECFDF5 !important;
    color: #059669 !important;
    border: 1px solid #A7F3D0 !important;
    white-space: nowrap !important;
  }
`;

export const TEACHER_HOME_MOBILE_JS = `
(function () {
  var attempts = 0;
  var maxAttempts = 35;

  try {
    if (!document.getElementById('idrak-teacher-home-style')) {
      var tStyle = document.createElement('style');
      tStyle.id = 'idrak-teacher-home-style';
      tStyle.textContent = ${JSON.stringify(TEACHER_HOME_MOBILE_CSS)};
      (document.head || document.documentElement).appendChild(tStyle);
    }
  } catch (se) {}

  function tryInitTeacherHome() {
    attempts++;
    try {
      if (document.getElementById('idrak-teacher-home')) return true;
      if (
        document.body.classList.contains('idrak-erh-active') ||
        document.getElementById('idrak-erh-root') ||
        document.getElementById('idrak-psy-home') ||
        document.getElementById('idrak-hr-home-row') ||
        document.getElementById('idrak-it-home-row') ||
        document.getElementById('idrak-dir-home-row')
      ) return true;

      var dash = document.querySelector('.dashboard-page') || document.querySelector('.page-content');
      if (!dash) return false;

      var roleEl = document.querySelector('#page-topbar .badge, .dropdown-menu .badge, #page-header-user-dropdown small, .vertical-menu small, .user-name-text small');
      var breadcrumbEl = document.querySelector('.breadcrumb-item.active, .page-title-right');
      var roleTxt = (window.__IDRAK_USER_ROLE || (roleEl ? roleEl.textContent : '') || (breadcrumbEl ? breadcrumbEl.textContent : '') || '').trim().toLowerCase();
      if (!roleTxt && window.IDRAK_USER && window.IDRAK_USER.role) {
        roleTxt = String(window.IDRAK_USER.role).toLowerCase();
      }

    // Check if role is Teacher
    var isTeacherRole = (
      roleTxt.indexOf('müəllim') !== -1 ||
      roleTxt.indexOf('muellim') !== -1 ||
      roleTxt.indexOf('teacher') !== -1 ||
      roleTxt.indexOf('pedaqoq') !== -1
    );

    // Also check if teacher panel widget is in the DOM safely without invalid CSS selectors
    var hasTeacherWidget = false;
    try {
      var bodyHtml = document.body ? document.body.innerHTML : '';
      var hasAttendanceLink = !!document.querySelector('a[href*="/operations/attendance"]');
      var hasScheduleLink = !!document.querySelector('a[href*="/academic/scheduling"], a[href*="/teachers/classes"]');
      var hasEmpLink = !!document.querySelector('a[href*="/employee/employees"]');
      var hasHeading = bodyHtml.indexOf('MÜƏLLİM PANELİ') !== -1 || bodyHtml.indexOf('teacher_panel') !== -1;
      hasTeacherWidget = (hasAttendanceLink && hasScheduleLink && !hasEmpLink) || hasHeading;
    } catch (we) {}

    // Strict exclusion of other distinct roles (fold Azerbaijani ə/ı/ş/ç/ğ/ö/ü)
    var roleNorm = roleTxt
      .replace(/ə/g, 'e')
      .replace(/ı/g, 'i')
      .replace(/ş/g, 's')
      .replace(/ç/g, 'c')
      .replace(/ğ/g, 'g')
      .replace(/ö/g, 'o')
      .replace(/ü/g, 'u');
    try { roleNorm = roleNorm.normalize('NFD').replace(/[\\u0300-\\u036f]/g, ''); } catch (ne) {}
    var isExcluded = (
      roleNorm.indexOf('innovativ') !== -1 ||
      roleNorm.indexOf('texnologiya') !== -1 ||
      roleNorm.indexOf('ittd') !== -1 ||
      roleNorm.indexOf('texniki d') !== -1 ||
      roleNorm.indexOf('sinif r') !== -1 ||
      roleNorm.indexOf('sinif rehber') !== -1 ||
      roleNorm.indexOf('homeroom') !== -1 ||
      roleNorm.indexOf('muavin') !== -1 ||
      roleNorm.indexOf('direktor') !== -1 ||
      roleNorm.indexOf('director') !== -1 ||
      roleNorm.indexOf('xezinedar') !== -1 ||
      roleNorm.indexOf('muhasib') !== -1 ||
      roleNorm.indexOf('kassir') !== -1 ||
      roleNorm.indexOf('kitabxana') !== -1 ||
      roleNorm.indexOf('metodbirlesme') !== -1 ||
      roleNorm.indexOf('nezaretci') !== -1 ||
      roleNorm.indexOf('super') !== -1 ||
      roleNorm.indexOf('hr') !== -1 ||
      roleNorm.indexOf('insan resurs') !== -1 ||
      roleNorm.indexOf('qebul') !== -1 ||
      roleNorm.indexOf('valideyn') !== -1 ||
      roleNorm.indexOf('parent') !== -1 ||
      roleNorm.indexOf('sagird') !== -1 ||
      roleNorm.indexOf('student') !== -1 ||
      roleNorm.indexOf('psixoloq') !== -1 ||
      roleNorm.indexOf('psixolog') !== -1 ||
      roleNorm.indexOf('psycholog') !== -1 ||
      roleNorm.indexOf('tibb') !== -1 ||
      roleNorm.indexOf('keyfiyyet') !== -1 ||
      roleNorm.indexOf('departament') !== -1 ||
      roleNorm.indexOf('usaq birliy') !== -1 ||
      roleNorm.indexOf('koordinator') !== -1 ||
      roleNorm.indexOf('iqtisadi') !== -1 ||
      roleNorm.indexOf('meslehetci') !== -1
    );

    if ((!isTeacherRole && !hasTeacherWidget) || isExcluded) return false;

    dash.classList.add('idrak-teacher-home-active');

    var origin = window.location.origin;
    var URLS = {
      schedule: origin + '/panel/academic/scheduling',
      journal: origin + '/panel/academic/operations/attendance',
      assignments: origin + '/panel/academic/operations/assignments',
      notes: origin + '/panel/academic/notes',
      grading: origin + '/panel/academic/operations/grading/final',
      clubs: origin + '/panel/clubs-catalog',
      students: origin + '/panel/academic/students'
    };

    // Scrape Next Lesson Data from web DOM
    var nextLessonData = {
      exists: false,
      title: 'Bugünkü bütün dərslər tamamlandı',
      subject: '',
      className: '',
      timeSlot: '',
      room: '',
      isFinished: true
    };

    try {
      var nextCard = dash.querySelector('.card.bg-info');
      if (nextCard) {
        var h3 = nextCard.querySelector('h3');
        var p = nextCard.querySelector('p');
        if (h3 && h3.textContent.trim()) {
          var titleParts = h3.textContent.trim().split('-');
          nextLessonData.className = titleParts[0] ? titleParts[0].trim() : '';
          nextLessonData.subject = titleParts[1] ? titleParts[1].trim() : (titleParts[0] || '');
          nextLessonData.title = h3.textContent.trim();
          nextLessonData.exists = true;
          nextLessonData.isFinished = false;

          if (p) {
            nextLessonData.timeSlot = p.textContent.replace(/\\s+/g, ' ').trim();
          }
        }
      }
    } catch (e) {}

    // Scrape Pending Reports (safe without :has)
    var pendingReports = [];
    try {
      var missingCard = dash.querySelector('.card.border-warning');
      if (!missingCard) {
        var clipIcon = dash.querySelector('.fa-clipboard-list');
        if (clipIcon && clipIcon.closest) missingCard = clipIcon.closest('.card');
      }
      if (missingCard) {
        var items = missingCard.querySelectorAll('li.list-group-item');
        items.forEach(function (li) {
          var str = li.querySelector('strong');
          var small = li.querySelector('.small, small');
          var btn = li.querySelector('button');
          if (str) {
            pendingReports.push({
              className: str.textContent.trim(),
              desc: small ? small.textContent.trim() : 'Rəy yazılmayıb',
              btn: btn
            });
          }
        });
      }
    } catch (e) {}

    // Scrape Homeroom Class (safe without :has)
    var homeroomData = null;
    try {
      var hrCard = null;
      var lightCards = dash.querySelectorAll('.card.bg-light');
      for (var lc = 0; lc < lightCards.length; lc++) {
        if (lightCards[lc].querySelector('.text-primary')) { hrCard = lightCards[lc]; break; }
      }
      if (hrCard) {
        var h5 = hrCard.querySelector('h5');
        var countEl = hrCard.querySelector('.text-danger');
        var linkEl = hrCard.querySelector('a');
        if (h5) {
          homeroomData = {
            title: h5.textContent.trim(),
            absences: countEl ? countEl.textContent.trim() : '0',
            link: linkEl ? linkEl.getAttribute('href') : URLS.students
          };
        }
      }
    } catch (e) {}

    // Scrape Upcoming Birthdays / Events
    var eventsList = [];
    try {
      var bCards = dash.querySelectorAll('.card');
      bCards.forEach(function (c) {
        var hdr = (c.querySelector('.card-header, .card-title, h5, h6') || {}).textContent || '';
        if (/ad\\s*gün|ad\\s*gun|birthday|təqvim|elan/i.test(hdr)) {
          var rows = c.querySelectorAll('.list-group-item, tr, .d-flex.align-items-center');
          rows.forEach(function (r) {
            var nameEl = r.querySelector('strong, b, h6, .fw-bold, a');
            var badgeEl = r.querySelector('.badge, small, .text-muted');
            if (nameEl) {
              var nText = nameEl.textContent.trim();
              if (nText && !/tapılmadı|yoxdur/i.test(nText)) {
                eventsList.push({
                  name: nText,
                  sub: 'Məktəb Kollektivi',
                  badge: badgeEl ? badgeEl.textContent.trim() : 'Yaxında'
                });
              }
            }
          });
        }
      });
    } catch (e) {}

    // Build Hero Card HTML
    var heroCardHtml = '';
    if (nextLessonData.exists && !nextLessonData.isFinished) {
      heroCardHtml =
        '<div class="it-next-card">' +
          '<div class="it-next-top">' +
            '<div class="it-next-tag"><span class="it-pulse-dot"></span> Növbəti Dərs</div>' +
            '<span style="font-size:11.5px; opacity:0.85;"><i class="fas fa-calendar-day me-1"></i> Bugünkü Dərs</span>' +
          '</div>' +
          '<h2 class="it-next-subject">' + nextLessonData.className + ' — ' + nextLessonData.subject + '</h2>' +
          '<div class="it-next-details">' +
            (nextLessonData.timeSlot ? '<span class="it-detail-pill"><i class="far fa-clock"></i> ' + nextLessonData.timeSlot + '</span>' : '') +
          '</div>' +
          '<div class="it-next-actions">' +
            '<a href="' + URLS.journal + '" class="it-btn-open-journal"><i class="fas fa-table"></i> Jurnalı Aç</a>' +
            '<a href="' + URLS.schedule + '" class="it-btn-schedule-icon" title="Cədvələ Bax"><i class="fas fa-calendar-alt"></i></a>' +
          '</div>' +
        '</div>';
    } else {
      heroCardHtml =
        '<div class="it-next-card" style="background:linear-gradient(135deg, #0F172A 0%, #064E3B 60%, #059669 100%) !important;">' +
          '<div class="it-next-top">' +
            '<div class="it-next-tag" style="background:rgba(255,255,255,0.18); color:#6EE7B7;"><i class="fas fa-check-circle"></i> Tamamlandı</div>' +
            '<span style="font-size:11.5px; opacity:0.85;">İdrak Liseyi</span>' +
          '</div>' +
          '<h2 class="it-next-subject">Bugünkü dərslər tamamlandı 🎉</h2>' +
          '<p style="font-size:12px; color:#D1FAE5; margin:0;">Bütün dərslər və jurnallar üzrə qeydlərinizi yoxlaya bilərsiniz.</p>' +
          '<div class="it-next-actions">' +
            '<a href="' + URLS.journal + '" class="it-btn-open-journal"><i class="fas fa-book-open"></i> Jurnala Baxış</a>' +
            '<a href="' + URLS.schedule + '" class="it-btn-schedule-icon"><i class="fas fa-calendar-alt"></i></a>' +
          '</div>' +
        '</div>';
    }

    // Build Pending Reports HTML
    var pendingReportsHtml = '';
    if (pendingReports.length > 0) {
      pendingReportsHtml +=
        '<div class="it-sec-title"><span>Gözləyən Rəylər & Qeydlər</span></div>' +
        '<div class="it-card-box">' +
          '<div class="it-card-box-header">' +
            '<span class="it-box-title"><i class="fas fa-clipboard-list text-warning"></i> Şagird Rəyləri</span>' +
            '<span class="badge bg-warning text-dark">' + pendingReports.length + ' sinif</span>' +
          '</div>';

      pendingReports.forEach(function (rep, rIdx) {
        pendingReportsHtml +=
          '<div class="it-report-item">' +
            '<div class="it-report-info">' +
              '<div class="it-report-class">' + rep.className + '</div>' +
              '<div class="it-report-sub">' + rep.desc + '</div>' +
            '</div>' +
            '<button type="button" class="it-btn-write-report it-rep-proxy" data-idx="' + rIdx + '"><i class="fas fa-pen"></i> Yaz</button>' +
          '</div>';
      });

      pendingReportsHtml += '</div>';
    }

    // Build Homeroom HTML
    var homeroomHtml = '';
    if (homeroomData) {
      homeroomHtml =
        '<div class="it-sec-title"><span>Sinif Rəhbərliyi</span></div>' +
        '<div class="it-card-box">' +
          '<div class="it-card-box-header">' +
            '<span class="it-box-title"><i class="fas fa-chalkboard-teacher text-primary"></i> ' + homeroomData.title + '</span>' +
          '</div>' +
          '<div style="display:flex; align-items:center; justify-content:space-between; background:#FEF2F2; border:1px solid #FECACA; border-radius:12px; padding:10px 12px;">' +
            '<span style="font-size:12.5px; font-weight:700; color:#991B1B;">Bugünkü Qayıb Sayı:</span>' +
            '<span style="font-size:18px; font-weight:900; color:#DC2626;">' + homeroomData.absences + '</span>' +
          '</div>' +
          '<a href="' + homeroomData.link + '" class="it-btn-open-journal" style="background:#EFF6FF; color:#1D4ED8; border:1px solid #BFDBFE;"><i class="fas fa-users"></i> Sinif Şagirdlərinə Baxış</a>' +
        '</div>';
    }

    // Build Recent Events HTML
    var eventsHtml = '';
    if (eventsList.length > 0) {
      eventsHtml =
        '<div class="it-sec-title"><span>Hadisələr & Kolleqalar</span></div>' +
        '<div class="it-card-box">' +
          '<div class="it-events-list">';

      eventsList.slice(0, 4).forEach(function (ev, eIdx) {
        var avBgs = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B'];
        var bg = avBgs[eIdx % avBgs.length];
        var initial = ev.name ? ev.name.charAt(0) : 'M';
        eventsHtml +=
          '<div class="it-event-item">' +
            '<div class="it-event-avatar" style="background:' + bg + ';">' + initial + '</div>' +
            '<div class="it-event-titles">' +
              '<div class="it-event-name">' + ev.name + '</div>' +
              '<div class="it-event-sub">' + ev.sub + '</div>' +
            '</div>' +
            '<span class="it-event-badge">' + ev.badge + '</span>' +
          '</div>';
      });

      eventsHtml += '</div></div>';
    }

    // Create Root Shell
    var rowWrap = document.createElement('div');
    rowWrap.id = 'idrak-teacher-home-row';
    rowWrap.className = 'row';
    var colWrap = document.createElement('div');
    colWrap.className = 'col-12';

    var hub = document.createElement('div');
    hub.id = 'idrak-teacher-home';
    hub.innerHTML =
      // 1. Next Lesson Hero
      heroCardHtml +

      // 2. Quick Shortcuts Grid
      '<div class="it-sec-title"><span>Müəllim Sürətli Keçidlər</span></div>' +
      '<div class="it-shortcuts-grid">' +
        '<a href="' + URLS.schedule + '" class="it-sc-btn">' +
          '<div class="it-sc-ico" style="background:#EFF6FF;color:#2563EB;"><i class="fas fa-calendar-alt"></i></div>' +
          '<div class="it-sc-txt"><div class="it-sc-lbl">Dərs Cədvəli</div><div class="it-sc-sub">Həftəlik dərslərim</div></div>' +
        '</a>' +
        '<a href="' + URLS.journal + '" class="it-sc-btn">' +
          '<div class="it-sc-ico" style="background:#ECFDF5;color:#059669;"><i class="fas fa-book-open"></i></div>' +
          '<div class="it-sc-txt"><div class="it-sc-lbl">Elektron Jurnal</div><div class="it-sc-sub">Davamiyyət & qiymət</div></div>' +
        '</a>' +
        '<a href="' + URLS.assignments + '" class="it-sc-btn">' +
          '<div class="it-sc-ico" style="background:#F5F3FF;color:#7C3AED;"><i class="fas fa-tasks"></i></div>' +
          '<div class="it-sc-txt"><div class="it-sc-lbl">Ev Tapşırıqları</div><div class="it-sc-sub">Yoxlama & təyinat</div></div>' +
        '</a>' +
        '<a href="' + URLS.notes + '" class="it-sc-btn">' +
          '<div class="it-sc-ico" style="background:#FFFBEB;color:#D97706;"><i class="fas fa-sticky-note"></i></div>' +
          '<div class="it-sc-txt"><div class="it-sc-lbl">Qeydlər</div><div class="it-sc-sub">Şagird müşahidələri</div></div>' +
        '</a>' +
        '<a href="' + URLS.grading + '" class="it-sc-btn">' +
          '<div class="it-sc-ico" style="background:#FDF2F8;color:#DB2777;"><i class="fas fa-award"></i></div>' +
          '<div class="it-sc-txt"><div class="it-sc-lbl">Qiymətləndirmə</div><div class="it-sc-sub">KSQ & BSQ balları</div></div>' +
        '</a>' +
        '<a href="' + URLS.clubs + '" class="it-sc-btn">' +
          '<div class="it-sc-ico" style="background:#ECFEFF;color:#0891B2;"><i class="fas fa-users-cog"></i></div>' +
          '<div class="it-sc-txt"><div class="it-sc-lbl">Dərnəklər</div><div class="it-sc-sub">Məktəb fəaliyyətləri</div></div>' +
        '</a>' +
      '</div>' +

      // 3. Core KPIs Grid
      '<div class="it-sec-title"><span>Fəaliyyət Göstəriciləri</span></div>' +
      '<div class="it-kpi-grid">' +
        '<a href="' + URLS.schedule + '" class="it-kpi-card">' +
          '<div class="it-kpi-top"><span class="it-kpi-lbl">Bugünkü Dərslər</span><span class="it-kpi-ico" style="background:#EFF6FF;color:#2563EB;"><i class="fas fa-clock"></i></span></div>' +
          '<div class="it-kpi-num">' + (nextLessonData.exists ? 'Aktiv' : 'Tamam') + '</div>' +
          '<div class="it-kpi-pills"><span class="it-pill" style="background:#ECFDF5;color:#059669;">Cədvəl üzrə</span></div>' +
        '</a>' +
        '<a href="' + URLS.journal + '" class="it-kpi-card">' +
          '<div class="it-kpi-top"><span class="it-kpi-lbl">E-Jurnal</span><span class="it-kpi-ico" style="background:#ECFDF5;color:#059669;"><i class="fas fa-check-double"></i></span></div>' +
          '<div class="it-kpi-num">Jurnallar</div>' +
          '<div class="it-kpi-pills"><span class="it-pill" style="background:#EFF6FF;color:#2563EB;">Davamiyyət yaz</span></div>' +
        '</a>' +
        '<a href="' + URLS.assignments + '" class="it-kpi-card">' +
          '<div class="it-kpi-top"><span class="it-kpi-lbl">Tapşırıqlar</span><span class="it-kpi-ico" style="background:#F5F3FF;color:#7C3AED;"><i class="fas fa-pen-nib"></i></span></div>' +
          '<div class="it-kpi-num">Aktiv</div>' +
          '<div class="it-kpi-pills"><span class="it-pill" style="background:#F5F3FF;color:#7C3AED;">Şagird işləri</span></div>' +
        '</a>' +
        '<a href="' + URLS.notes + '" class="it-kpi-card">' +
          '<div class="it-kpi-top"><span class="it-kpi-lbl">Qeydlər</span><span class="it-kpi-ico" style="background:#FFFBEB;color:#D97706;"><i class="fas fa-comment-alt"></i></span></div>' +
          '<div class="it-kpi-num">Rəylər</div>' +
          '<div class="it-kpi-pills"><span class="it-pill" style="background:#FFFBEB;color:#D97706;">Müşahidələr</span></div>' +
        '</a>' +
      '</div>' +

      // 4. Pending Reports & Homeroom
      pendingReportsHtml +
      homeroomHtml +

      // 5. Recent Events
      eventsHtml;

    colWrap.appendChild(hub);
    rowWrap.appendChild(colWrap);

    var container = dash.querySelector('.container-fluid') || dash;
    container.insertBefore(rowWrap, container.firstChild);

    // Wire Pending Report Buttons
    hub.querySelectorAll('.it-rep-proxy').forEach(function (btn) {
      btn.onclick = function (e) {
        e.preventDefault();
        var idx = parseInt(this.getAttribute('data-idx'), 10);
        var rep = pendingReports[idx];
        if (rep && rep.btn) {
          rep.btn.click();
        } else {
          window.location.href = URLS.journal;
        }
      };
      });

      return true;
    } catch (err) {
      console.error('[IDRAK-MOBILE] Teacher Home Hub error:', err);
      return false;
    }
  }

  if (!tryInitTeacherHome()) {
    var tmr = setInterval(function() {
      if (tryInitTeacherHome() || attempts >= maxAttempts) {
        clearInterval(tmr);
      }
    }, 120);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', tryInitTeacherHome);
    }
    window.addEventListener('load', tryInitTeacherHome);
  }
})();
`;
