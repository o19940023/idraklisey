/**
 * ============================================================================
 * 2026-2027 FLAGSHIP IT / İNNOVATİV TEXNOLOGİYALAR TICKET COMMAND CENTER
 * Target roles: İnnovativ Təhsil Texnologiyaları (İTTD), İT, Texniki Dəstək
 * Page: /panel (dashboard only)
 *
 * Designed specifically around IT's real workflow (Tickets + Notifications + Profile):
 *   1. 4 Live Ticket KPI Cards (Cəmi, Açıq/Gözləyən, İcrada, Həll Edilib)
 *   2. Visual Resolution Progress Bar ("Həll Olunma Göstəricisi %")
 *   3. Quick Actions Row (Bütün Tiketlər, Bildirişlər, Profilim)
 *   4. Interactive Status Filter Chips (Hamısı / Açıq / İcrada / Həll Edilib)
 *   5. Live Rich Ticket Cards (Subject, #ID, Requester, Priority, Status, Date) with 1-tap open
 *
 * 100% Mobile-Only — zero changes to Laravel backend, API, or database.
 * ============================================================================
 */

export const IT_HOME_MOBILE_CSS = `
  /* =========================================================
     IT / İNNOVATİV ROLE TICKET COMMAND CENTER
     ========================================================= */
  .idrak-it-home-active .dash-hero-banner,
  .idrak-it-home-active > .container-fluid > .row:not(#idrak-it-home-row),
  .idrak-it-home-active .page-content > .container-fluid > .row:not(#idrak-it-home-row),
  .idrak-it-home-active .pr-hero-card,
  .idrak-it-home-active #idrak-staff-mobile-hub,
  .idrak-it-home-active #idrak-hr-home-row,
  .idrak-it-home-active #idrak-teacher-home-row,
  .idrak-it-home-active #calculator-card,
  .idrak-it-home-active #contractsChart,
  .idrak-it-home-active #incomeExpenseChart,
  .idrak-it-home-active #paymentMethodChart,
  .idrak-it-home-active .row:has(#contractsChart),
  .idrak-it-home-active .row:has(#incomeExpenseChart),
  .idrak-it-home-active .row:has(#paymentMethodChart) {
    display: none !important;
  }

  #idrak-it-home-row#idrak-it-home-row,
  #idrak-it-home-row {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .idrak-it-home-active #idrak-teacher-home-row#idrak-teacher-home-row {
    display: none !important;
  }

  #idrak-it-home {
    display: flex !important;
    flex-direction: column !important;
    gap: 13px !important;
    margin: 4px 0 34px 0 !important;
    padding: 0 2px !important;
  }

  /* Section Title */
  .iit-sec-title {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-left: 9px !important;
    border-left: 3.5px solid #06B6D4 !important;
    margin: 6px 0 -4px 0 !important;
  }

  .iit-sec-title span {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.45px !important;
  }

  .iit-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #0284C7 !important;
    text-decoration: none !important;
  }

  /* ── 1. TICKET KPI COMMAND CENTER CARD ── */
  .iit-hero-card {
    background: linear-gradient(135deg, #070E24 0%, #0F2047 58%, #0E3A5F 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 10px 28px rgba(7, 14, 36, 0.28) !important;
    position: relative !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }

  .iit-hero-card::after {
    content: '' !important;
    position: absolute !important;
    top: -40px !important;
    right: -40px !important;
    width: 150px !important;
    height: 150px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(6, 182, 212, 0.35) 0%, rgba(6, 182, 212, 0) 70%) !important;
    pointer-events: none !important;
  }

  .iit-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .iit-status-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    background: rgba(6, 182, 212, 0.18) !important;
    border: 1px solid rgba(6, 182, 212, 0.45) !important;
    color: #67E8F9 !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    letter-spacing: 0.3px !important;
    text-transform: uppercase !important;
  }

  .iit-pulse-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    background: #06B6D4 !important;
    box-shadow: 0 0 8px #06B6D4 !important;
  }

  .iit-hero-cta {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: #06B6D4 !important;
    color: #081028 !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    padding: 6px 12px !important;
    border-radius: 11px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 12px rgba(6, 182, 212, 0.35) !important;
  }

  .iit-hero-cta:active {
    transform: scale(0.97) !important;
  }

  .iit-hero-title {
    font-size: 17px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.25 !important;
    letter-spacing: -0.3px !important;
  }

  .iit-hero-sub {
    font-size: 11px !important;
    color: rgba(226, 232, 240, 0.8) !important;
    line-height: 1.35 !important;
    margin: -6px 0 0 0 !important;
  }

  /* 4 Live Ticket KPI Boxes */
  .iit-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 7px !important;
  }

  .iit-kpi-box {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 13px !important;
    padding: 8px 4px !important;
    text-align: center !important;
    cursor: pointer !important;
    transition: background 0.15s ease !important;
  }

  .iit-kpi-box:active {
    background: rgba(255, 255, 255, 0.16) !important;
  }

  .iit-kpi-val {
    font-size: 18px !important;
    font-weight: 800 !important;
    line-height: 1.15 !important;
    color: #FFFFFF !important;
  }

  .iit-kpi-val.open { color: #FCA5A5 !important; }
  .iit-kpi-val.prog { color: #FCD34D !important; }
  .iit-kpi-val.done { color: #6EE7B7 !important; }

  .iit-kpi-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.75) !important;
    margin-top: 2px !important;
  }

  /* Resolution Rate Bar inside Hero */
  .iit-rate-wrap {
    background: rgba(255, 255, 255, 0.06) !important;
    border-radius: 11px !important;
    padding: 8px 10px !important;
  }

  .iit-rate-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.85) !important;
    margin-bottom: 5px !important;
  }

  .iit-rate-track {
    height: 7px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.14) !important;
    overflow: hidden !important;
  }

  .iit-rate-fill {
    height: 100% !important;
    border-radius: 999px !important;
    background: linear-gradient(90deg, #06B6D4 0%, #10B981 100%) !important;
    width: 0%;
    transition: width 0.5s ease !important;
  }

  /* ── 2. QUICK ACTIONS ROW ── */
  .iit-quick-row {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
  }

  .iit-q-btn {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 15px !important;
    padding: 11px 8px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 6px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
  }

  .iit-q-btn:active {
    transform: scale(0.97) !important;
  }

  .iit-q-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
  }

  .iit-q-lbl {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    text-align: center !important;
  }

  /* ── 3. INTERACTIVE FILTER CHIPS ── */
  .iit-filter-chips {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    overflow-x: auto !important;
    padding-bottom: 2px !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .iit-filter-chips::-webkit-scrollbar {
    display: none !important;
  }

  .iit-chip {
    padding: 6.5px 12px !important;
    border-radius: 999px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    color: #475569 !important;
    border: 1px solid #E2E8F0 !important;
    white-space: nowrap !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
  }

  .iit-chip.active {
    background: #0F172A !important;
    color: #FFFFFF !important;
    border-color: #0F172A !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.18) !important;
  }

  /* ── 4. LIVE TICKET CARDS LIST ── */
  .iit-tickets-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
  }

  .iit-ticket-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 12px 13px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 7px !important;
    text-decoration: none !important;
    color: inherit !important;
    border-left: 4px solid #06B6D4 !important;
  }

  .iit-ticket-card.st-open { border-left-color: #EF4444 !important; }
  .iit-ticket-card.st-prog { border-left-color: #F59E0B !important; }
  .iit-ticket-card.st-done { border-left-color: #10B981 !important; }

  .iit-ticket-card:active {
    transform: scale(0.99) !important;
    background: #F8FAFC !important;
  }

  .iit-tc-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .iit-tc-id {
    font-size: 10.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    background: #F1F5F9 !important;
    padding: 2px 7px !important;
    border-radius: 6px !important;
  }

  .iit-tc-title {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.3 !important;
    margin: 0 !important;
  }

  .iit-tc-meta {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    padding-top: 6px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .iit-pill {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .iit-pill-open { background: #FEF2F2 !important; color: #DC2626 !important; border: 1px solid #FECACA !important; }
  .iit-pill-prog { background: #FFFBEB !important; color: #B45309 !important; border: 1px solid #FDE68A !important; }
  .iit-pill-done { background: #ECFDF5 !important; color: #047857 !important; border: 1px solid #A7F3D0 !important; }

  .iit-empty {
    padding: 24px 16px !important;
    text-align: center !important;
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px dashed #CBD5E1 !important;
    font-size: 12.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .iit-empty-btn {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 7px 14px !important;
    border-radius: 10px !important;
    background: #0F172A !important;
    color: #FFFFFF !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    text-decoration: none !important;
    margin-top: 4px !important;
  }
`;

export const IT_HOME_MOBILE_JS = `
(function() {
  var initAttempts = 0;
  var maxAttempts = 40;

  // Self-inject own CSS so the hub renders even if the shared module CSS failed
  try {
    if (!document.getElementById('idrak-it-home-style')) {
      var itStyle = document.createElement('style');
      itStyle.id = 'idrak-it-home-style';
      itStyle.textContent = ${JSON.stringify(IT_HOME_MOBILE_CSS)};
      (document.head || document.documentElement).appendChild(itStyle);
    }
  } catch (se) {}

  function tryInitItHome() {
    initAttempts++;
    try {
      if (document.getElementById('idrak-it-home')) return true;
      if (
        document.body.classList.contains('idrak-erh-active') ||
        document.getElementById('idrak-erh-root') ||
        document.getElementById('idrak-psy-home') ||
        document.getElementById('idrak-hr-home-row') ||
        document.getElementById('idrak-dir-home-row')
      ) return true;

      var norm = function(s) {
        var str = String(s || '').trim().toLowerCase()
          .replace(/ə/g, 'e')
          .replace(/ı/g, 'i')
          .replace(/ş/g, 's')
          .replace(/ç/g, 'c')
          .replace(/ğ/g, 'g')
          .replace(/ö/g, 'o')
          .replace(/ü/g, 'u');
        if (typeof str.normalize === 'function') {
          str = str.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
        }
        return str;
      };

      // 1. Gather all potential role sources
      var roleEl = document.querySelector('#page-topbar .badge, .dropdown-menu .badge, #page-header-user-dropdown small, .vertical-menu small, .user-name-text small');
      var breadcrumbEl = document.querySelector('.breadcrumb-item.active, .page-title-right');
      var bodyText = document.body ? String(document.body.textContent || '').slice(0, 6000) : '';

      var roleStr = '';
      if (window.__IDRAK_USER_ROLE) {
        roleStr = window.__IDRAK_USER_ROLE;
      } else if (roleEl && roleEl.textContent) {
        roleStr = roleEl.textContent;
      } else if (breadcrumbEl && breadcrumbEl.textContent) {
        roleStr = breadcrumbEl.textContent;
      }

      var roleTxt = norm(roleStr);

      var isItRole = (
        roleTxt.indexOf('innovativ') !== -1 ||
        roleTxt.indexOf('nnovativ') !== -1 ||
        roleTxt.indexOf('texnologiya') !== -1 ||
        roleTxt.indexOf('ittd') !== -1 ||
        roleTxt === 'it' ||
        roleTxt.indexOf('it ') === 0 ||
        roleTxt.indexOf(' it') !== -1 ||
        roleTxt.indexOf('informasiya') !== -1 ||
        roleTxt.indexOf('texniki destek') !== -1 ||
        roleTxt.indexOf('texniki d') !== -1 ||
        roleTxt.indexOf('sistem inzibat') !== -1 ||
        roleTxt.indexOf('helpdesk') !== -1 ||
        roleTxt.indexOf('proqramci') !== -1 ||
        roleTxt.indexOf('ticket') !== -1 ||
        roleTxt.indexOf('texnik') !== -1
      );

      // 2. Menu Link Capabilities Check (fallback only when no specific role matched)
      var hasTicketsLink = !!document.querySelector('a[href*="/tickets"]');
      var hasJournalLink = !!document.querySelector('a[href*="/operations/attendance"]');
      var hasHrLink = !!document.querySelector('a[href*="/employee/employees"], a[href*="/structure/"]');
      var hasAdmissionsLink = !!document.querySelector('a[href*="/academic/students/admissions"]');
      var hasExamsLink = !!document.querySelector('a[href*="/exams/"]');
      var hasMedicalLink = !!document.querySelector('a[href*="/medical/"]');
      var hasPsyLink = !!document.querySelector('a[href*="/psicology/"]');

      var isExcluded = (
        roleTxt.indexOf('super') !== -1 ||
        roleTxt.indexOf('insan resurs') !== -1 ||
        roleTxt.indexOf('muellim') !== -1 ||
        roleTxt.indexOf('teacher') !== -1 ||
        roleTxt.indexOf('qebul') !== -1 ||
        roleTxt.indexOf('valideyn') !== -1 ||
        roleTxt.indexOf('parent') !== -1 ||
        roleTxt.indexOf('sagird') !== -1 ||
        roleTxt.indexOf('student') !== -1 ||
        roleTxt.indexOf('psixoloq') !== -1 ||
        roleTxt.indexOf('psixolog') !== -1 ||
        roleTxt.indexOf('tibb') !== -1 ||
        roleTxt.indexOf('hekim') !== -1 ||
        roleTxt.indexOf('keyfiyyet') !== -1 ||
        roleTxt.indexOf('akademik') !== -1 ||
        roleTxt.indexOf('usaq birliy') !== -1 ||
        roleTxt.indexOf('koordinator') !== -1 ||
        roleTxt.indexOf('sinif r') !== -1 ||
        roleTxt.indexOf('iqtisadi') !== -1 ||
        roleTxt.indexOf('meslehet') !== -1 ||
        roleTxt.indexOf('direktor') !== -1 ||
        roleTxt.indexOf('muavin') !== -1 ||
        roleTxt.indexOf('kitabxana') !== -1 ||
        roleTxt.indexOf('metod') !== -1 ||
        roleTxt.indexOf('nezaretci') !== -1 ||
        roleTxt.indexOf('xezinedar') !== -1 ||
        roleTxt.indexOf('muhasib') !== -1
      );

      // Check if body mentions İnnovativ Təhsil Texnologiyaları
      var bodyHasIt = (
        norm(bodyText).indexOf('innovativ tehsil') !== -1 ||
        norm(bodyText).indexOf('ittd') !== -1
      );

      var isItUser = (isItRole || (!roleTxt && hasTicketsLink && !hasJournalLink && !hasHrLink && !hasAdmissionsLink && !hasExamsLink && !hasMedicalLink && !hasPsyLink) || bodyHasIt) && !isExcluded;

      if (!isItUser) return false;

      // 3. Locate Dashboard Container
      var dash = document.querySelector('.dashboard-page') || document.querySelector('.page-content') || document.querySelector('#layout-wrapper .main-content') || document.body;
      if (!dash) return false;

      dash.classList.add('idrak-it-home-active');
      dash.classList.remove('idrak-teacher-home-active');
      var teacherRow = document.getElementById('idrak-teacher-home-row');
      if (teacherRow && teacherRow.parentNode) teacherRow.parentNode.removeChild(teacherRow);
      if (document.body) document.body.classList.add('idrak-it-home-active');

      var origin = window.location.origin;
      var URLS = {
        tickets: origin + '/panel/tickets',
        notifications: origin + '/panel/notifications',
        profile: origin + '/panel/profile',
        dtTickets: origin + '/panel/datatable/gopanel.tickets.tickets'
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

      var rowWrap = document.createElement('div');
      rowWrap.className = 'row';
      rowWrap.id = 'idrak-it-home-row';
      var colWrap = document.createElement('div');
      colWrap.className = 'col-12';

      var hub = document.createElement('div');
      hub.id = 'idrak-it-home';
      hub.innerHTML =
        '<div class="iit-hero-card">' +
          '<div class="iit-hero-top">' +
            '<div class="iit-status-pill"><span class="iit-pulse-dot"></span> TEXNİKİ DƏSTƏK • İTTD</div>' +
            '<a href="' + URLS.tickets + '" class="iit-hero-cta"><i class="fas fa-headset me-1"></i> Tiketlər</a>' +
          '</div>' +
          '<h2 class="iit-hero-title">Texniki Dəstək Mərkəzi</h2>' +
          '<p class="iit-hero-sub">Göndərilən müraciətlər, icra statusları və operativ cavablandırma</p>' +
          '<div class="iit-kpi-grid">' +
            '<div class="iit-kpi-box" data-filter="all">' +
              '<div class="iit-kpi-val" id="iit-kpi-total">0</div>' +
              '<div class="iit-kpi-lbl">Cəmi</div>' +
            '</div>' +
            '<div class="iit-kpi-box" data-filter="open">' +
              '<div class="iit-kpi-val open" id="iit-kpi-open">0</div>' +
              '<div class="iit-kpi-lbl">Açıq</div>' +
            '</div>' +
            '<div class="iit-kpi-box" data-filter="prog">' +
              '<div class="iit-kpi-val prog" id="iit-kpi-prog">0</div>' +
              '<div class="iit-kpi-lbl">İcrada</div>' +
            '</div>' +
            '<div class="iit-kpi-box" data-filter="done">' +
              '<div class="iit-kpi-val done" id="iit-kpi-done">0</div>' +
              '<div class="iit-kpi-lbl">Həll edilib</div>' +
            '</div>' +
          '</div>' +
          '<div class="iit-rate-wrap">' +
            '<div class="iit-rate-head"><span><i class="fas fa-check-circle me-1" style="color:#34D399;"></i> Həll olunma göstəricisi</span><span id="iit-rate-pct">100%</span></div>' +
            '<div class="iit-rate-track"><div class="iit-rate-fill" id="iit-rate-fill" style="width:100%;"></div></div>' +
          '</div>' +
        '</div>' +

        '<div class="iit-quick-row">' +
          '<a href="' + URLS.tickets + '" class="iit-q-btn">' +
            '<div class="iit-q-ico" style="background:#ECFEFF;color:#0891B2;"><i class="fas fa-ticket-alt"></i></div>' +
            '<div class="iit-q-lbl">Bütün Tiketlər</div>' +
          '</a>' +
          '<a href="' + URLS.notifications + '" class="iit-q-btn">' +
            '<div class="iit-q-ico" style="background:#FEF2F2;color:#DC2626;"><i class="fas fa-bell"></i></div>' +
            '<div class="iit-q-lbl">Bildirişlər</div>' +
          '</a>' +
          '<a href="' + URLS.profile + '" class="iit-q-btn">' +
            '<div class="iit-q-ico" style="background:#EFF6FF;color:#1D4ED8;"><i class="fas fa-user-circle"></i></div>' +
            '<div class="iit-q-lbl">Profilim</div>' +
          '</a>' +
        '</div>' +

        '<div class="iit-sec-title"><span>Daxil Olan Müraciətlər</span><a href="' + URLS.tickets + '" class="iit-sec-link">Hamısına bax →</a></div>' +
        '<div class="iit-filter-chips" id="iit-filter-chips">' +
          '<button type="button" class="iit-chip active" data-filter="all">Hamısı</button>' +
          '<button type="button" class="iit-chip" data-filter="open">Açıq / Gözləyən</button>' +
          '<button type="button" class="iit-chip" data-filter="prog">İcrada</button>' +
          '<button type="button" class="iit-chip" data-filter="done">Həll edilib</button>' +
        '</div>' +
        '<div class="iit-tickets-list" id="iit-tickets-list">' +
          '<div class="iit-empty">' +
            '<i class="fas fa-check-circle d-block mb-1" style="font-size:24px;color:#10B981;"></i>' +
            '<span>Hal-hazırda gözləyən müraciət yoxdur. Sistem aktiv rejimdə işləyir.</span>' +
            '<a href="' + URLS.tickets + '" class="iit-empty-btn"><i class="fas fa-ticket-alt me-1"></i> Bütün Tiketlərə Keç</a>' +
          '</div>' +
        '</div>';

      colWrap.appendChild(hub);
      rowWrap.appendChild(colWrap);

      var container = dash.querySelector('.container-fluid') || dash;
      container.insertBefore(rowWrap, container.firstChild);

      var allTickets = [];
      var currentFilter = 'all';

      var classifyTicket = function(statusText) {
        var st = norm(statusText);
        if (st.indexOf('bagl') !== -1 || st.indexOf('hell') !== -1 || st.indexOf('tamam') !== -1 || st.indexOf('closed') !== -1 || st.indexOf('resolved') !== -1 || st.indexOf('bitib') !== -1) {
          return 'done';
        }
        if (st.indexOf('icra') !== -1 || st.indexOf('progress') !== -1 || st.indexOf('baxilir') !== -1 || st.indexOf('aktiv') !== -1) {
          return 'prog';
        }
        return 'open';
      };

      var renderTickets = function() {
        var listEl = document.getElementById('iit-tickets-list');
        if (!listEl) return;

        var filtered = allTickets.filter(function(t) {
          return currentFilter === 'all' || t.bucket === currentFilter;
        });

        if (filtered.length === 0) {
          listEl.innerHTML =
            '<div class="iit-empty">' +
              '<i class="fas fa-inbox d-block mb-1" style="font-size:24px;color:#94A3B8;"></i>' +
              '<span>Bu kateqoriyada müraciət tapılmadı.</span>' +
              '<a href="' + URLS.tickets + '" class="iit-empty-btn"><i class="fas fa-ticket-alt me-1"></i> Bütün Tiketlər</a>' +
            '</div>';
          return;
        }

        listEl.innerHTML = filtered.slice(0, 15).map(function(t) {
          var pillCls = t.bucket === 'done' ? 'iit-pill-done' : (t.bucket === 'prog' ? 'iit-pill-prog' : 'iit-pill-open');
          var cardCls = 'st-' + t.bucket;
          return (
            '<a href="' + t.href + '" class="iit-ticket-card ' + cardCls + '">' +
              '<div class="iit-tc-top">' +
                '<span class="iit-tc-id">#' + esc(t.id || '—') + (t.category ? ' • ' + esc(t.category) : '') + '</span>' +
                '<span class="iit-pill ' + pillCls + '">' + esc(t.status) + '</span>' +
              '</div>' +
              '<h4 class="iit-tc-title">' + esc(t.title) + '</h4>' +
              '<div class="iit-tc-meta">' +
                '<span><i class="fas fa-user me-1"></i>' + esc(t.creator || 'Əməkdaş') + '</span>' +
                '<span><i class="fas fa-clock me-1"></i>' + esc(t.date || '') + '</span>' +
              '</div>' +
            '</a>'
          );
        }).join('');
      };

      var setFilter = function(f) {
        currentFilter = f;
        hub.querySelectorAll('.iit-chip').forEach(function(ch) {
          ch.classList.toggle('active', ch.getAttribute('data-filter') === f);
        });
        renderTickets();
      };

      hub.querySelectorAll('.iit-chip, .iit-kpi-box').forEach(function(el) {
        el.addEventListener('click', function() {
          var f = el.getAttribute('data-filter');
          if (f) setFilter(f);
        });
      });

      // Fetch live Tickets from DataTable
      fetch(URLS.dtTickets + '?draw=1&start=0&length=50', {
        credentials: 'same-origin',
        headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
      })
      .then(function(r) { return r.ok ? r.json() : null; })
      .then(function(json) {
        if (!json || !Array.isArray(json.data) || json.data.length === 0) {
          return;
        }

        var totalEl = document.getElementById('iit-kpi-total');
        var openEl = document.getElementById('iit-kpi-open');
        var progEl = document.getElementById('iit-kpi-prog');
        var doneEl = document.getElementById('iit-kpi-done');
        var ratePct = document.getElementById('iit-rate-pct');
        var rateFill = document.getElementById('iit-rate-fill');

        var openCount = 0, progCount = 0, doneCount = 0;
        allTickets = json.data.map(function(row) {
          var status = stripHtml(row.status || row.status_label || 'Açıq');
          var bucket = classifyTicket(status);
          if (bucket === 'done') doneCount++;
          else if (bucket === 'prog') progCount++;
          else openCount++;

          var title = stripHtml(row.title || row.subject || row.description || ('Müraciət #' + (row.id || '')));
          var category = stripHtml(row.category || row.category_name || '');
          var creator = stripHtml(row.creator || row.user || row.created_by || row.sender || '');
          var date = stripHtml(row.created_at || row.date || '');
          var href = row.id ? (origin + '/panel/tickets/' + row.id) : URLS.tickets;

          return { id: row.id, title: title, category: category, creator: creator, date: date, status: status, bucket: bucket, href: href };
        });

        var total = json.recordsTotal != null ? json.recordsTotal : allTickets.length;
        if (totalEl) totalEl.textContent = String(total);
        if (openEl) openEl.textContent = String(openCount);
        if (progEl) progEl.textContent = String(progCount);
        if (doneEl) doneEl.textContent = String(doneCount);

        var pct = allTickets.length > 0 ? Math.round((doneCount / allTickets.length) * 100) : 100;
        if (ratePct) ratePct.textContent = pct + '%';
        if (rateFill) rateFill.style.width = pct + '%';

        renderTickets();
      })
      .catch(function(err) {
        console.warn('[IDRAK-MOBILE] IT tickets fetch error:', err);
      });

      return true;
    } catch (err) {
      console.warn('[IDRAK-MOBILE] IT Home Hub error:', err);
      return false;
    }
  }

  // Execute immediately
  if (!tryInitItHome()) {
    // Retry on DOM updates
    var timer = setInterval(function() {
      if (tryInitItHome() || initAttempts >= maxAttempts) {
        clearInterval(timer);
      }
    }, 120);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', tryInitItHome);
    }
    window.addEventListener('load', tryInitItHome);
  }
})();
`;
