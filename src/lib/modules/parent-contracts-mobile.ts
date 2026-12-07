/**
 * Valideyn Müqavilə və Ödənişlər — 2026–2027 FinTech Mobile Module (/panel/parent/contracts)
 * 100% Mobile-Only — Revolut / Apple Card Grade Design
 *
 * Features:
 *  - Dedicated non-.card Deep Midnight Navy curved header (#081028 -> #10204A, radius 26px)
 *  - Hides duplicate web title/year row cleanly (no :first-child bug!)
 *  - Live 3-column dark-glass FinTech KPI strip (Ümumi / Ödənilib / Qalıq Borc)
 *  - Compact 3-column summary grid inside each contract card
 *  - Converts ALL desktop HTML tables (Aylıq Ödəniş Qrafiki & İcra Edilmiş Ödənişlər)
 *    into 100% native mobile FinTech transaction rows (ZERO horizontal clipping!)
 */

export const PARENT_CONTRACTS_MOBILE_CSS = `
  /* =========================================================
     VALİDEYN MÜQAVİLƏ VƏ ÖDƏNİŞLƏR — 2026–2027 FINTECH DESIGN
     ========================================================= */
  body.idrak-pcontracts-mobile {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  body.idrak-pcontracts-mobile .page-content {
    padding: 0 12px 104px 12px !important;
    margin-top: 0 !important;
    background: #F4F7FC !important;
  }

  body.idrak-pcontracts-mobile .page-content > .container-fluid {
    padding: 0 !important;
  }

  /* ALWAYS hide duplicate web title/year row & redundant white mini-stats cards */
  body.idrak-pcontracts-mobile .page-content > .container-fluid > .row:has(#academic_year_id),
  body.idrak-pcontracts-mobile .mini-stats-wid,
  body.idrak-pcontracts-mobile .row:has(.mini-stats-wid) {
    display: none !important;
  }

  /* 1. DEDICATED SEAMLESS DEEP MIDNIGHT NAVY CURVED FINTECH HEADER */
  #idrak-pc-dark-header {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    margin: 0 -12px 12px -12px !important;
    padding: 4px 14px 18px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.24) !important;
    color: #FFFFFF !important;
  }

  .idrak-pc-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
  }

  .idrak-pc-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 5px 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
  }

  .idrak-pc-year-select {
    height: 32px !important;
    border-radius: 999px !important;
    border: 1px solid rgba(96, 165, 250, 0.4) !important;
    background: rgba(37, 99, 235, 0.22) !important;
    color: #FFFFFF !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    padding: 0 12px !important;
    outline: none !important;
    max-width: 58% !important;
  }

  .idrak-pc-year-select option {
    background: #0F172A !important;
    color: #FFFFFF !important;
  }

  /* 3-Column Dark-Glass FinTech Balance Strip */
  .idrak-pc-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 7px !important;
  }

  .idrak-pc-kpi-box {
    background: rgba(255, 255, 255, 0.07) !important;
    border: 1px solid rgba(255, 255, 255, 0.11) !important;
    border-radius: 15px !important;
    padding: 9px 6px !important;
    text-align: center !important;
  }

  .idrak-pc-kpi-lbl {
    font-size: 9px !important;
    font-weight: 700 !important;
    letter-spacing: 0.4px !important;
    color: rgba(148, 163, 184, 0.95) !important;
    text-transform: uppercase !important;
    margin-bottom: 3px !important;
  }

  .idrak-pc-kpi-val {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
    white-space: nowrap !important;
  }

  .idrak-pc-kpi-val.is-paid {
    color: #34D399 !important;
  }

  .idrak-pc-kpi-val.is-debt {
    color: #F87171 !important;
  }

  /* 2. CHILD SWITCHER PILLS (#childrenContractTabs) */
  body.idrak-pcontracts-mobile .card:has(#childrenContractTabs) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin-bottom: 10px !important;
  }

  body.idrak-pcontracts-mobile .card:has(#childrenContractTabs) > .card-body {
    padding: 0 !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabs {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    gap: 7px !important;
    scrollbar-width: none !important;
    padding-bottom: 2px !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabs::-webkit-scrollbar {
    display: none !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabs .nav-item {
    flex: 0 0 auto !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabs .nav-link {
    border-radius: 999px !important;
    padding: 7px 13px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    color: #334155 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
    white-space: nowrap !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabs .nav-link.active {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.34) !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabs .nav-link.active .badge {
    background: rgba(255, 255, 255, 0.22) !important;
    color: #FFFFFF !important;
    border-color: transparent !important;
  }

  /* 3. 2026 FINTECH CONTRACT CARDS */
  body.idrak-pcontracts-mobile #childrenContractTabsContent .card {
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
    background: #FFFFFF !important;
    overflow: hidden !important;
    margin-bottom: 14px !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-header {
    background: #F8FAFC !important;
    border-bottom: 1px solid #EEF2F6 !important;
    padding: 12px 14px !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body {
    padding: 13px 14px !important;
  }

  /* Compact 3-Column Financial Summary inside Contract Card (replaces 220px vertical stack!) */
  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body > .row:first-child {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 6px !important;
    margin: 0 0 10px 0 !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body > .row:first-child > [class*="col-"] {
    width: 100% !important;
    max-width: 100% !important;
    padding: 8px 6px !important;
    margin: 0 !important;
    background: #F8FAFC !important;
    border: 1px solid #EEF2F6 !important;
    border-radius: 12px !important;
    text-align: center !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body > .row:first-child > [class*="col-"]:has(.progress) {
    grid-column: span 3 !important;
    background: transparent !important;
    border: none !important;
    padding: 4px 0 2px 0 !important;
    text-align: left !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body > .row:first-child small,
  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body > .row:first-child .text-muted {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    display: block !important;
  }

  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body > .row:first-child h5,
  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body > .row:first-child h6,
  body.idrak-pcontracts-mobile #childrenContractTabsContent .card-body > .row:first-child .fw-bold {
    font-size: 13px !important;
    font-weight: 800 !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
  }

  body.idrak-pcontracts-mobile .progress {
    height: 7px !important;
    border-radius: 999px !important;
    background: #E2E8F0 !important;
    overflow: hidden !important;
  }

  body.idrak-pcontracts-mobile .progress-bar {
    border-radius: 999px !important;
    background: linear-gradient(90deg, #10B981 0%, #34D399 100%) !important;
  }

  /* 4. NATIVE MOBILE FINTECH ROWS (Replaces clipped HTML tables!) */
  body.idrak-pcontracts-mobile .table-responsive.idrak-pc-converted {
    display: none !important;
  }

  .idrak-pc-ledger-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 7px !important;
    margin-bottom: 14px !important;
  }

  .idrak-pc-ledger-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    background: #F8FAFC !important;
    border: 1px solid #EEF2F6 !important;
    border-radius: 14px !important;
    padding: 10px 12px !important;
  }

  .idrak-pc-ledger-left {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .idrak-pc-idx-circle {
    width: 30px !important;
    height: 30px !important;
    border-radius: 10px !important;
    background: #EEF2FF !important;
    color: #3730A3 !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
  }

  .idrak-pc-idx-circle.is-tx {
    background: rgba(16, 185, 129, 0.14) !important;
    color: #059669 !important;
  }

  .idrak-pc-ledger-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  .idrak-pc-ledger-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .idrak-pc-ledger-right {
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-end !important;
    gap: 3px !important;
    flex-shrink: 0 !important;
  }

  .idrak-pc-ledger-amt {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
  }

  .idrak-pc-ledger-amt.is-tx {
    color: #059669 !important;
  }

  .idrak-pc-ledger-right .badge {
    border-radius: 999px !important;
    padding: 3px 8px !important;
    font-size: 10px !important;
    font-weight: 700 !important;
  }
`;

export const PARENT_CONTRACTS_MOBILE_JS = `
  (function() {
    try {
      var path = window.location.pathname || '';
      if (path.indexOf('/parent/contracts') === -1) return;

      document.body.classList.add('idrak-pcontracts-mobile');

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container || document.getElementById('idrak-pc-dark-header')) return;

      var realYearSelect = document.getElementById('academic_year_id');
      var yearOptionsHtml = '';
      if (realYearSelect) {
        for (var oi = 0; oi < realYearSelect.options.length; oi++) {
          var opt = realYearSelect.options[oi];
          yearOptionsHtml += '<option value="' + opt.value + '"' + (opt.selected ? ' selected' : '') + '>' + opt.text + '</option>';
        }
      }

      var headerEl = document.createElement('div');
      headerEl.id = 'idrak-pc-dark-header';
      headerEl.innerHTML =
        '<div class="idrak-pc-top-row">'
        + '<span class="idrak-pc-badge"><i class="fas fa-file-invoice-dollar" style="color:#60A5FA;"></i> Müqavilə &amp; Ödəniş</span>'
        + (yearOptionsHtml ? '<select id="idrak-pc-year-proxy" class="idrak-pc-year-select">' + yearOptionsHtml + '</select>' : '')
        + '</div>'
        + '<div class="idrak-pc-kpi-grid">'
        + '<div class="idrak-pc-kpi-box"><div class="idrak-pc-kpi-lbl">Ümumi</div><div class="idrak-pc-kpi-val" id="idrak-pc-total">—</div></div>'
        + '<div class="idrak-pc-kpi-box"><div class="idrak-pc-kpi-lbl">Ödənilib</div><div class="idrak-pc-kpi-val is-paid" id="idrak-pc-paid">—</div></div>'
        + '<div class="idrak-pc-kpi-box"><div class="idrak-pc-kpi-lbl">Qalıq Borc</div><div class="idrak-pc-kpi-val" id="idrak-pc-debt">—</div></div>'
        + '</div>';

      container.insertBefore(headerEl, container.firstChild);

      // Sync dark header academic year selector with real backend form
      var proxyYear = document.getElementById('idrak-pc-year-proxy');
      if (proxyYear && realYearSelect) {
        proxyYear.addEventListener('change', function() {
          realYearSelect.value = proxyYear.value;
          if (realYearSelect.form) realYearSelect.form.submit();
        });
      }

      // Sync 3-column FinTech totals from active child pane
      var syncTotalsFromActivePane = function() {
        var activePane = document.querySelector('#childrenContractTabsContent .tab-pane.active')
          || document.querySelector('#childrenContractTabsContent .tab-pane');
        if (!activePane) return;
        var statCards = activePane.querySelectorAll('.mini-stats-wid');
        var vals = [];
        statCards.forEach(function(sc) {
          var h5 = sc.querySelector('h5, h4');
          vals.push(h5 ? (h5.textContent || '—').trim() : '—');
        });
        var tEl = document.getElementById('idrak-pc-total');
        var pEl = document.getElementById('idrak-pc-paid');
        var dEl = document.getElementById('idrak-pc-debt');
        if (tEl && vals[0]) tEl.textContent = vals[0];
        if (pEl && vals[1]) pEl.textContent = vals[1];
        if (dEl && vals[2]) {
          dEl.textContent = vals[2];
          var numDebt = parseFloat(vals[2].replace(/[^0-9.-]/g, '')) || 0;
          dEl.classList.toggle('is-debt', numDebt > 0);
          dEl.classList.toggle('is-paid', numDebt <= 0);
        }
      };

      // Convert desktop HTML tables into crisp 100%-width native FinTech mobile rows
      var esc = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      };

      var formatMethod = function(m) {
        var low = (m || '').toLowerCase().trim();
        if (low === 'cash') return 'Nağd ödəniş';
        if (low === 'bank_transfer' || low === 'bank') return 'Bank köçürməsi';
        if (low === 'card' || low === 'pos') return 'Kart ödənişi';
        if (low === 'online') return 'Onlayn ödəniş';
        return m || 'Ödəniş';
      };

      document.querySelectorAll('#childrenContractTabsContent .table-responsive').forEach(function(wrap) {
        if (wrap.classList.contains('idrak-pc-converted')) return;
        var tbl = wrap.querySelector('table');
        if (!tbl) return;

        var headTxt = (tbl.querySelector('thead') ? tbl.querySelector('thead').textContent : '').toLowerCase();
        var isTxTable = headTxt.indexOf('ödəniş növü') !== -1 || headTxt.indexOf('tarix') !== -1;

        var list = document.createElement('div');
        list.className = 'idrak-pc-ledger-list';
        var html = '';

        tbl.querySelectorAll('tbody tr').forEach(function(tr) {
          var tds = tr.querySelectorAll('td');
          if (tds.length < 3) return;

          if (isTxTable) {
            var dateStr = (tds[0].textContent || '').trim();
            var amtStr = (tds[1].textContent || '').trim();
            var methodStr = formatMethod(tds[2].textContent || '');
            var receiptStr = tds[3] ? (tds[3].textContent || '').trim() : '';
            html +=
              '<div class="idrak-pc-ledger-row">'
              + '<div class="idrak-pc-ledger-left">'
              + '<div class="idrak-pc-idx-circle is-tx"><i class="fas fa-receipt"></i></div>'
              + '<div style="min-width:0;">'
              + '<div class="idrak-pc-ledger-title">' + esc(methodStr) + '</div>'
              + '<div class="idrak-pc-ledger-sub">' + esc(dateStr) + (receiptStr ? ' • ' + esc(receiptStr) : '') + '</div>'
              + '</div>'
              + '</div>'
              + '<div class="idrak-pc-ledger-right">'
              + '<div class="idrak-pc-ledger-amt is-tx">+' + esc(amtStr) + '</div>'
              + '</div>'
              + '</div>';
          } else {
            var idxStr = (tds[0].textContent || '').trim();
            var monthStr = (tds[1].textContent || '').trim();
            var isPartial = tr.getAttribute('data-partial') === '1';
            var paidVal = tr.getAttribute('data-paid') || '';
            var remVal = tr.getAttribute('data-remaining') || '';
            var totalVal = tr.getAttribute('data-total') || '';
            var dueAmtStr = isPartial && remVal
              ? ('Qalıq: ' + remVal + ' AZN')
              : ((tds[2].childNodes[0] ? tds[2].childNodes[0].textContent : tds[2].textContent) || '').trim();
            var subStr = isPartial && paidVal && totalVal
              ? ('Qismən ödənilib: ' + paidVal + ' / ' + totalVal + ' AZN')
              : 'Aylıq ödəniş';
            var statusEl = tds[3] ? tds[3].querySelector('.badge') : null;
            var statusHtml = statusEl ? statusEl.outerHTML : (tds[3] ? esc(tds[3].textContent || '') : '');
            html +=
              '<div class="idrak-pc-ledger-row">'
              + '<div class="idrak-pc-ledger-left">'
              + '<div class="idrak-pc-idx-circle">' + esc(idxStr || '•') + '</div>'
              + '<div style="min-width:0;">'
              + '<div class="idrak-pc-ledger-title">' + esc(monthStr) + '</div>'
              + '<div class="idrak-pc-ledger-sub"' + (isPartial ? ' style="color:#0369A1 !important;font-weight:700 !important;"' : '') + '>' + esc(subStr) + '</div>'
              + '</div>'
              + '</div>'
              + '<div class="idrak-pc-ledger-right">'
              + '<div class="idrak-pc-ledger-amt"' + (isPartial ? ' style="color:#DC2626 !important;"' : '') + '>' + esc(dueAmtStr) + '</div>'
              + statusHtml
              + '</div>'
              + '</div>';
          }
        });

        if (html) {
          list.innerHTML = html;
          wrap.classList.add('idrak-pc-converted');
          wrap.parentNode.insertBefore(list, wrap.nextSibling);
        }
      });

      syncTotalsFromActivePane();

      document.querySelectorAll('#childrenContractTabs .nav-link').forEach(function(tabBtn) {
        tabBtn.addEventListener('click', function() {
          setTimeout(syncTotalsFromActivePane, 60);
        });
      });
    } catch (e) {}
  })();
`;
