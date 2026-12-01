/**
 * IDRAK SCHOOL MOBILE — BANK ACCOUNTS (Bank Hesabları) MODULE
 *
 * Route: /panel/academic/finance/dictionary/bank-accounts
 * Converts #bankAccounts DataTable + #equityModal + #transferModal + #cerate-modal
 * into a native fintech mobile experience with safe bottom-bar clearance.
 */

export const BANK_ACCOUNTS_MOBILE_CSS = `
  .idrak-bank-page {
    padding: 8px 10px 96px 10px !important;
    background: #F4F7FC !important;
    min-height: 100vh !important;
  }

  .idrak-bank-page > .container-fluid {
    padding-left: 2px !important;
    padding-right: 2px !important;
  }

  .idrak-bank-page .page-title-box {
    display: none !important;
  }

  .idrak-bank-page table#bankAccounts,
  .idrak-bank-page .datatable-header-tools,
  .idrak-bank-page .dataTables_wrapper > .row:first-child,
  .idrak-bank-page .dataTables_length,
  .idrak-bank-page .dataTables_filter,
  .idrak-bank-page .dt-buttons {
    display: none !important;
  }

  .idrak-bank-page .datatable-scroll-wrapper,
  .idrak-bank-page .dataTables_wrapper > .row:nth-child(2) > .col-sm-12 {
    border: none !important;
    max-height: none !important;
    overflow: visible !important;
    background: transparent !important;
  }

  .idrak-bank-page .iba-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }

  .idrak-bank-page .iba-table-card > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* Hero */
  .iba-hero {
    background: linear-gradient(135deg, #0B1437 0%, #162A63 55%, #1D4ED8 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    margin-bottom: 12px !important;
    box-shadow: 0 10px 28px rgba(15, 23, 42, 0.18) !important;
  }

  .iba-hero-top {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 12px !important;
  }

  .iba-hero-title {
    font-size: 17.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
  }

  .iba-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(226, 232, 240, 0.8) !important;
    margin-top: 2px !important;
  }

  .iba-hero-actions {
    display: flex !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .iba-hero-btn {
    height: 36px !important;
    padding: 0 12px !important;
    border-radius: 11px !important;
    border: none !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    white-space: nowrap !important;
  }

  .iba-hero-btn.add {
    background: #10B981 !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.32) !important;
  }

  .iba-hero-btn.equity {
    background: #F59E0B !important;
    color: #0F172A !important;
  }

  .iba-kpis {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .iba-kpi {
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 14px !important;
    padding: 10px 12px !important;
  }

  .iba-kpi-k {
    font-size: 10px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.8) !important;
    text-transform: uppercase !important;
  }

  .iba-kpi-v {
    font-size: 15px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    margin-top: 3px !important;
  }

  /* Search */
  .iba-search-box {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    height: 42px !important;
    padding: 0 12px !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    margin-bottom: 10px !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
  }

  .iba-search-box input {
    flex: 1 !important;
    border: none !important;
    outline: none !important;
    background: transparent !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
  }

  /* Account Cards */
  .iba-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    padding: 2px 0 12px 0 !important;
  }

  .iba-card {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 18px !important;
    padding: 14px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    cursor: pointer !important;
  }

  .iba-card-top {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .iba-card-name {
    font-size: 15px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .iba-chips {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 6px !important;
  }

  .iba-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 2px 8px !important;
    border-radius: 8px !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
  }

  .iba-chip.def { background: #ECFDF5 !important; color: #059669 !important; }
  .iba-chip.founder { background: #FEF3C7 !important; color: #B45309 !important; }
  .iba-chip.type { background: #EFF6FF !important; color: #1D4ED8 !important; }

  .iba-bal-row {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-top: 11px !important;
    padding-top: 10px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .iba-bal-box {
    background: #F8FAFC !important;
    border-radius: 12px !important;
    padding: 8px 10px !important;
  }

  .iba-bal-k {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
  }

  .iba-bal-v {
    font-size: 13.5px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
  }

  .iba-bal-v.pos { color: #059669 !important; }
  .iba-bal-v.neg { color: #DC2626 !important; }

  .iba-foot {
    display: flex !important;
    gap: 8px !important;
    margin-top: 10px !important;
  }

  .iba-foot-btn {
    flex: 1 1 0 !important;
    height: 36px !important;
    border-radius: 11px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #334155 !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    cursor: pointer !important;
  }

  .iba-foot-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  /* Bottom Sheet (with safe bottom-bar clearance!) */
  #iba-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(2, 6, 23, 0.65) !important;
    backdrop-filter: blur(6px) !important;
    -webkit-backdrop-filter: blur(6px) !important;
    z-index: 99997 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #iba-sheet {
    width: 100% !important;
    max-height: 88vh !important;
    background: #F8FAFC !important;
    border-top-left-radius: 26px !important;
    border-top-right-radius: 26px !important;
    padding: 12px 16px calc(104px + env(safe-area-inset-bottom, 0px)) 16px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    box-shadow: 0 -14px 44px rgba(15, 23, 42, 0.32) !important;
  }

  .iba-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 12px auto !important;
  }

  .iba-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-top: 12px !important;
  }

  .iba-sheet-act {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    height: 44px !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
  }

  .iba-sheet-act.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .iba-sheet-act.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  /* Modals: #equityModal, #transferModal, #newTemplateModal */
  #equityModal,
  #transferModal,
  #newTemplateModal {
    z-index: 100070 !important;
  }

  #equityModal .modal-dialog,
  #transferModal .modal-dialog,
  #newTemplateModal .modal-dialog {
    margin: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    z-index: 100071 !important;
  }

  #equityModal .modal-content,
  #transferModal .modal-content,
  #newTemplateModal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    max-height: 90vh !important;
    overflow: hidden !important;
  }

  #equityModal .modal-body,
  #transferModal .modal-body,
  #newTemplateModal .modal-body {
    overflow-y: auto !important;
    max-height: calc(90vh - 160px) !important;
    padding: 14px 16px !important;
    -webkit-overflow-scrolling: touch !important;
  }

  #equityModal .modal-footer,
  #transferModal .modal-footer,
  #newTemplateModal .modal-footer {
    padding: 12px 16px calc(92px + env(safe-area-inset-bottom, 0px)) 16px !important;
    display: flex !important;
    gap: 8px !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
  }

  #equityModal .modal-footer .btn,
  #transferModal .modal-footer .btn,
  #newTemplateModal .modal-footer .btn {
    flex: 1 1 50% !important;
    height: 42px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
  }
`;

export const BANK_ACCOUNTS_MOBILE_JS = `
  try {
    var baTable = document.getElementById('bankAccounts');
    if (baTable && !window.__idrakBankAccountsBound) {
      window.__idrakBankAccountsBound = true;

      var pageEl = document.querySelector('.page-content');
      if (pageEl) pageEl.classList.add('idrak-bank-page');

      var baCard = baTable.closest ? baTable.closest('.card') : null;
      if (baCard) baCard.classList.add('iba-table-card');

      // Hoist modals to document.body
      var mIds = ['cerate-modal', 'equityModal', 'transferModal', 'newTemplateModal'];
      for (var mi = 0; mi < mIds.length; mi++) {
        var mEl = document.getElementById(mIds[mi]);
        if (mEl && mEl.parentNode && mEl.parentNode !== document.body) {
          document.body.appendChild(mEl);
        }
      }

      var escB = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      };
      var cleanB = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };

      var origAdd = document.getElementById('open-create-modal');
      var origEquity = document.getElementById('open-equity-modal');
      var container = document.querySelector('.page-content > .container-fluid') || pageEl;

      var hero = document.createElement('div');
      hero.className = 'iba-hero';
      hero.innerHTML = '<div class="iba-hero-top">'
        +   '<div>'
        +     '<div class="iba-hero-title">Bank Hesabları</div>'
        +     '<div class="iba-hero-sub" id="iba-hero-sub">Hesablar yüklənir...</div>'
        +   '</div>'
        +   '<div class="iba-hero-actions">'
        +     (origEquity ? '<button type="button" class="iba-hero-btn equity" id="iba-equity-btn"><i class="fas fa-user-tie"></i><span>Kapital</span></button>' : '')
        +     (origAdd ? '<button type="button" class="iba-hero-btn add" id="iba-add-btn"><i class="fas fa-plus"></i><span>Yeni</span></button>' : '')
        +   '</div>'
        + '</div>'
        + '<div class="iba-kpis">'
        +   '<div class="iba-kpi"><div class="iba-kpi-k">Ümumi Balans</div><div class="iba-kpi-v" id="iba-kpi-total">0.00 AZN</div></div>'
        +   '<div class="iba-kpi"><div class="iba-kpi-k">Aktiv Hesab</div><div class="iba-kpi-v" id="iba-kpi-count">0</div></div>'
        + '</div>';

      var searchBox = document.createElement('div');
      searchBox.className = 'iba-search-box';
      searchBox.innerHTML = '<i class="fas fa-search" style="color:#94A3B8;font-size:13px;"></i>'
        + '<input type="text" id="iba-search-input" placeholder="Hesab adı, filial, valyuta axtar..." />';

      if (container) {
        var anchor = (baCard && baCard.closest('.row')) || container.firstChild;
        if (anchor && anchor.parentNode) {
          anchor.parentNode.insertBefore(hero, anchor);
          anchor.parentNode.insertBefore(searchBox, anchor);
        }
      }

      var addBtn = document.getElementById('iba-add-btn');
      if (addBtn && origAdd) {
        addBtn.addEventListener('click', function() {
          if (window.jQuery) window.jQuery(origAdd).trigger('click');
          else origAdd.click();
        });
      }
      var eqBtn = document.getElementById('iba-equity-btn');
      if (eqBtn && origEquity) {
        eqBtn.addEventListener('click', function() {
          if (window.jQuery) window.jQuery(origEquity).trigger('click');
          else origEquity.click();
        });
      }

      var parentBox = baTable.closest('.table-responsive') || baTable.parentNode;
      var cardsWrap = document.createElement('div');
      cardsWrap.id = 'idrak-bank-cards-list';
      cardsWrap.className = 'iba-cards-list';
      if (parentBox && parentBox.parentNode) {
        parentBox.parentNode.insertBefore(cardsWrap, parentBox);
      }

      var searchInput = document.getElementById('iba-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', function() {
          var q = (searchInput.value || '').trim().toLowerCase();
          var cards = cardsWrap.querySelectorAll('.iba-card');
          for (var ci = 0; ci < cards.length; ci++) {
            var txt = (cards[ci].textContent || '').toLowerCase();
            cards[ci].style.display = (!q || txt.indexOf(q) !== -1) ? '' : 'none';
          }
        });
      }

      var openAccountSheet = function(acc) {
        var old = document.getElementById('iba-sheet-backdrop');
        if (old && old.parentNode) old.parentNode.removeChild(old);

        var bd = document.createElement('div');
        bd.id = 'iba-sheet-backdrop';
        bd.innerHTML = '<div id="iba-sheet">'
          + '<div class="iba-sheet-handle"></div>'
          + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">'
          +   '<div style="flex:1;min-width:0;">'
          +     '<div style="font-size:16.5px;font-weight:900;color:#0F172A;">' + escB(acc.name) + '</div>'
          +     '<div class="iba-chips">'
          +       (acc.type ? '<span class="iba-chip type">' + escB(acc.type) + '</span>' : '')
          +       (acc.filial ? '<span class="iba-chip">' + escB(acc.filial) + '</span>' : '')
          +       (acc.company ? '<span class="iba-chip">' + escB(acc.company) + '</span>' : '')
          +     '</div>'
          +   '</div>'
          +   '<button type="button" id="iba-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
          + '</div>'
          + '<div class="iba-bal-row">'
          +   '<div class="iba-bal-box"><div class="iba-bal-k">Cari Balans</div><div class="iba-bal-v ' + (acc.isNeg ? 'neg' : 'pos') + '">' + escB(acc.currentBal) + '</div></div>'
          +   '<div class="iba-bal-box"><div class="iba-bal-k">Başlanğıc Balans</div><div class="iba-bal-v">' + escB(acc.openingBal) + '</div></div>'
          + '</div>'
          + '<div class="iba-sheet-actions" id="iba-sheet-actions"></div>'
          + '</div>';
        document.body.appendChild(bd);

        var closeSheet = function() {
          if (bd && bd.parentNode) bd.parentNode.removeChild(bd);
        };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'iba-sheet-close')) closeSheet();
        });

        var actWrap = document.getElementById('iba-sheet-actions');
        var rawBtns = acc.actionCol ? acc.actionCol.querySelectorAll('a, button') : [];
        if (actWrap) {
          for (var b = 0; b < rawBtns.length; b++) {
            (function(origBtn) {
              var cls = origBtn.className || '';
              var ico = origBtn.querySelector('i') ? origBtn.querySelector('i').className : 'fas fa-bolt';
              var lbl = (origBtn.getAttribute('data-title') || origBtn.getAttribute('data-bs-original-title') || origBtn.getAttribute('title') || cleanB(origBtn) || '').trim();
              if (!lbl) {
                if (cls.indexOf('open-transfer-modal') !== -1 || ico.indexOf('fa-exchange') !== -1) lbl = 'Transfer';
                else if (ico.indexOf('fa-trash') !== -1 || cls.indexOf('delete') !== -1) lbl = 'Sil';
                else if (ico.indexOf('fa-pen') !== -1 || ico.indexOf('fa-edit') !== -1 || cls.indexOf('edit') !== -1) lbl = 'Düzəliş et';
                else lbl = 'Əməliyyat';
              }
              var isDanger = cls.indexOf('danger') !== -1 || ico.indexOf('fa-trash') !== -1;
              var isPrimary = cls.indexOf('primary') !== -1 || cls.indexOf('open-transfer-modal') !== -1 || cls.indexOf('edit') !== -1;
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'iba-sheet-act' + (isDanger ? ' danger' : (isPrimary ? ' primary' : ''));
              btn.innerHTML = '<i class="' + escB(ico) + '"></i><span>' + escB(lbl) + '</span>';
              btn.addEventListener('click', function(ev) {
                ev.preventDefault();
                ev.stopPropagation();
                closeSheet();
                setTimeout(function() {
                  if (window.jQuery) window.jQuery(origBtn).trigger('click');
                  else origBtn.click();
                }, 60);
              });
              actWrap.appendChild(btn);
            })(rawBtns[b]);
          }
        }
      };

      var renderAccounts = function() {
        var tbody = baTable.querySelector('tbody');
        if (!tbody) return;
        var ths = baTable.querySelectorAll('thead > tr > th');
        var headers = [];
        for (var h = 0; h < ths.length; h++) {
          headers.push({ txt: cleanB(ths[h]).toLowerCase(), cls: (ths[h].className || '').toLowerCase() });
        }

        var rows = [];
        for (var r = 0; r < tbody.children.length; r++) {
          var tr = tbody.children[r];
          if (tr.tagName === 'TR' && !tr.classList.contains('child')) rows.push(tr);
        }

        cardsWrap.innerHTML = '';
        if (!rows.length || tbody.querySelector('.dataTables_empty')) {
          cardsWrap.innerHTML = '<div style="text-align:center;padding:28px 14px;color:#64748B;font-size:13px;font-weight:700;background:#FFFFFF;border-radius:16px;">Hesab tapılmadı</div>';
          return;
        }

        var totalBal = 0;
        var hasMasked = false;

        for (var i = 0; i < rows.length; i++) {
          (function(row) {
            var tds = [];
            for (var c = 0; c < row.children.length; c++) {
              if (row.children[c].tagName === 'TD') tds.push(row.children[c]);
            }
            if (tds.length < 4) return;

            var hasCb = tds[0] && (tds[0].classList.contains('col-checkbox') || !!tds[0].querySelector('input[type="checkbox"]'));
            var off = hasCb ? 1 : 0;

            var findCol = function(matchers, fb) {
              for (var hi = 0; hi < headers.length && hi < tds.length; hi++) {
                for (var mi = 0; mi < matchers.length; mi++) {
                  if (headers[hi].cls.indexOf(matchers[mi]) !== -1 || headers[hi].txt.indexOf(matchers[mi]) !== -1) {
                    return tds[hi];
                  }
                }
              }
              return typeof fb === 'number' && tds[fb] ? tds[fb] : null;
            };

            var name = cleanB(findCol(['account_name', 'hesab adı'], off)) || 'Hesab';
            var company = cleanB(findCol(['company', 'şirkət'], off + 1));
            var filial = cleanB(findCol(['filial'], off + 2));
            var currency = cleanB(findCol(['currency', 'valyuta'], off + 3));
            var openingBal = cleanB(findCol(['opening_balance', 'başlanğıc'], off + 4)) || '0.00';
            var currentBal = cleanB(findCol(['current_balance', 'cari balans'], off + 5)) || '0.00';
            var accType = cleanB(findCol(['account_type', 'hesab tipi'], off + 6));
            var isFounderTxt = cleanB(findCol(['is_founder', 'təsisçi'], off + 7)).toLowerCase();
            var isDefaultTxt = cleanB(findCol(['is_default', 'əsas'], off + 8)).toLowerCase();

            var actionCol = null;
            for (var ai = 0; ai < tds.length; ai++) {
              if (tds[ai].classList.contains('actions-column')) { actionCol = tds[ai]; break; }
            }
            if (!actionCol) actionCol = tds[tds.length - 1];

            var isFounder = isFounderTxt.indexOf('bəli') !== -1 || isFounderTxt.indexOf('beli') !== -1;
            var isDefault = isDefaultTxt.indexOf('bəli') !== -1 || isDefaultTxt.indexOf('beli') !== -1;
            var isNeg = currentBal.indexOf('-') !== -1;

            if (currentBal.indexOf('*') !== -1) {
              hasMasked = true;
            } else {
              var parsed = parseFloat(currentBal.replace(/[^0-9.-]/g, ''));
              if (!isNaN(parsed)) totalBal += parsed;
            }

            var origTransferBtn = actionCol ? actionCol.querySelector('.open-transfer-modal') : null;

            var accObj = {
              name: name,
              company: company,
              filial: filial,
              currency: currency,
              openingBal: openingBal,
              currentBal: currentBal,
              type: accType,
              isNeg: isNeg,
              actionCol: actionCol
            };

            var card = document.createElement('div');
            card.className = 'iba-card';
            card.innerHTML = '<div class="iba-card-top">'
              +   '<div class="iba-card-name">' + escB(name) + '</div>'
              +   (currency ? '<span class="iba-chip">' + escB(currency) + '</span>' : '')
              + '</div>'
              + '<div class="iba-chips">'
              +   (accType ? '<span class="iba-chip type">' + escB(accType) + '</span>' : '')
              +   (isDefault ? '<span class="iba-chip def"><i class="fas fa-check-circle"></i>Əsas</span>' : '')
              +   (isFounder ? '<span class="iba-chip founder"><i class="fas fa-user-tie"></i>Təsisçi</span>' : '')
              +   (filial && filial !== '-' ? '<span class="iba-chip">' + escB(filial) + '</span>' : '')
              +   (company && company !== '-' ? '<span class="iba-chip">' + escB(company) + '</span>' : '')
              + '</div>'
              + '<div class="iba-bal-row">'
              +   '<div class="iba-bal-box"><div class="iba-bal-k">Cari Balans</div><div class="iba-bal-v ' + (isNeg ? 'neg' : 'pos') + '">' + escB(currentBal) + '</div></div>'
              +   '<div class="iba-bal-box"><div class="iba-bal-k">Başlanğıc</div><div class="iba-bal-v">' + escB(openingBal) + '</div></div>'
              + '</div>'
              + '<div class="iba-foot">'
              +   (origTransferBtn ? '<button type="button" class="iba-foot-btn primary js-iba-transfer"><i class="fas fa-exchange-alt"></i><span>Transfer</span></button>' : '')
              +   '<button type="button" class="iba-foot-btn js-iba-actions"><i class="fas fa-ellipsis-h"></i><span>Əməliyyatlar</span></button>'
              + '</div>';

            var trBtn = card.querySelector('.js-iba-transfer');
            if (trBtn && origTransferBtn) {
              trBtn.addEventListener('click', function(ev) {
                ev.preventDefault();
                ev.stopPropagation();
                if (window.jQuery) window.jQuery(origTransferBtn).trigger('click');
                else origTransferBtn.click();
              });
            }
            var actBtn = card.querySelector('.js-iba-actions');
            if (actBtn) {
              actBtn.addEventListener('click', function(ev) {
                ev.preventDefault();
                ev.stopPropagation();
                openAccountSheet(accObj);
              });
            }
            card.addEventListener('click', function() {
              openAccountSheet(accObj);
            });
            cardsWrap.appendChild(card);
          })(rows[i]);
        }

        var totEl = document.getElementById('iba-kpi-total');
        var cntEl = document.getElementById('iba-kpi-count');
        var subEl = document.getElementById('iba-hero-sub');
        if (totEl) {
          totEl.textContent = hasMasked
            ? '***'
            : (totalBal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' AZN');
        }
        if (cntEl) cntEl.textContent = String(rows.length);
        if (subEl) subEl.textContent = rows.length + ' bank və kassa hesabı';
      };

      renderAccounts();
      var tb = baTable.querySelector('tbody');
      if (tb && typeof MutationObserver !== 'undefined') {
        var baObs = new MutationObserver(function() { renderAccounts(); });
        baObs.observe(tb, { childList: true, subtree: true });
      }
      if (window.jQuery) {
        window.jQuery(baTable).on('draw.dt', function() { renderAccounts(); });
      }
    }
  } catch (bae) {}
`;
