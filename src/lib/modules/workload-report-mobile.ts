/**
 * ============================================================================
 * 2026-2027 FLAGSHIP MÜƏLLİM VƏ SİNİF DƏRS YÜKÜ HESABATI (V2)
 * Route: /panel/academic/teachers/teachers/workload-report-v2 (and /workload-report)
 *
 * 100% Mobile-Only — zero changes to Laravel backend, API, or database.
 * Preserves all filters (#workload-filter-form), 2 tabs (Müəllimlər / Siniflər),
 * KPI totals, live instant search, diff status chips, and AJAX Detail Modals.
 * ============================================================================
 */

export const WORKLOAD_REPORT_MOBILE_CSS = `
  /* =========================================================
     WORKLOAD REPORT V2 — ZERO-GAP CANVAS & LAYOUT
     ========================================================= */
  body.idrak-workload-page,
  .page-content.idrak-workload-page {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  .page-content.idrak-workload-page {
    padding: 0 0 118px 0 !important;
    margin: 0 !important;
  }

  .page-content.idrak-workload-page > .container-fluid {
    padding: 0 12px 16px 12px !important;
    margin: 0 !important;
    max-width: 100% !important;
  }

  .page-content.idrak-workload-page .iwr-desktop-hidden {
    display: none !important;
  }

  /* ── 1. MIDNIGHT NAVY CURVED HEADER ── */
  #iwr-dark-header {
    background: linear-gradient(155deg, #081028 0%, #0D1B3E 54%, #1A2F6E 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 15px 17px 15px !important;
    margin: 0 -12px 13px -12px !important;
    border-radius: 0 0 24px 24px !important;
    box-shadow: 0 10px 28px rgba(8, 16, 40, 0.22) !important;
    position: relative !important;
    overflow: hidden !important;
  }

  #iwr-dark-header::before {
    content: '' !important;
    position: absolute !important;
    top: -36px !important;
    right: -30px !important;
    width: 140px !important;
    height: 140px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(96, 165, 250, 0.25) 0%, transparent 70%) !important;
    pointer-events: none !important;
  }

  .iwr-hdr-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 11px !important;
  }

  .iwr-hdr-title {
    font-size: 16.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.2 !important;
  }

  .iwr-hdr-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: rgba(148, 163, 184, 0.92) !important;
    margin-top: 2px !important;
  }

  .iwr-hdr-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .iwr-icon-btn {
    width: 36px !important;
    height: 36px !important;
    border-radius: 11px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.1) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .iwr-icon-btn.active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
  }

  .iwr-search-wrap {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
    margin-bottom: 11px !important;
  }

  .iwr-search-wrap i.fa-search {
    position: absolute !important;
    left: 13px !important;
    color: rgba(203, 213, 225, 0.8) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  #iwr-search {
    width: 100% !important;
    height: 39px !important;
    padding: 0 36px 0 36px !important;
    border-radius: 12px !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    background: rgba(255, 255, 255, 0.11) !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 500 !important;
    outline: none !important;
  }

  #iwr-search::placeholder {
    color: rgba(203, 213, 225, 0.72) !important;
  }

  #iwr-search-clear {
    position: absolute !important;
    right: 9px !important;
    width: 22px !important;
    height: 22px !important;
    border-radius: 50% !important;
    border: none !important;
    background: rgba(255, 255, 255, 0.2) !important;
    color: #FFFFFF !important;
    font-size: 11px !important;
    display: none !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }

  #iwr-search-clear.visible {
    display: inline-flex !important;
  }

  /* 2-Tab Segmented Control inside Header */
  .iwr-seg {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 5px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    padding: 4px !important;
    border-radius: 13px !important;
  }

  .iwr-seg-btn {
    border: none !important;
    border-radius: 10px !important;
    padding: 8px 10px !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    background: transparent !important;
    color: rgba(226, 232, 240, 0.82) !important;
    cursor: pointer !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
  }

  .iwr-seg-btn.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.16) !important;
  }

  .iwr-seg-cnt {
    padding: 1px 6px !important;
    border-radius: 999px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    background: rgba(37, 99, 235, 0.14) !important;
    color: #2563EB !important;
  }

  /* ── 2. 2x2 KPI GRID ── */
  #iwr-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 9px !important;
    margin-bottom: 12px !important;
  }

  .iwr-kpi-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 15px !important;
    padding: 10px 12px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
  }

  .iwr-kpi-lbl {
    font-size: 10px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
    margin-bottom: 4px !important;
  }

  .iwr-kpi-val {
    font-size: 15.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  /* ── 3. COLLAPSIBLE FILTER CARD ── */
  .iwr-filter-card {
    display: none !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 18px !important;
    margin-bottom: 12px !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06) !important;
  }

  .iwr-filter-card.iwr-open {
    display: block !important;
  }

  .iwr-filter-card .card-body {
    padding: 13px !important;
  }

  /* ── 4. STATUS CHIPS ── */
  .iwr-chips {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    overflow-x: auto !important;
    padding: 2px 0 10px 0 !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .iwr-chips::-webkit-scrollbar {
    display: none !important;
  }

  .iwr-chip {
    padding: 6px 12px !important;
    border-radius: 999px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    color: #475569 !important;
    border: 1px solid #E2E8F0 !important;
    white-space: nowrap !important;
    cursor: pointer !important;
  }

  .iwr-chip.active {
    background: #0F172A !important;
    color: #FFFFFF !important;
    border-color: #0F172A !important;
  }

  /* ── 5. WORKLOAD CARDS LIST ── */
  #iwr-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .iwr-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-left: 4px solid #10B981 !important;
    border-radius: 16px !important;
    padding: 12px 13px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
  }

  .iwr-card.st-neg { border-left-color: #EF4444 !important; }
  .iwr-card.st-pos { border-left-color: #F59E0B !important; }

  .iwr-c-top {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .iwr-c-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .iwr-c-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .iwr-diff-pill {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .iwr-diff-ok { background: #ECFDF5 !important; color: #047857 !important; border: 1px solid #A7F3D0 !important; }
  .iwr-diff-neg { background: #FEF2F2 !important; color: #DC2626 !important; border: 1px solid #FECACA !important; }
  .iwr-diff-pos { background: #FFFBEB !important; color: #B45309 !important; border: 1px solid #FDE68A !important; }

  .iwr-matrix {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 6px !important;
    background: #F8FAFC !important;
    border-radius: 12px !important;
    padding: 8px 6px !important;
  }

  .iwr-m-box {
    text-align: center !important;
  }

  .iwr-m-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
  }

  .iwr-m-val {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
  }

  .iwr-c-foot {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    padding-top: 6px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .iwr-meta-tags {
    display: flex !important;
    gap: 6px !important;
    flex-wrap: wrap !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #475569 !important;
  }

  .iwr-det-btn {
    border: none !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    padding: 6px 12px !important;
    border-radius: 10px !important;
    cursor: pointer !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
  }

  .iwr-empty {
    padding: 28px 16px !important;
    text-align: center !important;
    background: #FFFFFF !important;
    border: 1px dashed #CBD5E1 !important;
    border-radius: 16px !important;
    font-size: 12.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }
`;

export const WORKLOAD_REPORT_MOBILE_JS = `
(function() {
  try {
    if (document.getElementById('iwr-dark-header')) return;

    var pc = document.querySelector('.page-content');
    var cf = pc ? (pc.querySelector('.container-fluid') || pc) : null;
    var tTable = document.getElementById('teachers-workload-table');
    var cTable = document.getElementById('classes-workload-table');
    if (!pc || !cf || (!tTable && !cTable)) return;

    pc.classList.add('idrak-workload-page');
    if (document.body) document.body.classList.add('idrak-workload-page');

    var esc = function(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    };

    var filterForm = document.getElementById('workload-filter-form');
    var filterCard = filterForm ? filterForm.closest('.card') : null;
    var tabsEl = document.getElementById('workloadTabs');
    var tabsCard = tabsEl ? tabsEl.closest('.card') : null;
    var headerRow = cf.querySelector('.row.mb-3');

    if (headerRow) headerRow.classList.add('iwr-desktop-hidden');
    if (tabsCard) tabsCard.classList.add('iwr-desktop-hidden');
    if (filterCard) filterCard.classList.add('iwr-filter-card');

    // Parse rows from a workload table
    function parseRows(table, mode) {
      if (!table) return [];
      var rows = [];
      table.querySelectorAll('tbody tr').forEach(function(tr) {
        var tds = tr.querySelectorAll('td');
        if (tds.length < 12) return;
        var btn = tr.querySelector('.btn-teacher-details, .btn-class-details');
        var diffTxt = (tds[11].textContent || '').replace(/\\s+/g, ' ').trim();
        var diffState = 'ok';
        if (diffTxt.indexOf('-') !== -1) diffState = 'neg';
        else if (diffTxt.indexOf('+') !== -1) diffState = 'pos';

        if (mode === 'teachers') {
          rows.push({
            code: (tds[1].textContent || '').trim(),
            name: (tds[2].textContent || '').trim(),
            meta1: 'Sinif: ' + (tds[3].textContent || '0').trim(),
            meta2: 'Fənn: ' + (tds[4].textContent || '0').trim(),
            wPlan: (tds[5].textContent || '0').trim(),
            wAct: (tds[6].textContent || '0').trim(),
            mPlan: (tds[7].textContent || '0').trim(),
            mAct: (tds[8].textContent || '0').trim(),
            yPlan: (tds[9].textContent || '0').trim(),
            yAct: (tds[10].textContent || '0').trim(),
            diffTxt: diffTxt,
            diffState: diffState,
            btn: btn
          });
        } else {
          rows.push({
            code: (tds[2].textContent || '').trim(),
            name: (tds[1].textContent || '').replace(/\\s+/g, ' ').trim(),
            meta1: 'Fənn: ' + (tds[3].textContent || '0').trim(),
            meta2: 'Müəllim: ' + (tds[4].textContent || '0').trim(),
            wPlan: (tds[5].textContent || '0').trim(),
            wAct: (tds[6].textContent || '0').trim(),
            mPlan: (tds[7].textContent || '0').trim(),
            mAct: (tds[8].textContent || '0').trim(),
            yPlan: (tds[9].textContent || '0').trim(),
            yAct: (tds[10].textContent || '0').trim(),
            diffTxt: diffTxt,
            diffState: diffState,
            btn: btn
          });
        }
      });
      return rows;
    }

    function parseKpis(paneId) {
      var pane = document.getElementById(paneId);
      if (!pane) return [];
      var out = [];
      pane.querySelectorAll('.row.g-3.mb-4 .card').forEach(function(card) {
        var lbl = (card.querySelector('p') || {}).textContent || '';
        var val = (card.querySelector('h4') || {}).textContent || '';
        if (lbl || val) {
          out.push({ lbl: lbl.replace(/\\s+/g, ' ').trim(), val: val.replace(/\\s+/g, ' ').trim() });
        }
      });
      return out;
    }

    var teachersRows = parseRows(tTable, 'teachers');
    var classesRows = parseRows(cTable, 'classes');
    var teachersKpis = parseKpis('teachers-workload-pane');
    var classesKpis = parseKpis('classes-workload-pane');

    var activeTab = (document.getElementById('active_tab_input') || {}).value === 'classes' ? 'classes' : 'teachers';
    var statusFilter = 'all';
    var searchQuery = '';

    var resetLink = filterForm ? (filterForm.querySelector('a.btn-light') || {}).getAttribute('href') : window.location.pathname;

    // 1. Build Header
    var darkHdr = document.createElement('div');
    darkHdr.id = 'iwr-dark-header';
    darkHdr.innerHTML =
      '<div class="iwr-hdr-top">' +
        '<div>' +
          '<h2 class="iwr-hdr-title">Dərs Yükü Hesabatı</h2>' +
          '<div class="iwr-hdr-sub">Həftəlik, Aylıq və İllik Plan–Fakt</div>' +
        '</div>' +
        '<div class="iwr-hdr-actions">' +
          '<button type="button" class="iwr-icon-btn" id="iwr-btn-filter" title="Filtr"><i class="fas fa-sliders-h"></i></button>' +
          '<a href="' + esc(resetLink || window.location.pathname) + '" class="iwr-icon-btn" title="Sıfırla"><i class="fas fa-redo"></i></a>' +
        '</div>' +
      '</div>' +
      '<div class="iwr-search-wrap">' +
        '<i class="fas fa-search"></i>' +
        '<input type="search" id="iwr-search" placeholder="Müəllim və ya sinif axtar..." autocomplete="off" />' +
        '<button type="button" id="iwr-search-clear"><i class="fas fa-times"></i></button>' +
      '</div>' +
      '<div class="iwr-seg">' +
        '<button type="button" class="iwr-seg-btn ' + (activeTab === 'teachers' ? 'active' : '') + '" data-tab="teachers">' +
          'Müəllimlər <span class="iwr-seg-cnt">' + teachersRows.length + '</span>' +
        '</button>' +
        '<button type="button" class="iwr-seg-btn ' + (activeTab === 'classes' ? 'active' : '') + '" data-tab="classes">' +
          'Siniflər <span class="iwr-seg-cnt">' + classesRows.length + '</span>' +
        '</button>' +
      '</div>';

    var kpiGrid = document.createElement('div');
    kpiGrid.id = 'iwr-kpi-grid';

    var chips = document.createElement('div');
    chips.className = 'iwr-chips';
    chips.innerHTML =
      '<button type="button" class="iwr-chip active" data-st="all">Hamısı</button>' +
      '<button type="button" class="iwr-chip" data-st="ok">Tam (0)</button>' +
      '<button type="button" class="iwr-chip" data-st="neg">Əksik (-)</button>' +
      '<button type="button" class="iwr-chip" data-st="pos">Artıq (+)</button>';

    var cardsList = document.createElement('div');
    cardsList.id = 'iwr-cards-list';

    cf.insertBefore(darkHdr, cf.firstChild);
    darkHdr.insertAdjacentElement('afterend', kpiGrid);
    if (filterCard) {
      kpiGrid.insertAdjacentElement('afterend', filterCard);
      filterCard.insertAdjacentElement('afterend', chips);
    } else {
      kpiGrid.insertAdjacentElement('afterend', chips);
    }
    chips.insertAdjacentElement('afterend', cardsList);

    function render() {
      var kpis = activeTab === 'teachers' ? teachersKpis : classesKpis;
      kpiGrid.innerHTML = kpis.slice(0, 4).map(function(k) {
        return '<div class="iwr-kpi-card"><div class="iwr-kpi-lbl">' + esc(k.lbl) + '</div><div class="iwr-kpi-val">' + esc(k.val) + '</div></div>';
      }).join('');

      var rows = activeTab === 'teachers' ? teachersRows : classesRows;
      var q = searchQuery.toLowerCase();
      var filtered = rows.filter(function(r) {
        if (statusFilter !== 'all' && r.diffState !== statusFilter) return false;
        if (q && (r.name.toLowerCase().indexOf(q) === -1 && r.code.toLowerCase().indexOf(q) === -1)) return false;
        return true;
      });

      if (filtered.length === 0) {
        cardsList.innerHTML = '<div class="iwr-empty">Seçilmiş filtrə uyğun dərs yükü məlumatı tapılmadı.</div>';
        return;
      }

      cardsList.innerHTML = filtered.map(function(r, idx) {
        var cardCls = r.diffState === 'neg' ? 'st-neg' : (r.diffState === 'pos' ? 'st-pos' : '');
        var pillCls = r.diffState === 'neg' ? 'iwr-diff-neg' : (r.diffState === 'pos' ? 'iwr-diff-pos' : 'iwr-diff-ok');
        return (
          '<div class="iwr-card ' + cardCls + '">' +
            '<div class="iwr-c-top">' +
              '<div>' +
                '<div class="iwr-c-name">' + esc(r.name) + '</div>' +
                '<div class="iwr-c-sub">' + esc(r.code || '—') + '</div>' +
              '</div>' +
              '<span class="iwr-diff-pill ' + pillCls + '">' + esc(r.diffTxt || 'Tam') + '</span>' +
            '</div>' +
            '<div class="iwr-matrix">' +
              '<div class="iwr-m-box"><div class="iwr-m-lbl">Həftəlik</div><div class="iwr-m-val">' + esc(r.wPlan) + ' / ' + esc(r.wAct) + '</div></div>' +
              '<div class="iwr-m-box"><div class="iwr-m-lbl">Aylıq</div><div class="iwr-m-val">' + esc(r.mPlan) + ' / ' + esc(r.mAct) + '</div></div>' +
              '<div class="iwr-m-box"><div class="iwr-m-lbl">İllik</div><div class="iwr-m-val">' + esc(r.yPlan) + ' / ' + esc(r.yAct) + '</div></div>' +
            '</div>' +
            '<div class="iwr-c-foot">' +
              '<div class="iwr-meta-tags"><span>' + esc(r.meta1) + '</span><span>•</span><span>' + esc(r.meta2) + '</span></div>' +
              (r.btn ? '<button type="button" class="iwr-det-btn" data-row-idx="' + idx + '"><i class="fas fa-eye"></i> Detallar</button>' : '') +
            '</div>' +
          '</div>'
        );
      }).join('');

      cardsList.querySelectorAll('.iwr-det-btn[data-row-idx]').forEach(function(b) {
        b.addEventListener('click', function() {
          var i = parseInt(b.getAttribute('data-row-idx') || '-1', 10);
          if (filtered[i] && filtered[i].btn) {
            filtered[i].btn.click();
          }
        });
      });
    }

    // Bind events
    darkHdr.querySelectorAll('.iwr-seg-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        activeTab = btn.getAttribute('data-tab') || 'teachers';
        darkHdr.querySelectorAll('.iwr-seg-btn').forEach(function(b) {
          b.classList.toggle('active', b === btn);
        });
        var hiddenTab = document.getElementById('active_tab_input');
        if (hiddenTab) hiddenTab.value = activeTab;
        var realTab = document.getElementById(activeTab === 'classes' ? 'classes-tab' : 'teachers-tab');
        if (realTab) realTab.click();
        render();
      });
    });

    document.getElementById('iwr-btn-filter').addEventListener('click', function() {
      if (!filterCard) return;
      var open = filterCard.classList.toggle('iwr-open');
      this.classList.toggle('active', open);
    });

    var sIn = document.getElementById('iwr-search');
    var sClr = document.getElementById('iwr-search-clear');
    if (sIn) {
      sIn.addEventListener('input', function() {
        searchQuery = (sIn.value || '').trim();
        if (sClr) sClr.classList.toggle('visible', searchQuery.length > 0);
        render();
      });
      if (sClr) {
        sClr.addEventListener('click', function() {
          sIn.value = '';
          searchQuery = '';
          sClr.classList.remove('visible');
          render();
        });
      }
    }

    chips.querySelectorAll('.iwr-chip').forEach(function(ch) {
      ch.addEventListener('click', function() {
        statusFilter = ch.getAttribute('data-st') || 'all';
        chips.querySelectorAll('.iwr-chip').forEach(function(c) {
          c.classList.toggle('active', c === ch);
        });
        render();
      });
    });

    render();
  } catch (err) {
    console.warn('[IDRAK-MOBILE] Workload Report V2 error:', err);
  }
})();
`;
