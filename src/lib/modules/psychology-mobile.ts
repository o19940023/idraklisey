/**
 * Psixoloji Əməliyyatlar — 2026–2027 Native Mobile Module
 * Covers ALL 4 pages under "Psixoloji əməliyyatlar":
 *  1) /panel/psicology/psicology_results (Psixoloji Nəticələr)
 *  2) /panel/psicology/student_first_time_applications (İlkin Müayinələr)
 *  3) /panel/psicology/transition_exceptions (Bölmə Dəyişikliyi / Keçid İstisnaları)
 *  4) /panel/psicology/psicology_creterions (Psixoloji Meyarlar)
 *
 * 100% Mobile-Only — Converts DataTables into native mobile touch cards while
 * forwarding every real button click (Add, Edit, Evaluate, PDF, Note, Delete, Export)
 * and ensuring generous bottom clearance above the native tab bar.
 */

export const PSYCHOLOGY_MOBILE_CSS = `
  body.idrak-psy-ops-mobile {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  body.idrak-psy-ops-mobile .page-content {
    padding: 0 12px calc(120px + env(safe-area-inset-bottom, 16px)) 12px !important;
    margin-top: 0 !important;
    background: #F4F7FC !important;
  }

  body.idrak-psy-ops-mobile .page-content > .container-fluid {
    padding: 0 !important;
  }

  /* Hide desktop page-title-box (replaced by Deep Indigo/Violet Native Header) */
  body.idrak-psy-ops-mobile .page-content > .container-fluid > .row:first-of-type {
    display: none !important;
  }

  /* =========================================================
     EXECUTIVE VIOLET-INDIGO NATIVE HEADER
     ========================================================= */
  #idrak-psyops-hero {
    background: linear-gradient(155deg, #1E1B4B 0%, #312E81 55%, #5B21B6 100%) !important;
    margin: 0 -12px 14px -12px !important;
    padding: 10px 14px 16px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(30, 27, 75, 0.24) !important;
    color: #FFFFFF !important;
  }

  .idrak-psyops-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .idrak-psyops-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #EDE9FE !important;
    border-radius: 999px !important;
    padding: 5px 11px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
  }

  .idrak-psyops-title {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    margin: 0 0 4px 0 !important;
    line-height: 1.25 !important;
  }

  .idrak-psyops-sub {
    font-size: 12px !important;
    color: rgba(226, 232, 240, 0.85) !important;
    margin: 0 0 12px 0 !important;
    line-height: 1.38 !important;
  }

  .idrak-psyops-actions {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .idrak-psyops-btn {
    border: none !important;
    border-radius: 12px !important;
    min-height: 40px !important;
    padding: 8px 13px !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    cursor: pointer !important;
  }

  .idrak-psyops-btn.primary {
    flex: 1 1 auto !important;
    background: #FFFFFF !important;
    color: #1E1B4B !important;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2) !important;
  }

  .idrak-psyops-btn.ghost {
    background: rgba(255, 255, 255, 0.14) !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    color: #FFFFFF !important;
  }

  /* Glass Search Input inside Hero */
  .idrak-psyops-search {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.11) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    border-radius: 13px !important;
    padding: 4px 12px !important;
  }

  .idrak-psyops-search input {
    flex: 1 !important;
    background: transparent !important;
    border: none !important;
    outline: none !important;
    color: #FFFFFF !important;
    font-size: 14px !important;
    height: 36px !important;
  }

  .idrak-psyops-search input::placeholder {
    color: rgba(226, 232, 240, 0.65) !important;
  }

  /* =========================================================
     FILTER CARDS & NAV PILLS (TOUCH-FRIENDLY SCROLLABLE)
     ========================================================= */
  body.idrak-psy-ops-mobile .card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 18px !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 12px !important;
  }

  body.idrak-psy-ops-mobile .card-body {
    padding: 13px !important;
  }

  body.idrak-psy-ops-mobile .nav-pills {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    gap: 7px !important;
    padding-bottom: 4px !important;
    margin-bottom: 12px !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
  }

  body.idrak-psy-ops-mobile .nav-pills::-webkit-scrollbar {
    display: none !important;
  }

  body.idrak-psy-ops-mobile .nav-pills .nav-item {
    flex: 0 0 auto !important;
  }

  body.idrak-psy-ops-mobile .nav-pills .nav-link {
    border-radius: 999px !important;
    padding: 8px 14px !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    white-space: nowrap !important;
    background: #F1F5F9 !important;
    color: #334155 !important;
    border: 1px solid #E2E8F0 !important;
    width: auto !important;
  }

  body.idrak-psy-ops-mobile .nav-pills .nav-link.active {
    background: #4F46E5 !important;
    color: #FFFFFF !important;
    border-color: #4F46E5 !important;
    box-shadow: 0 4px 12px rgba(79, 70, 229, 0.28) !important;
  }

  body.idrak-psy-ops-mobile select.form-select,
  body.idrak-psy-ops-mobile input.form-control,
  body.idrak-psy-ops-mobile textarea.form-control {
    font-size: 15px !important;
    min-height: 44px !important;
    border-radius: 12px !important;
  }

  /* Hide raw desktop table wrapper when native cards are active */
  body.idrak-psy-ops-mobile .dataTables_wrapper .dataTables_filter,
  body.idrak-psy-ops-mobile .dataTables_wrapper .dataTables_length,
  body.idrak-psy-ops-mobile .dataTables_wrapper .dt-buttons,
  body.idrak-psy-ops-mobile .idrak-psy-dt-hidden {
    display: none !important;
  }

  /* =========================================================
     NATIVE MOBILE CARDS FOR DATATABLE ROWS
     ========================================================= */
  .idrak-psy-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    margin-bottom: 10px !important;
  }

  .idrak-psy-row-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-left: 4px solid #6D28D9 !important;
    border-radius: 16px !important;
    padding: 13px !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
  }

  .idrak-psy-rc-head {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 8px !important;
  }

  .idrak-psy-rc-title {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.3 !important;
  }

  .idrak-psy-rc-badge {
    flex-shrink: 0 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
    background: #EDE9FE !important;
    color: #5B21B6 !important;
  }

  .idrak-psy-rc-meta {
    display: flex !important;
    flex-direction: column !important;
    gap: 4px !important;
    background: #F8FAFC !important;
    border: 1px solid #EEF2F7 !important;
    border-radius: 11px !important;
    padding: 8px 10px !important;
    margin-bottom: 10px !important;
  }

  .idrak-psy-rc-kv {
    display: flex !important;
    justify-content: space-between !important;
    align-items: flex-start !important;
    gap: 10px !important;
    font-size: 12px !important;
    line-height: 1.35 !important;
  }

  .idrak-psy-rc-k {
    color: #64748B !important;
    font-weight: 600 !important;
    flex-shrink: 0 !important;
  }

  .idrak-psy-rc-v {
    color: #0F172A !important;
    font-weight: 700 !important;
    text-align: right !important;
    word-break: break-word !important;
  }

  .idrak-psy-rc-actions {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 7px !important;
  }

  .idrak-psy-act-btn {
    flex: 1 1 auto !important;
    min-height: 38px !important;
    border-radius: 11px !important;
    border: 1px solid #CBD5E1 !important;
    background: #F8FAFC !important;
    color: #1E293B !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    padding: 6px 10px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    text-decoration: none !important;
  }

  .idrak-psy-act-btn.primary {
    background: #4F46E5 !important;
    border-color: #4F46E5 !important;
    color: #FFFFFF !important;
  }

  .idrak-psy-act-btn.success {
    background: #059669 !important;
    border-color: #059669 !important;
    color: #FFFFFF !important;
  }

  .idrak-psy-act-btn.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  .idrak-psy-act-btn.warning {
    background: #FEF3C7 !important;
    border-color: #FCD34D !important;
    color: #92400E !important;
  }

  .idrak-psy-act-btn.info {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .idrak-psy-empty {
    text-align: center !important;
    padding: 28px 16px !important;
    color: #64748B !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px dashed #CBD5E1 !important;
  }

  /* Pagination clearance above bottom tab bar */
  body.idrak-psy-ops-mobile .dataTables_paginate {
    margin-top: 8px !important;
    margin-bottom: 18px !important;
    display: flex !important;
    justify-content: center !important;
  }

  /* =========================================================
     MODALS: ENSURE ZERO OVERLAP WITH BOTTOM TAB BAR
     ========================================================= */
  body.idrak-psy-ops-mobile .modal {
    z-index: 10050 !important;
    padding-bottom: calc(84px + env(safe-area-inset-bottom, 16px)) !important;
  }

  body.idrak-psy-ops-mobile .modal-dialog {
    margin: 10px !important;
    max-width: calc(100% - 20px) !important;
  }

  body.idrak-psy-ops-mobile .modal-content {
    display: flex !important;
    flex-direction: column !important;
    border-radius: 22px !important;
    border: none !important;
    overflow: hidden !important;
    max-height: calc(100vh - 110px - env(safe-area-inset-bottom, 16px)) !important;
  }

  body.idrak-psy-ops-mobile .modal-body {
    flex: 1 1 auto !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    padding-bottom: 24px !important;
  }

  body.idrak-psy-ops-mobile .modal-footer {
    flex-shrink: 0 !important;
    padding: 12px 16px calc(14px + env(safe-area-inset-bottom, 8px)) 16px !important;
    display: flex !important;
    gap: 8px !important;
  }

  body.idrak-psy-ops-mobile .modal-footer .btn {
    flex: 1 !important;
    min-height: 44px !important;
    border-radius: 12px !important;
    font-weight: 700 !important;
  }
`;

export const PSYCHOLOGY_MOBILE_JS = `
  (function () {
    try {
      var path = (window.location.pathname || '').toLowerCase();
      if (path.indexOf('/psicology/') === -1) return;
      if (path.indexOf('/export/') !== -1 || path.indexOf('/print') !== -1) return;

      document.body.classList.add('idrak-psy-ops-mobile');

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      var pageMeta = {
        badge: 'Psixoloji Əməliyyatlar',
        title: 'Psixoloji Xidmət',
        sub: 'Şagird müayinələri və psixoloji dəyərləndirmə'
      };

      if (path.indexOf('psicology_results') !== -1) {
        pageMeta = {
          badge: 'Psixoloji Nəticələr',
          title: 'Psixoloji Nəticələr və Müayinə',
          sub: 'Gözləyən yoxlamalar, müayinə nəticələri və PDF hesabatlar.'
        };
      } else if (path.indexOf('student_first_time_applications') !== -1) {
        pageMeta = {
          badge: 'İlkin Müayinələr',
          title: 'İlkin Psixoloji Müraciətlər',
          sub: 'Yeni qəbul olan şagirdlərin psixoloji müayinə növbəsi.'
        };
      } else if (path.indexOf('transition_exceptions') !== -1) {
        pageMeta = {
          badge: 'Keçid İstisnaları',
          title: 'Bölmə Dəyişikliyi (Psixoloq)',
          sub: 'Bölmə və sinif keçidi üzrə psixoloji dəyərləndirmə.'
        };
      } else if (path.indexOf('psicology_creterions') !== -1) {
        pageMeta = {
          badge: 'Psixoloji Meyarlar',
          title: 'Psixoloji Qiymətləndirmə Meyarları',
          sub: 'Müayinə meyarları və qiymətləndirmə şkalaları.'
        };
      }

      if (!document.getElementById('idrak-psyops-hero')) {
        var addBtnOrig = document.getElementById('open-create-modal');
        var exportBtnOrig = document.querySelector('.page-title-right .buttons-excel, .page-title-right a[href*="export"], .page-title-right button.dropdown-toggle');

        var hero = document.createElement('div');
        hero.id = 'idrak-psyops-hero';
        hero.innerHTML =
          '<div class="idrak-psyops-top">' +
            '<span class="idrak-psyops-badge"><i class="fas fa-brain"></i> ' + pageMeta.badge + '</span>' +
            '<button type="button" class="idrak-psyops-btn ghost" id="idrak-psyops-refresh" style="min-height:32px;padding:4px 10px;font-size:11px;"><i class="fas fa-sync-alt"></i> Yenilə</button>' +
          '</div>' +
          '<h1 class="idrak-psyops-title">' + pageMeta.title + '</h1>' +
          '<p class="idrak-psyops-sub">' + pageMeta.sub + '</p>' +
          ((addBtnOrig || exportBtnOrig)
            ? '<div class="idrak-psyops-actions">' +
                (addBtnOrig ? '<button type="button" class="idrak-psyops-btn primary" id="idrak-psyops-add"><i class="fas fa-plus"></i> Əlavə et</button>' : '') +
                (exportBtnOrig ? '<button type="button" class="idrak-psyops-btn ghost" id="idrak-psyops-export"><i class="fas fa-file-excel"></i> İxrac</button>' : '') +
              '</div>'
            : '') +
          '<div class="idrak-psyops-search">' +
            '<i class="fas fa-search" style="color:rgba(226,232,240,0.7);font-size:13px;"></i>' +
            '<input type="text" id="idrak-psyops-search-inp" placeholder="Ad, soyad, sinif və ya məzmun axtar..." />' +
          '</div>';

        container.insertBefore(hero, container.firstChild);

        var addProxy = document.getElementById('idrak-psyops-add');
        if (addProxy && addBtnOrig) {
          addProxy.addEventListener('click', function () { addBtnOrig.click(); });
        }
        var expProxy = document.getElementById('idrak-psyops-export');
        if (expProxy && exportBtnOrig) {
          expProxy.addEventListener('click', function () { exportBtnOrig.click(); });
        }
        var refBtn = document.getElementById('idrak-psyops-refresh');
        if (refBtn) {
          refBtn.addEventListener('click', function () { window.location.reload(); });
        }

        var searchInp = document.getElementById('idrak-psyops-search-inp');
        var searchTimer = null;
        if (searchInp) {
          searchInp.addEventListener('input', function () {
            var q = (searchInp.value || '').trim().toLowerCase();
            // Client-side instant card filter
            document.querySelectorAll('.idrak-psy-row-card').forEach(function (card) {
              var txt = (card.textContent || '').toLowerCase();
              card.style.display = (!q || txt.indexOf(q) !== -1) ? '' : 'none';
            });
            // Also trigger active DataTable search
            clearTimeout(searchTimer);
            searchTimer = setTimeout(function () {
              document.querySelectorAll('.dataTables_filter input').forEach(function (dtInp) {
                if (dtInp.value !== searchInp.value) {
                  dtInp.value = searchInp.value;
                  dtInp.dispatchEvent(new Event('input', { bubbles: true }));
                  dtInp.dispatchEvent(new Event('keyup', { bubbles: true }));
                }
              });
            }, 300);
          });
        }
      }

      // Render native mobile cards for every DataTable on the page
      function buildCardsForTable(table) {
        if (!table) return;
        var wrap = table.closest('.dataTables_wrapper') || table.closest('.table-responsive') || table.parentElement;
        if (!wrap) return;

        var tableBox = table.closest('.table-responsive') || table;
        tableBox.classList.add('idrak-psy-dt-hidden');

        var listId = 'idrak-psy-cards-' + (table.id || 'dt');
        var list = document.getElementById(listId);
        if (!list) {
          list = document.createElement('div');
          list.id = listId;
          list.className = 'idrak-psy-cards-list';
          tableBox.parentNode.insertBefore(list, tableBox);
        }

        var headers = Array.from(table.querySelectorAll('thead th')).map(function (th) {
          return (th.textContent || '').replace(/\\s+/g, ' ').trim();
        });

        var rows = Array.from(table.querySelectorAll('tbody tr'));
        list.innerHTML = '';

        var isEmpty = rows.length === 0 || (rows.length === 1 && rows[0].querySelector('.dataTables_empty'));
        if (isEmpty) {
          list.innerHTML = '<div class="idrak-psy-empty"><i class="fas fa-inbox fa-lg mb-2 d-block text-muted"></i>Hazırda qeyd tapılmadı.</div>';
          return;
        }

        rows.forEach(function (tr) {
          var tds = Array.from(tr.children);
          if (tds.length === 0) return;

          var titleText = '';
          var badgeText = '';
          var metaHtml = '';
          var actionBtns = [];

          tds.forEach(function (td, idx) {
            var h = headers[idx] || ('Məlumat ' + (idx + 1));
            var hLow = h.toLowerCase();
            var isActionCol = hLow.indexOf('əməliyyat') !== -1 || hLow.indexOf('emeliyyat') !== -1 || (idx === tds.length - 1 && td.querySelector('a, button'));
            var cellButtons = Array.from(td.querySelectorAll(isActionCol ? 'a, button' : 'button, a.btn, [data-bs-toggle="modal"], .btn-update-stage, .add-psicology-result-btn, .view-note'));

            if (cellButtons.length > 0) {
              cellButtons.forEach(function (origEl) {
                var lbl = (origEl.textContent || origEl.getAttribute('title') || origEl.getAttribute('data-bs-original-title') || '').replace(/\\s+/g, ' ').trim();
                var icoHtml = origEl.querySelector('i') ? origEl.querySelector('i').outerHTML : '';
                if (!lbl) {
                  if (icoHtml.indexOf('edit') !== -1 || icoHtml.indexOf('pen') !== -1) lbl = 'Düzəlt';
                  else if (icoHtml.indexOf('pdf') !== -1 || icoHtml.indexOf('print') !== -1) lbl = 'PDF';
                  else if (icoHtml.indexOf('trash') !== -1) lbl = 'Sil';
                  else if (icoHtml.indexOf('plus') !== -1) lbl = 'Əlavə et';
                  else if (icoHtml.indexOf('eye') !== -1) lbl = 'Bax';
                  else lbl = 'Aç';
                }

                var oCls = origEl.className || '';
                if (!isActionCol && oCls.indexOf('btn-update-stage') !== -1 && h && h !== '#') {
                  lbl = h + ': ' + lbl;
                }

                var cls = 'idrak-psy-act-btn';
                if (oCls.indexOf('btn-success') !== -1 || oCls.indexOf('add-psicology') !== -1) cls += ' success';
                else if (oCls.indexOf('btn-warning') !== -1 || oCls.indexOf('btn-soft-warning') !== -1) cls += ' warning';
                else if (oCls.indexOf('btn-danger') !== -1 || oCls.indexOf('delete') !== -1) cls += ' danger';
                else if (oCls.indexOf('btn-info') !== -1 || oCls.indexOf('btn-soft-info') !== -1) cls += ' info';
                else if (oCls.indexOf('btn-primary') !== -1 || oCls.indexOf('edit') !== -1) cls += ' primary';

                actionBtns.push({ orig: origEl, label: lbl, ico: icoHtml, cls: cls });
              });

              if (isActionCol) return;

              // Check if cell also contains meaningful non-button text (e.g. date/note next to button)
              var tdClone = td.cloneNode(true);
              tdClone.querySelectorAll('button, a.btn, [data-bs-toggle="modal"], .btn-update-stage, .add-psicology-result-btn, .view-note').forEach(function (el) {
                el.remove();
              });
              var restTxt = (tdClone.textContent || '').replace(/\\s+/g, ' ').trim();
              if (!restTxt) return;
              metaHtml += '<div class="idrak-psy-rc-kv">' +
                '<span class="idrak-psy-rc-k">' + h + '</span>' +
                '<span class="idrak-psy-rc-v">' + restTxt + '</span>' +
              '</div>';
              return;
            }

            var valTxt = (td.textContent || '').replace(/\\s+/g, ' ').trim();
            if (!valTxt || h === '#' || hLow === 'sıra') return;

            var badgeEl = td.querySelector('.badge');
            if (!badgeText && badgeEl) {
              badgeText = (badgeEl.textContent || '').trim();
            }

            if (!titleText && (hLow.indexOf('şagird') !== -1 || hLow.indexOf('ad') !== -1 || hLow.indexOf('meyar') !== -1 || idx <= 1)) {
              titleText = valTxt;
            } else {
              metaHtml += '<div class="idrak-psy-rc-kv">' +
                '<span class="idrak-psy-rc-k">' + h + '</span>' +
                '<span class="idrak-psy-rc-v">' + valTxt + '</span>' +
              '</div>';
            }
          });

          var card = document.createElement('div');
          card.className = 'idrak-psy-row-card';
          card.innerHTML =
            '<div class="idrak-psy-rc-head">' +
              '<div class="idrak-psy-rc-title">' + (titleText || 'Qeyd') + '</div>' +
              (badgeText ? '<span class="idrak-psy-rc-badge">' + badgeText + '</span>' : '') +
            '</div>' +
            (metaHtml ? '<div class="idrak-psy-rc-meta">' + metaHtml + '</div>' : '') +
            (actionBtns.length ? '<div class="idrak-psy-rc-actions"></div>' : '');

          if (actionBtns.length) {
            var actWrap = card.querySelector('.idrak-psy-rc-actions');
            actionBtns.forEach(function (ab) {
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = ab.cls;
              btn.innerHTML = (ab.ico ? ab.ico + ' ' : '') + ab.label;
              btn.addEventListener('click', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                ab.orig.click();
              });
              actWrap.appendChild(btn);
            });
          }

          list.appendChild(card);
        });
      }

      function attachObservers() {
        document.querySelectorAll('table.dataTable').forEach(function (tbl) {
          buildCardsForTable(tbl);
          if (!tbl.__idrakPsyObs) {
            tbl.__idrakPsyObs = true;
            var tbody = tbl.querySelector('tbody') || tbl;
            var obs = new MutationObserver(function () { buildCardsForTable(tbl); });
            obs.observe(tbody, { childList: true, subtree: true });
          }
        });
      }

      attachObservers();
      setTimeout(attachObservers, 600);
      setTimeout(attachObservers, 1400);

      // Re-render cards when switching Bootstrap tabs on psicology_results
      document.querySelectorAll('[data-bs-toggle="tab"]').forEach(function (tabEl) {
        tabEl.addEventListener('shown.bs.tab', function () {
          setTimeout(attachObservers, 250);
        });
      });
    } catch (e) {}
  })();
`;
