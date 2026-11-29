/**
 * Elektron Jurnal (Davamiyyət & Qiymətləndirmə) — Native Mobile Redesign
 * (/panel/academic/operations/attendance & /attendance/show & /panel/academic/journal)
 *
 * Targets the REAL Laravel JournalDatatable (#journal_table) and #journal-filter-form.
 * Preserves 100% of filters, Jurnalı Aç (/show), İdarə et (/manage), Fors-Major modal, and pagination.
 */

export const JOURNAL_MOBILE_CSS = `
  /* =========================================================
     1. ELEKTRON JURNAL SİYAHISI (/panel/academic/operations/attendance)
     ========================================================= */
  body.idrak-journal-mobile {
    background: #F4F6FB !important;
  }
  body.idrak-journal-mobile .page-content {
    padding: 8px 12px 96px 12px !important;
    background: #F4F6FB !important;
  }

  /* Hide desktop table & page title box; collapse filter form behind Filtr toggle */
  body.idrak-journal-mobile .page-title-box,
  body.idrak-journal-mobile #journal_table_wrapper,
  body.idrak-journal-mobile .datatable-responsive-container:has(#journal_table),
  body.idrak-journal-mobile #journal-filter-form {
    display: none !important;
  }

  /* Flatten outer desktop card wrapper */
  body.idrak-journal-mobile .container-fluid > .card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
  }
  body.idrak-journal-mobile .container-fluid > .card > .card-body {
    padding: 0 !important;
  }

  /* When user opens Filters -> show real #journal-filter-form cleanly */
  body.idrak-journal-mobile.jrm-filters-open #journal-filter-form {
    display: flex !important;
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px solid #E2E8F0 !important;
    padding: 12px !important;
    margin: 0 0 12px 0 !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05) !important;
  }

  /* Header Card */
  .jrm-header-card {
    background: linear-gradient(135deg, #0F172A 0%, #1E3A8A 65%, #2563EB 100%);
    border-radius: 20px;
    padding: 14px 16px;
    margin-bottom: 10px;
    color: #FFFFFF;
    box-shadow: 0 8px 24px rgba(30, 58, 138, 0.24);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .jrm-header-left {
    display: flex;
    align-items: center;
    gap: 11px;
    min-width: 0;
  }
  .jrm-header-icon {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.22);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: #FFFFFF;
    flex-shrink: 0;
  }
  .jrm-header-title {
    font-size: 16px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin: 0;
  }
  .jrm-header-sub {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.8);
    margin-top: 2px;
  }
  .jrm-filter-btn {
    height: 36px;
    padding: 0 12px;
    border-radius: 11px;
    border: 1px solid rgba(255, 255, 255, 0.26);
    background: rgba(255, 255, 255, 0.16);
    color: #FFFFFF;
    font-size: 12px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    flex-shrink: 0;
  }
  .jrm-filter-btn.active {
    background: #FFFFFF;
    color: #1E3A8A;
  }

  /* Quick Search */
  .jrm-search-wrap {
    position: relative;
    margin-bottom: 10px;
  }
  .jrm-search-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #94A3B8;
    font-size: 13px;
    pointer-events: none;
  }
  .jrm-search-input {
    width: 100%;
    height: 40px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 13px;
    padding: 0 36px 0 36px;
    font-size: 13px;
    color: #0F172A;
    outline: none;
    box-sizing: border-box;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03);
  }
  .jrm-search-clear {
    position: absolute;
    right: 11px;
    top: 50%;
    transform: translateY(-50%);
    width: 20px;
    height: 20px;
    border-radius: 10px;
    background: #E2E8F0;
    border: none;
    color: #64748B;
    font-size: 11px;
    display: none;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  /* Journal Cards List */
  .jrm-cards-list {
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .jrm-card {
    background: #FFFFFF;
    border-radius: 16px;
    border: 1px solid rgba(15, 23, 42, 0.06);
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.035);
    padding: 13px 14px;
  }
  .jrm-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 7px;
  }
  .jrm-badges-left {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .jrm-class-badge {
    background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%);
    color: #FFFFFF;
    font-size: 12px;
    font-weight: 900;
    padding: 3.5px 9px;
    border-radius: 8px;
  }
  .jrm-group-badge {
    background: #F1F5F9;
    color: #334155;
    border: 1px solid #E2E8F0;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 7px;
  }
  .jrm-hours-badge {
    background: #ECFDF5;
    color: #059669;
    border: 1px solid #A7F3D0;
    font-size: 11px;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 8px;
    white-space: nowrap;
  }
  .jrm-subject-title {
    font-size: 15px;
    font-weight: 800;
    color: #0F172A;
    margin-bottom: 4px;
    line-height: 1.25;
  }
  .jrm-teacher-row {
    font-size: 12px;
    color: #475569;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 6px;
    padding-bottom: 10px;
    border-bottom: 1px solid #F1F5F9;
  }
  .jrm-card-actions {
    display: flex;
    align-items: center;
    gap: 7px;
    padding-top: 10px;
  }
  .jrm-btn-open {
    flex: 1;
    height: 36px;
    border-radius: 10px;
    background: #2563EB;
    color: #FFFFFF !important;
    font-size: 12.5px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    text-decoration: none !important;
    box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
  }
  .jrm-btn-manage {
    height: 36px;
    padding: 0 12px;
    border-radius: 10px;
    background: #FFFBEB;
    color: #B45309 !important;
    border: 1px solid #FDE68A;
    font-size: 12px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    text-decoration: none !important;
  }
  .jrm-btn-fm {
    width: 36px;
    height: 36px;
    flex: 0 0 36px;
    border-radius: 10px;
    background: #E0F2FE;
    color: #0284C7;
    border: 1px solid #BAE6FD;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    cursor: pointer;
  }

  /* Pagination */
  .jrm-pagination {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 12px;
    background: #FFFFFF;
    padding: 8px 12px;
    border-radius: 14px;
    border: 1px solid #E2E8F0;
  }
  .jrm-page-btn {
    height: 34px;
    padding: 0 13px;
    border-radius: 10px;
    background: #F1F5F9;
    border: none;
    color: #1E293B;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
  }
  .jrm-page-btn:disabled {
    opacity: 0.4;
  }
  .jrm-page-info {
    font-size: 12px;
    font-weight: 800;
    color: #475569;
  }

  .jrm-empty-card {
    background: #FFFFFF;
    border-radius: 18px;
    border: 1px dashed #CBD5E1;
    padding: 34px 20px;
    text-align: center;
  }

  /* =========================================================
     2. JURNAL DAXİLİ (/attendance/show & /attendance/manage & /journal)
     ========================================================= */
  body.idrak-journal-show-mobile {
    background: #F4F6FB !important;
  }
  body.idrak-journal-show-mobile .page-content {
    padding: 8px 10px 96px 10px !important;
  }
  body.idrak-journal-show-mobile .card {
    border-radius: 16px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
  }
`;

export const JOURNAL_MOBILE_JS = `
  (function initJournalMobile() {
    var path = window.location.pathname;
    var isJournalSubPage = path.includes('/panel/academic/operations/attendance/show')
      || path.includes('/panel/academic/operations/attendance/manage')
      || path.includes('/panel/academic/journal');
    var isJournalListPage = path.includes('/panel/academic/operations/attendance') && !isJournalSubPage;

    if (isJournalSubPage) {
      document.body.classList.add('idrak-journal-show-mobile');
      return;
    }
    if (!isJournalListPage) return;

    // Only activate native list redesign if #journal_table exists
    if (!document.getElementById('journal_table')) {
      document.body.classList.add('idrak-journal-show-mobile');
      return;
    }

    document.body.classList.add('idrak-journal-mobile');

    var filtersOpen = false;
    var currentSearch = '';
    var isBuilding = false;
    var didAutoResetTeacher = false;

    // Fix Sidebar entry for Super Admin: journal.blade.php auto-selects BOTH teacher #0 and class #0
    // when neither teacher_id nor class_id is in the URL, which returns 0 rows because teacher #0 doesn't teach class #0!
    function ensureCleanInitialFilter() {
      if (didAutoResetTeacher) return;
      var qs = window.location.search || '';
      if (qs.includes('teacher_id=') || qs.includes('class_id=')) return;
      var teacherSel = document.querySelector('#journal-filter-form select[name="teacher_id"]');
      var classSel = document.getElementById('journal-class-select');
      if (teacherSel && classSel && teacherSel.value && classSel.value) {
        didAutoResetTeacher = true;
        teacherSel.value = '';
        if (window.jQuery) {
          window.jQuery(teacherSel).trigger('change');
        } else {
          teacherSel.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    }

    function triggerReal(el) {
      if (!el) return;
      if (window.jQuery) window.jQuery(el).trigger('click');
      else el.click();
    }

    function parseJournalRows() {
      var rows = document.querySelectorAll('#journal_table tbody tr');
      var items = [];
      rows.forEach(function(tr, idx) {
        if (tr.classList.contains('dataTables_empty') || tr.querySelector('.dataTables_empty')) return;
        var tds = tr.querySelectorAll('td');
        if (tds.length < 6) return;

        var offset = (tds[0] && tds[0].querySelector('input[type="checkbox"]')) ? 1 : 0;
        var className = tds[offset + 1] ? tds[offset + 1].textContent.replace(/\\s+/g, ' ').trim() : '';
        var groupName = tds[offset + 2] ? tds[offset + 2].textContent.replace(/\\s+/g, ' ').trim() : '';
        var subjectTitle = tds[offset + 3] ? tds[offset + 3].textContent.replace(/\\s+/g, ' ').trim() : '';
        var teachers = tds[offset + 4] ? tds[offset + 4].textContent.replace(/\\s+/g, ' ').trim() : '';
        var totalHours = tds[offset + 5] ? tds[offset + 5].textContent.replace(/\\s+/g, ' ').trim() : '';

        var openLink = tr.querySelector('a[href*="/attendance/show"]');
        var manageLink = tr.querySelector('a[href*="/attendance/manage"]');
        var fmBtn = tr.querySelector('button[onclick*="openForceMajeureModal"]');

        if (!subjectTitle && !className) return;

        items.push({
          idx: idx,
          className: className,
          groupName: (groupName && groupName !== '-' && groupName !== '—') ? groupName : '',
          subjectTitle: subjectTitle,
          teachers: teachers || 'Müəllim təyin edilməyib',
          totalHours: totalHours,
          openHref: openLink ? (openLink.getAttribute('href') || '') : '',
          manageHref: manageLink ? (manageLink.getAttribute('href') || '') : '',
          fmBtn: fmBtn
        });
      });
      return items;
    }

    function buildJournalUI() {
      if (isBuilding) return;
      isBuilding = true;

      var container = document.querySelector('.page-content .container-fluid');
      if (!container) { isBuilding = false; return; }

      var root = document.getElementById('idrak-journal-mobile-root');
      if (!root) {
        root = document.createElement('div');
        root.id = 'idrak-journal-mobile-root';
        container.insertBefore(root, container.firstChild);
      }

      var items = parseJournalRows();
      var classSelect = document.getElementById('journal-class-select');
      var activeClassLabel = 'Bütün Siniflər';
      if (classSelect && classSelect.selectedIndex >= 0 && classSelect.value) {
        activeClassLabel = classSelect.options[classSelect.selectedIndex].textContent.trim();
      }

      var headerHtml =
        '<div class="jrm-header-card">' +
          '<div class="jrm-header-left">' +
            '<div class="jrm-header-icon"><i class="fas fa-book-open"></i></div>' +
            '<div>' +
              '<h2 class="jrm-header-title">Elektron Jurnal</h2>' +
              '<div class="jrm-header-sub">' + activeClassLabel + ' • ' + items.length + ' fənn</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="jrm-filter-btn ' + (filtersOpen ? 'active' : '') + '" id="jrm-filter-toggle">' +
            '<i class="fas fa-filter"></i> Filtr' +
          '</button>' +
        '</div>';

      var searchHtml =
        '<div class="jrm-search-wrap">' +
          '<i class="fas fa-search jrm-search-icon"></i>' +
          '<input type="text" class="jrm-search-input" id="jrm-search-box" placeholder="Fənn, müəllim və ya sinif axtar..." value="' + currentSearch + '">' +
          '<button type="button" class="jrm-search-clear" id="jrm-search-clear"><i class="fas fa-times"></i></button>' +
        '</div>';

      var q = currentSearch.toLowerCase();
      var filtered = items.filter(function(it) {
        if (!q) return true;
        return (it.className + ' ' + it.groupName + ' ' + it.subjectTitle + ' ' + it.teachers).toLowerCase().includes(q);
      });

      var cardsHtml = '<div class="jrm-cards-list">';
      if (filtered.length === 0) {
        var isLoadingDt = !!document.querySelector('#journal_table_processing[style*="block"]');
        cardsHtml +=
          '<div class="jrm-empty-card">' +
            '<div style="font-size:26px;color:#94A3B8;margin-bottom:8px;"><i class="fas ' + (isLoadingDt ? 'fa-spinner fa-spin' : 'fa-book-open') + '"></i></div>' +
            '<div style="font-size:14px;font-weight:800;color:#0F172A;">' + (isLoadingDt ? 'Jurnallar yüklənir...' : 'Jurnal tapılmadı') + '</div>' +
            '<div style="font-size:12px;color:#64748B;margin-top:3px;">' + (isLoadingDt ? 'Zəhmət olmasa gözləyin' : 'Filtr bölməsindən sinif, müəllim və ya tədris ilini yoxlayın') + '</div>' +
          '</div>';
      } else {
        filtered.forEach(function(it) {
          cardsHtml +=
            '<div class="jrm-card">' +
              '<div class="jrm-card-top">' +
                '<div class="jrm-badges-left">' +
                  '<span class="jrm-class-badge">' + it.className + '</span>' +
                  (it.groupName ? '<span class="jrm-group-badge">' + it.groupName + '</span>' : '') +
                '</div>' +
                (it.totalHours ? '<span class="jrm-hours-badge"><i class="far fa-clock me-1"></i>' + it.totalHours + '</span>' : '') +
              '</div>' +
              '<div class="jrm-subject-title">' + it.subjectTitle + '</div>' +
              '<div class="jrm-teacher-row"><i class="fas fa-user-tie" style="color:#64748B;"></i> ' + it.teachers + '</div>' +
              '<div class="jrm-card-actions">' +
                (it.openHref ? '<a href="' + it.openHref + '" class="jrm-btn-open"><i class="fas fa-table"></i> Jurnalı Aç</a>' : '') +
                (it.manageHref ? '<a href="' + it.manageHref + '" class="jrm-btn-manage"><i class="fas fa-cog"></i> İdarə</a>' : '') +
                (it.fmBtn ? '<button type="button" class="jrm-btn-fm" data-idx="' + it.idx + '" title="Fors-Major"><i class="fas fa-exclamation-triangle"></i></button>' : '') +
              '</div>' +
            '</div>';
        });
      }
      cardsHtml += '</div>';

      var pagHtml = '';
      if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable && window.jQuery.fn.DataTable.isDataTable('#journal_table')) {
        var info = window.jQuery('#journal_table').DataTable().page.info();
        if (info && info.pages > 1) {
          pagHtml =
            '<div class="jrm-pagination">' +
              '<button type="button" class="jrm-page-btn" id="jrm-prev-btn" ' + (info.page <= 0 ? 'disabled' : '') + '><i class="fas fa-chevron-left"></i> Əvvəlki</button>' +
              '<span class="jrm-page-info">' + (info.page + 1) + ' / ' + info.pages + '</span>' +
              '<button type="button" class="jrm-page-btn" id="jrm-next-btn" ' + (info.page >= info.pages - 1 ? 'disabled' : '') + '>Növbəti <i class="fas fa-chevron-right"></i></button>' +
            '</div>';
        }
      }

      root.innerHTML = headerHtml + searchHtml + cardsHtml + pagHtml;

      // Bind Events
      var fBtn = document.getElementById('jrm-filter-toggle');
      if (fBtn) {
        fBtn.addEventListener('click', function() {
          filtersOpen = !filtersOpen;
          document.body.classList.toggle('jrm-filters-open', filtersOpen);
          fBtn.classList.toggle('active', filtersOpen);
        });
      }

      var sBox = document.getElementById('jrm-search-box');
      var sClear = document.getElementById('jrm-search-clear');
      if (sBox && sClear) {
        if (sBox.value) sClear.style.display = 'inline-flex';
        sBox.addEventListener('input', function(e) {
          currentSearch = e.target.value;
          ensureCleanInitialFilter();
    buildJournalUI();
          var nextIn = document.getElementById('jrm-search-box');
          if (nextIn) { nextIn.focus(); nextIn.setSelectionRange(currentSearch.length, currentSearch.length); }
        });
        sClear.addEventListener('click', function() {
          currentSearch = '';
          ensureCleanInitialFilter();
    buildJournalUI();
        });
      }

      document.querySelectorAll('.jrm-btn-fm').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var idx = parseInt(btn.getAttribute('data-idx'), 10);
          var it = items[idx];
          if (it && it.fmBtn) triggerReal(it.fmBtn);
        });
      });

      var prevBtn = document.getElementById('jrm-prev-btn');
      var nextBtn = document.getElementById('jrm-next-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', function() {
          window.jQuery('#journal_table').DataTable().page('previous').draw('page');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function() {
          window.jQuery('#journal_table').DataTable().page('next').draw('page');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      isBuilding = false;
    }

    ensureCleanInitialFilter();
    buildJournalUI();

    if (window.jQuery) {
      window.jQuery(document).on('draw.dt', function(e, settings) {
        if (settings && settings.sTableId === 'journal_table') {
          setTimeout(buildJournalUI, 40);
        }
      });
    }

    var tbl = document.getElementById('journal_table');
    if (tbl) {
      var obs = new MutationObserver(function() {
        if (!isBuilding) setTimeout(buildJournalUI, 60);
      });
      obs.observe(tbl, { childList: true, subtree: true });
    }
  })();
`;
