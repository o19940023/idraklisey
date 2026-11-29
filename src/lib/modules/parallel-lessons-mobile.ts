/**
 * Paralel və Qrup Dərsləri — Native Mobile Redesign
 * (/panel/academic/parallel-lessons)
 *
 * Preserves 100% of real KPIs, List/Grid view switcher, filters,
 * Create/Edit/Delete parallel assignments, and Bottom Sheet modals.
 */

export const PARALLEL_LESSONS_MOBILE_CSS = `
  /* =========================================================
     PARALEL VƏ QRUP DƏRSLƏRİ — NATIVE MOBILE REDESIGN
     ========================================================= */
  body.idrak-parallel-mobile {
    background: #F4F6FB !important;
  }
  body.idrak-parallel-mobile #pageContent {
    padding: 8px 12px 96px 12px !important;
    background: #F4F6FB !important;
  }

  /* Hide desktop chrome replaced by native mobile shell */
  body.idrak-parallel-mobile .page-title-box,
  body.idrak-parallel-mobile .row:has(.avatar-md),
  body.idrak-parallel-mobile .card:has(#parallel-filter-form),
  body.idrak-parallel-mobile #view-list-container {
    display: none !important;
  }

  /* Show real Filter Form cleanly when user toggles Filter */
  body.idrak-parallel-mobile.plm-filters-open .card:has(#parallel-filter-form) {
    display: block !important;
    border-radius: 16px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
  }

  /* Header Card */
  .plm-header-card {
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
  .plm-header-left {
    display: flex;
    align-items: center;
    gap: 11px;
    min-width: 0;
  }
  .plm-header-icon {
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
  .plm-header-title {
    font-size: 15.5px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin: 0;
  }
  .plm-header-sub {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.8);
    margin-top: 2px;
  }
  .plm-header-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .plm-filter-btn {
    width: 36px;
    height: 36px;
    border-radius: 11px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    background: rgba(255, 255, 255, 0.15);
    color: #FFFFFF;
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .plm-filter-btn.active {
    background: #FFFFFF;
    color: #1E3A8A;
  }
  .plm-add-btn {
    background: #10B981;
    border: none;
    color: #FFFFFF;
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 12.5px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.35);
    cursor: pointer;
  }
  .plm-add-btn:active {
    transform: scale(0.96);
  }

  /* 2x2 Compact KPI Grid */
  .plm-kpi-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    margin-bottom: 10px;
  }
  .plm-kpi-card {
    background: #FFFFFF;
    border-radius: 14px;
    border: 1px solid rgba(15, 23, 42, 0.06);
    padding: 10px 12px;
    display: flex;
    align-items: center;
    gap: 9px;
    box-shadow: 0 2px 7px rgba(15, 23, 42, 0.03);
  }
  .plm-kpi-icon {
    width: 32px;
    height: 32px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    flex-shrink: 0;
  }
  .plm-kpi-val {
    font-size: 15px;
    font-weight: 900;
    color: #0F172A;
    line-height: 1.15;
  }
  .plm-kpi-lbl {
    font-size: 10px;
    font-weight: 700;
    color: #64748B;
    margin-top: 1px;
  }

  /* Segmented View Switcher (Siyahı vs Grid) */
  .plm-view-switch {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    background: #E2E8F0;
    padding: 4px;
    border-radius: 13px;
    margin-bottom: 10px;
  }
  .plm-view-tab {
    height: 35px;
    border-radius: 10px;
    border: none;
    background: transparent;
    color: #475569;
    font-size: 12.5px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .plm-view-tab.active {
    background: #FFFFFF;
    color: #1E3A8A;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
  }

  /* Search Input */
  .plm-search-wrap {
    position: relative;
    margin-bottom: 10px;
  }
  .plm-search-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #94A3B8;
    font-size: 13px;
    pointer-events: none;
  }
  .plm-search-input {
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
  .plm-search-clear {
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

  /* Parallel Group Cards */
  .plm-cards-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .plm-card {
    background: #FFFFFF;
    border-radius: 17px;
    border: 1px solid rgba(15, 23, 42, 0.06);
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
    padding: 13px 14px;
  }
  .plm-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }
  .plm-class-badge {
    background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%);
    color: #FFFFFF;
    font-size: 12.5px;
    font-weight: 900;
    padding: 4px 10px;
    border-radius: 8px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .plm-type-badge {
    font-size: 11px;
    font-weight: 800;
    padding: 3px 9px;
    border-radius: 8px;
    background: #EFF6FF;
    color: #1D4ED8;
    border: 1px solid #DBEAFE;
  }
  .plm-hours-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 9px;
  }
  .plm-hour-chip {
    font-size: 11px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 7px;
    background: #F1F5F9;
    color: #334155;
  }

  /* Sub-items (Subjects / Teachers / Groups inside the parallel bundle) */
  .plm-subitems {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-bottom: 10px;
    border-bottom: 1px solid #F1F5F9;
  }
  .plm-subitem {
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-radius: 12px;
    padding: 9px 11px;
  }
  .plm-subitem-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    margin-bottom: 4px;
  }
  .plm-subitem-subj {
    font-size: 13px;
    font-weight: 800;
    color: #0F172A;
  }
  .plm-subitem-hrs {
    font-size: 11px;
    font-weight: 800;
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    color: #1E293B;
    padding: 2px 7px;
    border-radius: 6px;
  }
  .plm-subitem-meta {
    font-size: 11.5px;
    color: #475569;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 6px;
  }

  /* Card Actions */
  .plm-card-actions {
    display: flex;
    gap: 8px;
    padding-top: 10px;
  }
  .plm-act-btn {
    flex: 1;
    height: 36px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 800;
    border: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    cursor: pointer;
  }
  .plm-act-edit {
    background: #EFF6FF;
    color: #1D4ED8;
    border: 1px solid #BFDBFE;
  }
  .plm-act-del {
    background: #FEF2F2;
    color: #DC2626;
    border: 1px solid #FECACA;
  }
  .plm-empty {
    background: #FFFFFF;
    border-radius: 18px;
    border: 1px dashed #CBD5E1;
    padding: 36px 20px;
    text-align: center;
  }

  /* Grid View Mobile Polish */
  body.idrak-parallel-mobile #view-grid-container .card {
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
  }

  /* Create/Edit Parallel Modal -> Native Bottom Sheet */
  body.idrak-parallel-mobile .modal .modal-dialog {
    margin: 0 !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    max-width: 100% !important;
    width: 100% !important;
  }
  body.idrak-parallel-mobile .modal .modal-content {
    border-radius: 24px 24px 0 0 !important;
    border: none !important;
    max-height: 88vh !important;
    overflow-y: auto !important;
  }
`;

export const PARALLEL_LESSONS_MOBILE_JS = `
  (function initParallelLessonsMobile() {
    var path = window.location.pathname;
    if (!path.includes('/panel/academic/parallel-lessons')) {
      return;
    }

    document.body.classList.add('idrak-parallel-mobile');

    var filtersOpen = false;
    var searchQuery = '';

    function triggerReal(el) {
      if (!el) return;
      if (window.jQuery) window.jQuery(el).trigger('click');
      else el.click();
    }

    function isGridActive() {
      var gridEl = document.getElementById('view-grid-container');
      return gridEl && gridEl.style.display !== 'none';
    }

    function parseKpis() {
      var kpiCards = document.querySelectorAll('.row:has(.avatar-md) .card');
      var res = [];
      kpiCards.forEach(function(card) {
        var lbl = card.querySelector('span.text-uppercase');
        var val = card.querySelector('h4');
        res.push({
          label: lbl ? lbl.textContent.trim() : '',
          value: val ? val.textContent.trim() : '0'
        });
      });
      return res;
    }

    function parseRows() {
      var rows = document.querySelectorAll('#parallelLessonsTable tbody tr');
      var items = [];
      rows.forEach(function(tr, idx) {
        var tds = tr.querySelectorAll('td');
        if (tds.length < 7) return;

        var className = tds[1].textContent.replace(/\\s+/g, ' ').trim();
        var typeLabel = tds[2].textContent.replace(/\\s+/g, ' ').trim();
        var dailyHours = tds[4].textContent.replace(/\\s+/g, ' ').trim();
        var weeklyHours = tds[5].textContent.replace(/\\s+/g, ' ').trim();

        var subItems = [];
        tds[3].querySelectorAll('.p-2.border.rounded-3').forEach(function(box) {
          var subjEl = box.querySelector('.fw-bold.text-dark');
          var hrsEl = box.querySelector('.badge.bg-light');
          var teacherEl = box.querySelector('.text-truncate');
          var groupEl = box.querySelector('.badge.bg-secondary-subtle');
          var stuEl = box.querySelector('.pt-1 .text-muted');
          subItems.push({
            subject: subjEl ? subjEl.textContent.trim() : '-',
            hours: hrsEl ? hrsEl.textContent.trim() : '',
            teacher: teacherEl ? teacherEl.textContent.trim() : '',
            group: groupEl ? groupEl.textContent.trim() : '',
            students: stuEl ? stuEl.textContent.trim() : ''
          });
        });

        var editBtn = tds[6].querySelector('.btn-edit-parallel');
        var delBtn = tds[6].querySelector('.btn-delete-parallel');

        items.push({
          idx: idx,
          className: className,
          typeLabel: typeLabel,
          dailyHours: dailyHours,
          weeklyHours: weeklyHours,
          subItems: subItems,
          editBtn: editBtn,
          delBtn: delBtn
        });
      });
      return items;
    }

    function renderParallelUI() {
      var container = document.querySelector('#pageContent .container-fluid');
      if (!container) return;

      var root = document.getElementById('idrak-parallel-mobile-root');
      if (!root) {
        root = document.createElement('div');
        root.id = 'idrak-parallel-mobile-root';
        container.insertBefore(root, container.firstChild);
      }

      var kpis = parseKpis();
      var rows = parseRows();
      var gridActive = isGridActive();

      var headerHtml =
        '<div class="plm-header-card">' +
          '<div class="plm-header-left">' +
            '<div class="plm-header-icon"><i class="fas fa-object-group"></i></div>' +
            '<div>' +
              '<h2 class="plm-header-title">Paralel Dərslər</h2>' +
              '<div class="plm-header-sub">' + rows.length + ' paralel qrup / paket</div>' +
            '</div>' +
          '</div>' +
          '<div class="plm-header-actions">' +
            '<button type="button" class="plm-filter-btn ' + (filtersOpen ? 'active' : '') + '" id="plm-filter-toggle" title="Filtr"><i class="fas fa-filter"></i></button>' +
            '<button type="button" class="plm-add-btn" id="plm-create-btn"><i class="fas fa-plus"></i> Yeni</button>' +
          '</div>' +
        '</div>';

      var kpiMeta = [
        { bg: '#EFF6FF', color: '#2563EB', icon: 'fa-layer-group' },
        { bg: '#ECFDF5', color: '#059669', icon: 'fa-users-cog' },
        { bg: '#E0F2FE', color: '#0284C7', icon: 'fa-columns' },
        { bg: '#FFFBEB', color: '#D97706', icon: 'fa-random' }
      ];
      var kpiHtml = '<div class="plm-kpi-grid">';
      kpis.forEach(function(k, i) {
        var m = kpiMeta[i % kpiMeta.length];
        kpiHtml +=
          '<div class="plm-kpi-card">' +
            '<div class="plm-kpi-icon" style="background:' + m.bg + ';color:' + m.color + ';"><i class="fas ' + m.icon + '"></i></div>' +
            '<div>' +
              '<div class="plm-kpi-val">' + k.value + '</div>' +
              '<div class="plm-kpi-lbl">' + k.label + '</div>' +
            '</div>' +
          '</div>';
      });
      kpiHtml += '</div>';

      var viewSwitchHtml =
        '<div class="plm-view-switch">' +
          '<button type="button" class="plm-view-tab ' + (!gridActive ? 'active' : '') + '" id="plm-tab-list"><i class="fas fa-list-ul"></i> Siyahı</button>' +
          '<button type="button" class="plm-view-tab ' + (gridActive ? 'active' : '') + '" id="plm-tab-grid"><i class="fas fa-th"></i> Cədvəl (Grid)</button>' +
        '</div>';

      var listSectionHtml = '';
      if (!gridActive) {
        listSectionHtml +=
          '<div class="plm-search-wrap">' +
            '<i class="fas fa-search plm-search-icon"></i>' +
            '<input type="text" class="plm-search-input" id="plm-search-input" placeholder="Sinif, fənn və ya müəllim axtar..." value="' + searchQuery + '">' +
            '<button type="button" class="plm-search-clear" id="plm-search-clear"><i class="fas fa-times"></i></button>' +
          '</div>';

        var q = searchQuery.toLowerCase();
        var filtered = rows.filter(function(r) {
          if (!q) return true;
          var blob = (r.className + ' ' + r.typeLabel + ' ' + r.subItems.map(function(s) { return s.subject + ' ' + s.teacher + ' ' + s.group; }).join(' ')).toLowerCase();
          return blob.includes(q);
        });

        listSectionHtml += '<div class="plm-cards-list">';
        if (filtered.length === 0) {
          listSectionHtml +=
            '<div class="plm-empty">' +
              '<div style="font-size:28px;color:#94A3B8;margin-bottom:8px;"><i class="fas fa-layer-group"></i></div>' +
              '<div style="font-size:14px;font-weight:800;color:#0F172A;">Paralel dərs tapılmadı</div>' +
              '<div style="font-size:12px;color:#64748B;margin-top:3px;">Filtr parametrlərini dəyişin və ya yeni paralel təyinat yaradın</div>' +
            '</div>';
        } else {
          filtered.forEach(function(r) {
            var subsHtml = r.subItems.map(function(s) {
              return (
                '<div class="plm-subitem">' +
                  '<div class="plm-subitem-head">' +
                    '<span class="plm-subitem-subj"><i class="fas fa-book text-primary me-1"></i>' + s.subject + '</span>' +
                    (s.hours ? '<span class="plm-subitem-hrs">' + s.hours + '</span>' : '') +
                  '</div>' +
                  '<div class="plm-subitem-meta">' +
                    '<span><i class="fas fa-user-tie me-1"></i>' + (s.teacher || 'Müəllim təyin olunmayıb') + '</span>' +
                    (s.group ? '<span style="font-weight:700;color:#1D4ED8;">' + s.group + (s.students ? ' • ' + s.students : '') + '</span>' : '') +
                  '</div>' +
                '</div>'
              );
            }).join('');

            listSectionHtml +=
              '<div class="plm-card">' +
                '<div class="plm-card-top">' +
                  '<span class="plm-class-badge"><i class="fas fa-chalkboard"></i> ' + r.className + '</span>' +
                  '<span class="plm-type-badge">' + r.typeLabel + '</span>' +
                '</div>' +
                '<div class="plm-hours-row">' +
                  '<span class="plm-hour-chip"><i class="far fa-clock me-1"></i>' + r.dailyHours + '</span>' +
                  '<span class="plm-hour-chip" style="background:#EFF6FF;color:#1D4ED8;"><i class="fas fa-calendar-week me-1"></i>Həftəlik: ' + r.weeklyHours + '</span>' +
                '</div>' +
                '<div class="plm-subitems">' + subsHtml + '</div>' +
                '<div class="plm-card-actions">' +
                  (r.editBtn ? '<button type="button" class="plm-act-btn plm-act-edit" data-ridx="' + r.idx + '"><i class="fas fa-pen"></i> Redaktə et</button>' : '') +
                  (r.delBtn ? '<button type="button" class="plm-act-btn plm-act-del" data-ridx="' + r.idx + '"><i class="fas fa-trash-alt"></i> Sil</button>' : '') +
                '</div>' +
              '</div>';
          });
        }
        listSectionHtml += '</div>';
      }

      root.innerHTML = headerHtml + kpiHtml + viewSwitchHtml + listSectionHtml;

      // Bind Events
      var fToggle = document.getElementById('plm-filter-toggle');
      if (fToggle) {
        fToggle.addEventListener('click', function() {
          filtersOpen = !filtersOpen;
          document.body.classList.toggle('plm-filters-open', filtersOpen);
          fToggle.classList.toggle('active', filtersOpen);
        });
      }

      var createBtn = document.getElementById('plm-create-btn');
      if (createBtn) {
        createBtn.addEventListener('click', function() {
          var realCreate = document.querySelector('.btn-create-parallel');
          if (realCreate) triggerReal(realCreate);
        });
      }

      var tabList = document.getElementById('plm-tab-list');
      var tabGrid = document.getElementById('plm-tab-grid');
      if (tabList) {
        tabList.addEventListener('click', function() {
          var realList = document.getElementById('btn-view-list');
          if (realList) triggerReal(realList);
          setTimeout(renderParallelUI, 60);
        });
      }
      if (tabGrid) {
        tabGrid.addEventListener('click', function() {
          var realGrid = document.getElementById('btn-view-grid');
          if (realGrid) triggerReal(realGrid);
          setTimeout(renderParallelUI, 60);
        });
      }

      var sInput = document.getElementById('plm-search-input');
      var sClear = document.getElementById('plm-search-clear');
      if (sInput && sClear) {
        if (sInput.value) sClear.style.display = 'inline-flex';
        sInput.addEventListener('input', function(e) {
          searchQuery = e.target.value;
          sClear.style.display = searchQuery ? 'inline-flex' : 'none';
          renderParallelUI();
          var nextIn = document.getElementById('plm-search-input');
          if (nextIn) { nextIn.focus(); nextIn.setSelectionRange(searchQuery.length, searchQuery.length); }
        });
        sClear.addEventListener('click', function() {
          searchQuery = '';
          renderParallelUI();
        });
      }

      document.querySelectorAll('.plm-act-edit').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var rIdx = parseInt(btn.getAttribute('data-ridx'), 10);
          var row = rows[rIdx];
          if (row && row.editBtn) triggerReal(row.editBtn);
        });
      });

      document.querySelectorAll('.plm-act-del').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var rIdx = parseInt(btn.getAttribute('data-ridx'), 10);
          var row = rows[rIdx];
          if (row && row.delBtn) triggerReal(row.delBtn);
        });
      });
    }

    renderParallelUI();
  })();
`;
