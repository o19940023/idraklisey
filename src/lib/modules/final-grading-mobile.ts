/**
 * ============================================================================
 * 2026-2027 FLAGSHIP MOBILE "E-MƏKTƏB → YEKUN QİYMƏTLƏNDİRMƏ" MODULE
 *
 * Target Routes:
 *  - /panel/academic/operations/grading/final (Az/Ru & IB Yekun Qiymətləndirmə)
 *  - /panel/academic/operations/grading (Qiymətləndirmə Jurnalı / KSQ & BSQ)
 *
 * Full Native iOS / Android Mobile UX:
 *  - Deep Midnight Navy curved header with quick class & subject details
 *  - Student Assessment Cards replacing the massive 20+ column desktop table
 *  - Visual distinction for I Yarımil (Emerald Green) & II Yarımil (Sunset Orange)
 *  - Prominent Annual (İllik) score & 5/4/3/2 or IB 1-7 grade scale badges
 *  - One-touch student official transcript booklet printing
 *  - Live student search across classes
 *  - View mode switch: "Kartlar" (default) ↔ "Cədvəl" (scrollable sheet)
 *  - 100% zero changes to calculations, formulas, database, or backend
 * ============================================================================
 */

export const FINAL_GRADING_MOBILE_CSS = `
  /* ── 1. GLOBAL CANVAS & LAYOUT RESET ── */
  html.idrak-final-grading-route,
  body.idrak-final-grading-active,
  body.idrak-final-grading-active .main-content,
  body.idrak-final-grading-active .page-content,
  .idrak-final-grading-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  html.idrak-final-grading-route .container-fluid,
  body.idrak-final-grading-active .container-fluid,
  .idrak-final-grading-page > .container-fluid {
    padding: 0 12px calc(96px + env(safe-area-inset-bottom, 20px)) 12px !important;
    margin-top: 0 !important;
    max-width: 100% !important;
  }

  /* Hide raw desktop header row & breadcrumbs */
  .idrak-final-grading-page .page-title-box,
  .idrak-final-grading-page .row:has(.page-title-box),
  .idrak-final-grading-page .card-title-desc {
    display: none !important;
  }

  /* ── 2. DEEP MIDNIGHT NAVY MOBILE HERO HEADER ── */
  #idrak-ifg-dark-header {
    background: linear-gradient(180deg, #081028 0%, #0d1a3a 100%) !important;
    margin: 0 -12px 14px -12px !important;
    padding: calc(10px + env(safe-area-inset-top, 0px)) 14px 18px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 8px 24px rgba(8, 16, 40, 0.22) !important;
    color: #FFFFFF !important;
    position: relative !important;
    z-index: 20 !important;
  }

  .ifg-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 8px !important;
  }

  .ifg-brand-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #E2E8F0 !important;
    letter-spacing: 0.3px !important;
  }

  .ifg-top-actions {
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
  }

  .ifg-btn-primary {
    background: #DC2626 !important;
    color: #FFFFFF !important;
    border: none !important;
    border-radius: 12px !important;
    padding: 6.5px 12px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    box-shadow: 0 4px 12px rgba(220, 38, 38, 0.35) !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .ifg-btn-primary:active {
    transform: scale(0.97) !important;
  }

  .ifg-btn-icon {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
  }

  .ifg-title-row {
    margin-bottom: 12px !important;
  }

  .ifg-main-title {
    font-size: 19px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    letter-spacing: -0.4px !important;
    line-height: 1.25 !important;
  }

  .ifg-subtitle {
    font-size: 11.5px !important;
    color: rgba(255, 255, 255, 0.72) !important;
    margin: 2px 0 0 0 !important;
    font-weight: 500 !important;
  }

  /* Quick View Switcher: Kartlar vs Cədvəl */
  .ifg-view-switcher {
    display: flex !important;
    align-items: center !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 12px !important;
    padding: 3px !important;
    gap: 3px !important;
    margin-bottom: 12px !important;
  }

  .ifg-view-btn {
    flex: 1 !important;
    padding: 6px 10px !important;
    border-radius: 9px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.75) !important;
    border: none !important;
    background: transparent !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
  }

  .ifg-view-btn.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12) !important;
  }

  /* Search Input in Header */
  .ifg-search-wrapper {
    position: relative !important;
    width: 100% !important;
  }

  .ifg-search-icon {
    position: absolute !important;
    left: 12px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .ifg-search-input {
    width: 100% !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    padding: 0 12px 0 34px !important;
    font-size: 12.5px !important;
    color: #FFFFFF !important;
    outline: none !important;
  }

  .ifg-search-input::placeholder {
    color: rgba(255, 255, 255, 0.55) !important;
  }

  /* ── 3. TOUCH-FRIENDLY FILTER DRAWER (Class & Subject) ── */
  #idrak-ifg-filter-drawer {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.06) !important;
    padding: 14px !important;
    margin-bottom: 14px !important;
    display: none !important;
  }

  #idrak-ifg-filter-drawer.open {
    display: block !important;
  }

  .ifg-filter-title {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    margin-bottom: 8px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }

  .ifg-select-group {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .ifg-select-label {
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    margin-bottom: 2px !important;
  }

  /* ── 4. STUDENT FINAL ASSESSMENT MOBILE CARDS ── */
  #idrak-ifg-cards-container {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    margin-bottom: 20px !important;
  }

  .ifg-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    padding: 14px !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    transition: transform 0.15s ease !important;
  }

  .ifg-card:active {
    transform: scale(0.99) !important;
  }

  /* Card Top Row */
  .ifg-card-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .ifg-card-avatar {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    flex-shrink: 0 !important;
  }

  .ifg-card-info {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ifg-card-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
    line-height: 1.25 !important;
  }

  .ifg-card-code {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 1px !important;
  }

  .ifg-annual-badge {
    background: linear-gradient(135deg, #10B981 0%, #059669 100%) !important;
    color: #FFFFFF !important;
    padding: 6px 11px !important;
    border-radius: 12px !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    line-height: 1.15 !important;
    box-shadow: 0 4px 10px rgba(16, 185, 129, 0.25) !important;
    flex-shrink: 0 !important;
  }

  .ifg-annual-lbl {
    font-size: 8.5px !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
    opacity: 0.85 !important;
  }

  /* Semester Split Container */
  .ifg-semesters-row {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 8px !important;
    margin-top: 2px !important;
  }

  .ifg-sem-box {
    border-radius: 12px !important;
    padding: 8px 10px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
  }

  .ifg-sem-box.sem1 {
    background: #F0FDF4 !important;
    border: 1px solid #DCFCE7 !important;
  }

  .ifg-sem-box.sem2 {
    background: #FFF7ED !important;
    border: 1px solid #FFEDD5 !important;
  }

  .ifg-sem-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 11px !important;
    font-weight: 800 !important;
  }

  .ifg-sem-header.sem1 { color: #166534 !important; }
  .ifg-sem-header.sem2 { color: #9A3412 !important; }

  .ifg-sem-result-pill {
    padding: 2px 6px !important;
    border-radius: 6px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
  }

  .ifg-sem-result-pill.sem1 {
    background: #DCFCE7 !important;
    color: #15803D !important;
  }

  .ifg-sem-result-pill.sem2 {
    background: #FFEDD5 !important;
    color: #C2410C !important;
  }

  .ifg-scores-grid {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 3.5px !important;
  }

  .ifg-score-chip {
    padding: 2.5px 5.5px !important;
    border-radius: 6px !important;
    font-size: 10px !important;
    font-weight: 700 !important;
    background: rgba(255, 255, 255, 0.85) !important;
    border: 1px solid rgba(0, 0, 0, 0.08) !important;
    color: #334155 !important;
  }

  .ifg-score-chip.highlight {
    background: #FFFFFF !important;
    font-weight: 800 !important;
    border-color: #CBD5E1 !important;
  }

  /* Card Bottom Action Bar */
  .ifg-card-footer {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-end !important;
    gap: 6px !important;
    padding-top: 6px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .ifg-transcript-btn {
    padding: 5px 10px !important;
    border-radius: 8px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #DC2626 !important;
    background: #FEF2F2 !important;
    border: 1px solid #FECACA !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    text-decoration: none !important;
  }

  .ifg-transcript-btn:active {
    background: #FEE2E2 !important;
  }

  /* ── 5. DESKTOP SPREADSHEET WRAPPER FOR MOBILE ── */
  body.ifg-show-table .final-table {
    min-width: 780px !important;
  }

  body.ifg-show-table .table-responsive {
    border-radius: 14px !important;
    background: #FFFFFF !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05) !important;
    border: 1px solid #E2E8F0 !important;
    margin-bottom: 20px !important;
  }

  /* When cards are active, hide the raw table */
  body:not(.ifg-show-table) .table-responsive:has(.final-table) {
    display: none !important;
  }

  /* Empty state */
  .ifg-empty-state {
    text-align: center !important;
    padding: 38px 16px !important;
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px dashed #CBD5E1 !important;
    margin: 12px 0 20px 0 !important;
  }

  .ifg-empty-icon {
    font-size: 40px !important;
    color: #94A3B8 !important;
    margin-bottom: 10px !important;
  }

  .ifg-empty-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    margin: 0 0 4px 0 !important;
  }

  .ifg-empty-subtitle {
    font-size: 12px !important;
    color: #64748B !important;
    margin: 0 !important;
    line-height: 1.4 !important;
  }
`;

export const FINAL_GRADING_MOBILE_JS = `
  (function () {
    console.log('[IDRAK-MOBILE] Initializing Flagship Final Grading Module...');

    var path = window.location.pathname || '';
    var isFinalGradingPage = path.includes('/academic/operations/grading/final');
    var isGradingJournalPage = path.includes('/academic/operations/grading') && !isFinalGradingPage;

    if (!isFinalGradingPage && !isGradingJournalPage) {
      return;
    }

    document.documentElement.classList.add('idrak-final-grading-route');
    document.body.classList.add('idrak-final-grading-active', 'idrak-final-grading-page');

    var classSelect = document.getElementById('class_id') || document.querySelector('select[name="class_id"]');
    var subjectSelect = document.getElementById('subject_id') || document.querySelector('select[name="subject_id"]');

    var selectedClassText = classSelect && classSelect.selectedIndex >= 0 && classSelect.options[classSelect.selectedIndex] ? classSelect.options[classSelect.selectedIndex].text.trim() : '';
    var selectedSubjectText = subjectSelect && subjectSelect.selectedIndex >= 0 && subjectSelect.options[subjectSelect.selectedIndex] ? subjectSelect.options[subjectSelect.selectedIndex].text.trim() : '';

    var hasClass = classSelect && classSelect.value;
    var hasSubject = subjectSelect && subjectSelect.value;

    // ── STEP 1: INJECT DEEP MIDNIGHT NAVY HEADER ──
    function injectHeader() {
      if (document.getElementById('idrak-ifg-dark-header')) return;

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      var header = document.createElement('div');
      header.id = 'idrak-ifg-dark-header';

      var headerTitle = 'Yekun Qiymətləndirmə';
      var headerSubtitle = 'Akademik dövr və illik qiymətlər';

      if (hasClass && hasSubject) {
        headerTitle = selectedClassText + ' • ' + selectedSubjectText;
        headerSubtitle = 'I & II Yarımillik və İllik Qiymətləndirmə';
      } else if (hasClass) {
        headerTitle = selectedClassText + ' — Şagirdlər';
        headerSubtitle = 'Fənn üzrə cədvəl üçün yuxarıdan fənn seçin';
      }

      // Find whole class transcript print link if available
      var wholeClassPrintLink = document.querySelector('a[href*="/final/transcript/class/"]');
      var printBtnHtml = '';
      if (wholeClassPrintLink) {
        var href = wholeClassPrintLink.getAttribute('href');
        printBtnHtml = '<a href="' + href + '" target="_blank" class="ifg-btn-primary"><i class="fas fa-print"></i> Sinif Bukleti</a>';
      }

      header.innerHTML =
        '<div class="ifg-top-row">' +
          '<div class="ifg-brand-pill"><i class="fas fa-star-half-alt"></i> E-Məktəb</div>' +
          '<div class="ifg-top-actions">' +
            printBtnHtml +
            '<button type="button" class="ifg-btn-icon" id="ifg-btn-filter-toggle" title="Sinif və Fənn Seçimi"><i class="fas fa-sliders-h"></i></button>' +
          '</div>' +
        '</div>' +
        '<div class="ifg-title-row">' +
          '<h1 class="ifg-main-title">' + headerTitle + '</h1>' +
          '<p class="ifg-subtitle">' + headerSubtitle + '</p>' +
        '</div>' +
        (hasClass && hasSubject ?
          '<div class="ifg-view-switcher">' +
            '<button type="button" class="ifg-view-btn active" id="ifg-view-cards"><i class="fas fa-th-large"></i> Şagird Kartları</button>' +
            '<button type="button" class="ifg-view-btn" id="ifg-view-table"><i class="fas fa-table"></i> Tam Cədvəl</button>' +
          '</div>' : '') +
        '<div class="ifg-search-wrapper">' +
          '<i class="fas fa-search ifg-search-icon"></i>' +
          '<input type="text" class="ifg-search-input" id="idrak-ifg-search" placeholder="Şagirdin adı və ya soyadı üzrə axtar...">' +
        '</div>';

      container.insertBefore(header, container.firstChild);

      // Wire View Switcher
      var btnCards = document.getElementById('ifg-view-cards');
      var btnTable = document.getElementById('ifg-view-table');

      if (btnCards && btnTable) {
        btnCards.addEventListener('click', function () {
          btnCards.classList.add('active');
          btnTable.classList.remove('active');
          document.body.classList.remove('ifg-show-table');
        });
        btnTable.addEventListener('click', function () {
          btnTable.classList.add('active');
          btnCards.classList.remove('active');
          document.body.classList.add('ifg-show-table');
        });
      }

      // Wire Filter Drawer Toggle
      var filterBtn = document.getElementById('ifg-btn-filter-toggle');
      if (filterBtn) {
        filterBtn.addEventListener('click', function () {
          var drawer = document.getElementById('idrak-ifg-filter-drawer');
          if (drawer) {
            drawer.classList.toggle('open');
          }
        });
      }

      // Wire Live Search
      var searchInput = document.getElementById('idrak-ifg-search');
      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          var term = (e.target.value || '').toLowerCase().trim();
          filterStudentsLocally(term);
        });
      }

      // Build & Adapt Native Filter Drawer
      adaptFilterDrawer(container, header);
    }

    // ── STEP 2: TOUCH-FRIENDLY FILTER DRAWER ──
    function adaptFilterDrawer(container, header) {
      if (document.getElementById('idrak-ifg-filter-drawer')) return;

      var origForm = document.querySelector('form.mb-4.align-items-end');
      if (!origForm) return;

      var drawer = document.createElement('div');
      drawer.id = 'idrak-ifg-filter-drawer';

      drawer.innerHTML =
        '<div class="ifg-filter-title">' +
          '<span><i class="fas fa-filter text-primary me-1"></i> Sinif və Fənn Seçimi</span>' +
          '<button type="button" class="btn-close btn-sm" id="ifg-drawer-close-btn" style="font-size:10px;"></button>' +
        '</div>' +
        '<div class="ifg-select-group" id="ifg-select-mount"></div>';

      header.parentNode.insertBefore(drawer, header.nextSibling);

      var mount = document.getElementById('ifg-select-mount');
      if (mount) {
        // Clone class & subject controls into drawer cleanly
        var formClone = origForm.cloneNode(true);
        formClone.className = 'd-flex flex-column gap-2';
        mount.appendChild(formClone);

        // Bind submits on selects
        var cSel = formClone.querySelector('#class_id, select[name="class_id"]');
        if (cSel) {
          cSel.addEventListener('change', function () {
            if (origForm.querySelector('#class_id')) {
              origForm.querySelector('#class_id').value = cSel.value;
              origForm.submit();
            } else {
              formClone.submit();
            }
          });
        }
        var sSel = formClone.querySelector('#subject_id, select[name="subject_id"]');
        if (sSel) {
          sSel.addEventListener('change', function () {
            if (origForm.querySelector('#subject_id')) {
              origForm.querySelector('#subject_id').value = sSel.value;
              origForm.submit();
            } else {
              formClone.submit();
            }
          });
        }
      }

      var closeBtn = document.getElementById('ifg-drawer-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          drawer.classList.remove('open');
        });
      }
    }

    // ── STEP 3: BUILD NATIVE STUDENT FINAL GRADE CARDS ──
    function buildMobileCards() {
      var table = document.querySelector('.final-table');

      // Check if we are on the initial class view without subject (student list view)
      var noSubjectTable = document.querySelector('table.table-hover');

      if (!table && noSubjectTable) {
        buildNoSubjectStudentCards(noSubjectTable);
        return;
      }

      if (!table) {
        if (!hasClass) {
          showEmptyState('Zəhmət olmasa sinif seçin', 'Qiymətləri və yekun transkriptləri görmək üçün yuxarıdakı filtrdən sinif seçin.');
        }
        return;
      }

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr[data-student-id], tr');
      var container = document.getElementById('idrak-ifg-cards-container');

      if (!container) {
        container = document.createElement('div');
        container.id = 'idrak-ifg-cards-container';
        table.parentNode.insertBefore(container, table);
      }

      container.innerHTML = '';

      if (rows.length === 0) {
        container.innerHTML =
          '<div class="ifg-empty-state">' +
            '<i class="fas fa-graduation-cap ifg-empty-icon"></i>' +
            '<h5 class="ifg-empty-title">Şagird tapılmadı</h5>' +
            '<p class="ifg-empty-subtitle">Bu sinif və fənn üzrə qeydiyyatda olan şagird yoxdur.</p>' +
          '</div>';
        return;
      }

      rows.forEach(function (row, idx) {
        var studentId = row.getAttribute('data-student-id') || '';
        var nameCell = row.querySelector('td.text-start, td:nth-child(2)');
        var fullName = nameCell ? nameCell.textContent.trim() : ('Şagird #' + (idx + 1));

        // Read Semi-annual and Annual displayed values
        var sem1Display = row.querySelector('.sem-1-display');
        var sem2Display = row.querySelector('.sem-2-display');
        var finalDisplay = row.querySelector('.final-display');

        var sem1Text = sem1Display ? sem1Display.textContent.trim() : '';
        var sem2Text = sem2Display ? sem2Display.textContent.trim() : '';
        var finalText = finalDisplay ? finalDisplay.textContent.trim() : '';

        // Extract individual KSQ & BSQ scores for Term 1
        var ksq1Chips = [];
        row.querySelectorAll('.ksq-1').forEach(function (inp, i) {
          var val = inp.value ? inp.value.trim() : '';
          if (val) ksq1Chips.push('<span class="ifg-score-chip">K' + (i + 1) + ': <b>' + val + '</b></span>');
        });
        var bsq1Inp = row.querySelector('.bsq-1');
        var bsq1Val = bsq1Inp && bsq1Inp.value ? bsq1Inp.value.trim() : '';
        if (bsq1Val) {
          ksq1Chips.push('<span class="ifg-score-chip highlight">BSQ: <b>' + bsq1Val + '</b></span>');
        }

        // Extract individual KSQ & BSQ scores for Term 2
        var ksq2Chips = [];
        row.querySelectorAll('.ksq-2').forEach(function (inp, i) {
          var val = inp.value ? inp.value.trim() : '';
          if (val) ksq2Chips.push('<span class="ifg-score-chip">K' + (i + 7) + ': <b>' + val + '</b></span>');
        });
        var bsq2Inp = row.querySelector('.bsq-2');
        var bsq2Val = bsq2Inp && bsq2Inp.value ? bsq2Inp.value.trim() : '';
        if (bsq2Val) {
          ksq2Chips.push('<span class="ifg-score-chip highlight">BSQ: <b>' + bsq2Val + '</b></span>');
        }

        // Check for IB inputs if Az/Ru inputs are absent
        if (ksq1Chips.length === 0 && ksq2Chips.length === 0) {
          row.querySelectorAll('.summative-1, .formative-1').forEach(function (inp, i) {
            var val = inp.value ? inp.value.trim() : '';
            if (val) ksq1Chips.push('<span class="ifg-score-chip">S' + (i + 1) + ': <b>' + val + '</b></span>');
          });
          row.querySelectorAll('.summative-2, .formative-2').forEach(function (inp, i) {
            var val = inp.value ? inp.value.trim() : '';
            if (val) ksq2Chips.push('<span class="ifg-score-chip">S' + (i + 1) + ': <b>' + val + '</b></span>');
          });
        }

        // Student transcript print link
        var transcriptLink = row.querySelector('a[href*="/final/transcript/student/"]');
        var transcriptBtnHtml = '';
        if (transcriptLink) {
          var tHref = transcriptLink.getAttribute('href');
          transcriptBtnHtml =
            '<a href="' + tHref + '" target="_blank" class="ifg-transcript-btn">' +
              '<i class="fas fa-print"></i> Transkript (Buklet)' +
            '</a>';
        }

        var avatarBg = ['#2563EB', '#7C3AED', '#0D9488', '#059669', '#D97706', '#DB2777'][idx % 6];
        var initials = fullName.split(' ').map(function(n){ return n[0]; }).slice(0, 2).join('').toUpperCase() || 'ŞG';

        var card = document.createElement('div');
        card.className = 'ifg-card';
        card.setAttribute('data-student-id', studentId);

        card.innerHTML =
          '<div class="ifg-card-top">' +
            '<div class="ifg-card-avatar" style="background:' + avatarBg + '">' + initials + '</div>' +
            '<div class="ifg-card-info">' +
              '<h4 class="ifg-card-name">' + fullName + '</h4>' +
              '<div class="ifg-card-code">Sıra № ' + (idx + 1) + (studentId ? ' • ID: ' + studentId : '') + '</div>' +
            '</div>' +
            '<div class="ifg-annual-badge">' +
              '<span class="ifg-annual-lbl">İllik Yekun</span>' +
              '<span>' + (finalText || '—') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="ifg-semesters-row">' +
            '<div class="ifg-sem-box sem1">' +
              '<div class="ifg-sem-header sem1">' +
                '<span>I Yarımil</span>' +
                '<span class="ifg-sem-result-pill sem1">' + (sem1Text || '—') + '</span>' +
              '</div>' +
              '<div class="ifg-scores-grid">' +
                (ksq1Chips.length > 0 ? ksq1Chips.join('') : '<span style="font-size:10px;color:#94A3B8;">Qiymət yoxdur</span>') +
              '</div>' +
            '</div>' +
            '<div class="ifg-sem-box sem2">' +
              '<div class="ifg-sem-header sem2">' +
                '<span>II Yarımil</span>' +
                '<span class="ifg-sem-result-pill sem2">' + (sem2Text || '—') + '</span>' +
              '</div>' +
              '<div class="ifg-scores-grid">' +
                (ksq2Chips.length > 0 ? ksq2Chips.join('') : '<span style="font-size:10px;color:#94A3B8;">Qiymət yoxdur</span>') +
              '</div>' +
            '</div>' +
          '</div>' +
          (transcriptBtnHtml ? '<div class="ifg-card-footer">' + transcriptBtnHtml + '</div>' : '');

        container.appendChild(card);
      });
    }

    // Build cards for initial Class view (no subject selected yet)
    function buildNoSubjectStudentCards(table) {
      var rows = table.querySelectorAll('tbody tr');
      var container = document.getElementById('idrak-ifg-cards-container');

      if (!container) {
        container = document.createElement('div');
        container.id = 'idrak-ifg-cards-container';
        table.parentNode.insertBefore(container, table);
      }

      container.innerHTML = '';

      rows.forEach(function (row, idx) {
        var tds = row.querySelectorAll('td');
        if (tds.length < 3) return;

        var name = (tds[1] ? tds[1].textContent : '').trim();
        var code = (tds[2] ? tds[2].textContent : '').trim();
        var transcriptLink = tds[3] ? tds[3].querySelector('a') : null;

        var avatarBg = ['#2563EB', '#7C3AED', '#0D9488', '#059669', '#D97706'][idx % 5];
        var initials = name.split(' ').map(function(n){ return n[0]; }).slice(0, 2).join('').toUpperCase() || 'ŞG';

        var card = document.createElement('div');
        card.className = 'ifg-card';

        var tBtnHtml = '';
        if (transcriptLink) {
          tBtnHtml =
            '<div class="ifg-card-footer">' +
              '<a href="' + transcriptLink.getAttribute('href') + '" target="_blank" class="ifg-transcript-btn">' +
                '<i class="fas fa-print"></i> Transkript Bukleti' +
              '</a>' +
            '</div>';
        }

        card.innerHTML =
          '<div class="ifg-card-top">' +
            '<div class="ifg-card-avatar" style="background:' + avatarBg + '">' + initials + '</div>' +
            '<div class="ifg-card-info">' +
              '<h4 class="ifg-card-name">' + name + '</h4>' +
              '<div class="ifg-card-code">Şəxsi İş №: ' + code + '</div>' +
            '</div>' +
          '</div>' +
          tBtnHtml;

        container.appendChild(card);
      });

      // Hide the raw desktop student table
      table.style.display = 'none';
    }

    function showEmptyState(title, subtitle) {
      var container = document.getElementById('idrak-ifg-cards-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'idrak-ifg-cards-container';
        var mainCard = document.querySelector('.card-body') || document.querySelector('.container-fluid');
        if (mainCard) mainCard.appendChild(container);
      }
      container.innerHTML =
        '<div class="ifg-empty-state">' +
          '<i class="fas fa-school ifg-empty-icon"></i>' +
          '<h5 class="ifg-empty-title">' + title + '</h5>' +
          '<p class="ifg-empty-subtitle">' + subtitle + '</p>' +
        '</div>';
    }

    // Local client-side search filtering
    function filterStudentsLocally(term) {
      var cards = document.querySelectorAll('.ifg-card');
      cards.forEach(function (card) {
        var text = (card.textContent || '').toLowerCase();
        card.style.display = text.includes(term) ? 'flex' : 'none';
      });
    }

    // ── STEP 4: INITIALIZE & SYNC WITH CALCULATIONS ──
    function init() {
      injectHeader();
      buildMobileCards();

      // Listen for any grade input modifications to refresh mobile cards in real time
      var table = document.querySelector('.final-table');
      if (table) {
        table.addEventListener('input', function (e) {
          if (e.target && e.target.classList.contains('grade-input')) {
            setTimeout(buildMobileCards, 60);
          }
        });
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
    setTimeout(init, 350);
    setTimeout(init, 1100);
  })();
`;
