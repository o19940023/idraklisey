/**
 * Bildirişlər — 2026–2027 Flagship Mobile Module (/panel/notifications)
 * 100% Mobile-Only — Supports ALL Roles (Student, Parent, Teacher, Admin)
 *
 * Features:
 *  - Dedicated non-.card Deep Midnight Navy curved header (#081028 -> #10204A, radius 26px)
 *  - Unread / Total live counters + 1-tap "Hamısını oxu" proxy to real #mark-all-read-btn
 *  - Integrated dark-glass live search + iOS segmented filter pills (Hamısı / Oxunmamış / Oxunmuş)
 *  - Floating 2026 notification cards with luminous unread accent, squircle icons & clean actions
 *  - 2026 Dark-Header Bottom-Sheet styling for notification detail modal
 */

export const NOTIFICATIONS_MOBILE_CSS = `
  /* =========================================================
     BİLDİRİŞLƏR — 2026–2027 APPLE / LINEAR NOTIFICATION CENTER
     ========================================================= */
  body.idrak-notif-mobile {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  body.idrak-notif-mobile .page-content {
    padding: 0 12px 104px 12px !important;
    margin-top: 0 !important;
    background: #F4F7FC !important;
  }

  body.idrak-notif-mobile .page-content > .container-fluid {
    padding: 0 !important;
  }

  /* Hide web page-title-box (replaced by #idrak-notif-dark-header) */
  body.idrak-notif-mobile .page-title-box,
  body.idrak-notif-mobile .row:has(.page-title-box) {
    display: none !important;
  }

  /* Flatten outer desktop white .card wrapper so notification cards float cleanly on #F4F7FC */
  body.idrak-notif-mobile .card:has(.notifications-container) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }

  body.idrak-notif-mobile .card:has(.notifications-container) > .card-body {
    padding: 0 !important;
  }

  /* 1. DEDICATED SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER */
  #idrak-notif-dark-header {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    margin: 0 -12px 12px -12px !important;
    padding: 4px 14px 18px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.24) !important;
    color: #FFFFFF !important;
  }

  .idrak-notif-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .idrak-notif-badges {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    min-width: 0 !important;
  }

  .idrak-notif-count-pill {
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

  .idrak-notif-unread-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    background: rgba(37, 99, 235, 0.35) !important;
    border: 1px solid rgba(96, 165, 250, 0.5) !important;
    color: #BFDBFE !important;
    border-radius: 999px !important;
    padding: 4px 9px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
  }

  .idrak-notif-markall-btn {
    height: 32px !important;
    padding: 0 11px !important;
    border-radius: 999px !important;
    border: 1px solid rgba(52, 211, 153, 0.4) !important;
    background: rgba(16, 185, 129, 0.16) !important;
    color: #6EE7B7 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  .idrak-notif-markall-btn:active {
    transform: scale(0.95) !important;
  }

  .idrak-notif-search-wrap {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
  }

  .idrak-notif-search-wrap i {
    position: absolute !important;
    left: 12px !important;
    color: rgba(148, 163, 184, 0.9) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .idrak-notif-search-input {
    width: 100% !important;
    height: 38px !important;
    padding: 0 12px 0 34px !important;
    border-radius: 13px !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    background: rgba(255, 255, 255, 0.09) !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 500 !important;
    outline: none !important;
  }

  .idrak-notif-search-input::placeholder {
    color: rgba(148, 163, 184, 0.85) !important;
  }

  /* 2. iOS SEGMENTED FILTER PILLS */
  .idrak-notif-tabs {
    display: flex !important;
    gap: 7px !important;
    padding: 2px 0 10px 0 !important;
  }

  .idrak-notif-tab {
    flex: 1 !important;
    border-radius: 999px !important;
    padding: 7px 10px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    color: #475569 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
    text-align: center !important;
    cursor: pointer !important;
    white-space: nowrap !important;
  }

  .idrak-notif-tab.active {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.34) !important;
  }

  /* 3. FLOATING 2026 NOTIFICATION CARDS */
  body.idrak-notif-mobile .notifications-container {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  body.idrak-notif-mobile .notification-card-item {
    border-radius: 18px !important;
    padding: 13px 14px !important;
    margin-bottom: 0 !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    transition: transform 0.14s ease !important;
  }

  body.idrak-notif-mobile .notification-card-item:active {
    transform: scale(0.985) !important;
  }

  body.idrak-notif-mobile .notification-card-item.is-unread {
    border-left: 4px solid #2563EB !important;
    background: linear-gradient(135deg, #FFFFFF 0%, #F5F9FF 100%) !important;
    box-shadow: 0 6px 18px rgba(37, 99, 235, 0.09) !important;
  }

  body.idrak-notif-mobile .notification-card-item.is-read {
    opacity: 0.88 !important;
  }

  body.idrak-notif-mobile .notif-icon-circle {
    width: 40px !important;
    height: 40px !important;
    border-radius: 13px !important;
    font-size: 17px !important;
    background: #EEF2FF !important;
    color: #2563EB !important;
  }

  body.idrak-notif-mobile .notif-title {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: normal !important;
    line-height: 1.25 !important;
  }

  body.idrak-notif-mobile .notif-message {
    font-size: 12.5px !important;
    line-height: 1.45 !important;
    color: #475569 !important;
    margin-top: 4px !important;
    margin-bottom: 10px !important;
  }

  body.idrak-notif-mobile .notification-card-item .direct-action-link {
    border-radius: 10px !important;
    padding: 6px 12px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
  }

  body.idrak-notif-mobile .notification-card-item .detail-btn {
    border-radius: 10px !important;
    padding: 6px 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    background: #F1F5F9 !important;
    color: #334155 !important;
    border: 1px solid #E2E8F0 !important;
  }

  /* 4. 2026 DARK-HEADER NOTIFICATION DETAIL MODAL */
  body.idrak-notif-mobile .modal .modal-dialog {
    margin: 12px !important;
  }

  body.idrak-notif-mobile .modal .modal-content {
    border-radius: 24px !important;
    border: none !important;
    overflow: hidden !important;
    box-shadow: 0 20px 50px rgba(8, 16, 40, 0.35) !important;
  }

  body.idrak-notif-mobile .modal .modal-header {
    background: linear-gradient(135deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 18px !important;
    border-bottom: none !important;
  }

  body.idrak-notif-mobile .modal .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15.5px !important;
    font-weight: 800 !important;
  }

  body.idrak-notif-mobile .modal .modal-header .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
  }
`;

export const NOTIFICATIONS_MOBILE_JS = `
  (function() {
    try {
      var path = window.location.pathname || '';
      if (path.indexOf('/notifications') === -1) return;

      document.body.classList.add('idrak-notif-mobile');

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container || document.getElementById('idrak-notif-dark-header')) return;

      var allCards = document.querySelectorAll('.notification-card-item');
      var unreadCards = document.querySelectorAll('.notification-card-item.is-unread');
      var totalCounterEl = document.getElementById('unread-counter');
      var totalLabel = totalCounterEl ? (totalCounterEl.textContent || '').trim() : (allCards.length + ' bildiriş');
      var realMarkAllBtn = document.getElementById('mark-all-read-btn');

      var headerEl = document.createElement('div');
      headerEl.id = 'idrak-notif-dark-header';
      headerEl.innerHTML =
        '<div class="idrak-notif-top-row">'
        + '<div class="idrak-notif-badges">'
        + '<span class="idrak-notif-count-pill"><i class="fas fa-bell" style="color:#60A5FA;"></i> ' + totalLabel + '</span>'
        + (unreadCards.length > 0 ? '<span class="idrak-notif-unread-pill" id="idrak-notif-unread-badge">' + unreadCards.length + ' yeni</span>' : '')
        + '</div>'
        + (realMarkAllBtn ? '<button type="button" id="idrak-notif-markall-proxy" class="idrak-notif-markall-btn"><i class="fas fa-check-double"></i> Hamısını oxu</button>' : '')
        + '</div>'
        + '<div class="idrak-notif-search-wrap">'
        + '<i class="fas fa-search"></i>'
        + '<input type="search" id="idrak-notif-live-search" class="idrak-notif-search-input" placeholder="Bildirişlərdə axtar..." />'
        + '</div>';

      var tabsEl = document.createElement('div');
      tabsEl.className = 'idrak-notif-tabs';
      tabsEl.innerHTML =
        '<button type="button" class="idrak-notif-tab active" data-nfilter="all">Hamısı (' + allCards.length + ')</button>'
        + '<button type="button" class="idrak-notif-tab" data-nfilter="unread">Oxunmamış (' + unreadCards.length + ')</button>'
        + '<button type="button" class="idrak-notif-tab" data-nfilter="read">Oxunmuş (' + Math.max(0, allCards.length - unreadCards.length) + ')</button>';

      container.insertBefore(tabsEl, container.firstChild);
      container.insertBefore(headerEl, container.firstChild);

      var proxyMarkAll = document.getElementById('idrak-notif-markall-proxy');
      if (proxyMarkAll && realMarkAllBtn) {
        proxyMarkAll.addEventListener('click', function() {
          realMarkAllBtn.click();
        });
      }

      var activeFilter = 'all';
      var searchInput = document.getElementById('idrak-notif-live-search');

      var applyNotifFilter = function() {
        var q = searchInput ? (searchInput.value || '').toLowerCase().trim() : '';
        var cards = document.querySelectorAll('.notification-card-item');
        for (var i = 0; i < cards.length; i++) {
          var c = cards[i];
          var isUnread = c.classList.contains('is-unread');
          var tabOk = activeFilter === 'all' || (activeFilter === 'unread' ? isUnread : !isUnread);
          var txt = (c.textContent || '').toLowerCase();
          var qOk = !q || txt.indexOf(q) !== -1;
          c.style.setProperty('display', (tabOk && qOk) ? '' : 'none', 'important');
        }
      };

      if (searchInput) {
        searchInput.addEventListener('input', applyNotifFilter);
      }

      tabsEl.querySelectorAll('.idrak-notif-tab').forEach(function(btn) {
        btn.addEventListener('click', function() {
          tabsEl.querySelectorAll('.idrak-notif-tab').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          activeFilter = btn.getAttribute('data-nfilter') || 'all';
          applyNotifFilter();
        });
      });
    } catch (e) {}
  })();
`;
