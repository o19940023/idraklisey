/**
 * ============================================================================
 * 2026-2027 FLAGSHIP XƏZİNƏDAR / MALİYYƏ (TREASURY) MOBILE HOME HUB
 * Target roles: Xəzinədar, Kassir, Mühasib (Finance)
 * Page: /panel (dashboard only)
 *
 * 100% Mobile-Only — zero changes to Laravel backend, API, or database.
 * Features:
 *   1. Deep Emerald / Midnight Navy Executive Treasury Hero with live KPIs
 *   2. 3-Column Quick Actions Grid (Ödənişlər, Gəlir/Xərc Jurnalı, Bank/Kassa,
 *      Kənar Tərəflər, Kateqoriyalar, Nəqliyyat Tarifləri, Xərc Mərkəzləri)
 *   3. Scrapes live Finance dashboard figures & upcoming payments if present
 * ============================================================================
 */

export const FINANCE_HOME_MOBILE_CSS = `
  /* =========================================================
     XƏZİNƏDAR / MALİYYƏ ROLE CUSTOM MOBILE HOME HUB
     ========================================================= */
  .idrak-finance-home-active .dash-hero-banner,
  .idrak-finance-home-active > .container-fluid > .row:not(#idrak-finance-home-row),
  .idrak-finance-home-active .page-content > .container-fluid > .row:not(#idrak-finance-home-row),
  .idrak-finance-home-active .pr-hero-card,
  .idrak-finance-home-active #idrak-staff-mobile-hub,
  .idrak-finance-home-active #idrak-teacher-home-row,
  .idrak-finance-home-active #idrak-sinif-home-row,
  .idrak-finance-home-active #idrak-deputy-home-row,
  .idrak-finance-home-active #idrak-hr-home-row,
  .idrak-finance-home-active #idrak-it-home-row {
    display: none !important;
  }

  #idrak-finance-home-row#idrak-finance-home-row,
  #idrak-finance-home-row {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  #idrak-finance-home {
    display: flex !important;
    flex-direction: column !important;
    gap: 13px !important;
    margin: 4px 0 34px 0 !important;
    padding: 0 2px !important;
  }

  .ifh-sec-title {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-left: 9px !important;
    border-left: 3.5px solid #059669 !important;
    margin: 4px 0 -4px 0 !important;
  }

  .ifh-sec-title span {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.45px !important;
  }

  .ifh-sec-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #059669 !important;
    text-decoration: none !important;
  }

  /* ── 1. TREASURY EXECUTIVE HERO CARD ── */
  .ifh-hero-card {
    background: linear-gradient(135deg, #06131F 0%, #0B2B3C 52%, #065F46 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 10px 28px rgba(6, 30, 31, 0.3) !important;
    position: relative !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 11px !important;
  }

  .ifh-hero-card::after {
    content: '' !important;
    position: absolute !important;
    top: -38px !important;
    right: -38px !important;
    width: 150px !important;
    height: 150px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(52, 211, 153, 0.32) 0%, transparent 70%) !important;
    pointer-events: none !important;
  }

  .ifh-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .ifh-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    background: rgba(16, 185, 129, 0.2) !important;
    border: 1px solid rgba(110, 231, 183, 0.45) !important;
    color: #D1FAE5 !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    letter-spacing: 0.35px !important;
    text-transform: uppercase !important;
  }

  .ifh-pulse-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    background: #34D399 !important;
    box-shadow: 0 0 8px #34D399 !important;
  }

  .ifh-hero-cta {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: #FFFFFF !important;
    color: #064E3B !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    padding: 6px 11px !important;
    border-radius: 11px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18) !important;
  }

  .ifh-hero-title {
    font-size: 17.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.25 !important;
    letter-spacing: -0.3px !important;
  }

  .ifh-hero-sub {
    font-size: 11px !important;
    color: rgba(226, 232, 240, 0.85) !important;
    margin: -5px 0 0 0 !important;
    line-height: 1.35 !important;
  }

  .ifh-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 7px !important;
  }

  .ifh-kpi-box {
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.15) !important;
    border-radius: 13px !important;
    padding: 8px 5px !important;
    text-align: center !important;
    text-decoration: none !important;
    color: #FFFFFF !important;
  }

  .ifh-kpi-val {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    line-height: 1.2 !important;
    color: #FFFFFF !important;
    word-break: break-word !important;
  }

  .ifh-kpi-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.78) !important;
    margin-top: 2px !important;
  }

  /* ── 2. QUICK ACTIONS 3-COL GRID ── */
  .ifh-quick-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
  }

  .ifh-q-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 11px 6px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 7px !important;
    text-decoration: none !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    min-height: 82px !important;
  }

  .ifh-q-card:active {
    transform: scale(0.97) !important;
    background: #F8FAFC !important;
  }

  .ifh-q-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
  }

  .ifh-q-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    text-align: center !important;
    line-height: 1.2 !important;
  }

  /* ── 3. OPERATION CARDS ── */
  .ifh-action-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .ifh-op-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 12px 13px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    text-decoration: none !important;
    color: inherit !important;
  }

  .ifh-op-left {
    display: flex !important;
    align-items: center !important;
    gap: 11px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .ifh-op-ico {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    flex-shrink: 0 !important;
  }

  .ifh-op-title {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .ifh-op-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }
`;

export const FINANCE_HOME_MOBILE_JS = `
(function() {
  var attempts = 0;
  var maxAttempts = 35;

  try {
    if (!document.getElementById('idrak-finance-home-style')) {
      var fStyle = document.createElement('style');
      fStyle.id = 'idrak-finance-home-style';
      fStyle.textContent = ${JSON.stringify(FINANCE_HOME_MOBILE_CSS)};
      (document.head || document.documentElement).appendChild(fStyle);
    }
  } catch (se) {}

  function tryInitFinanceHome() {
    attempts++;
    try {
      if (document.getElementById('idrak-finance-home')) return true;

      var norm = function(s) {
        var str = String(s || '').trim().toLowerCase();
        if (typeof str.normalize === 'function') {
          str = str.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
        }
        return str;
      };

      var roleEl = document.querySelector('#page-header-user-dropdown small, .vertical-menu small, .user-name-text small');
      var breadcrumbEl = document.querySelector('.breadcrumb-item.active, .page-title-right');
      var roleStr = window.__IDRAK_USER_ROLE || (roleEl ? roleEl.textContent : '') || (breadcrumbEl ? breadcrumbEl.textContent : '');
      var roleTxt = norm(roleStr);

      var isFinanceRole = (
        roleTxt.indexOf('xezinedar') !== -1 ||
        roleTxt.indexOf('xəzinədar') !== -1 ||
        roleTxt.indexOf('kassir') !== -1 ||
        roleTxt.indexOf('cashier') !== -1 ||
        roleTxt.indexOf('treasurer') !== -1 ||
        roleTxt.indexOf('muhasib') !== -1 ||
        roleTxt.indexOf('mühasib') !== -1
      );

      var isExcluded = (
        roleTxt.indexOf('super') !== -1 ||
        roleTxt.indexOf('hr') !== -1 ||
        roleTxt.indexOf('insan resurs') !== -1 ||
        roleTxt.indexOf('qebul') !== -1 ||
        roleTxt.indexOf('valideyn') !== -1 ||
        roleTxt.indexOf('parent') !== -1 ||
        roleTxt.indexOf('sagird') !== -1 ||
        roleTxt.indexOf('student') !== -1 ||
        roleTxt.indexOf('innovativ') !== -1 ||
        roleTxt.indexOf('muellim') !== -1 ||
        roleTxt.indexOf('direktor') !== -1
      );

      if (!isFinanceRole || isExcluded) return false;

      var dash = document.querySelector('.dashboard-page') || document.querySelector('.page-content') || document.body;
      if (!dash) return false;

      dash.classList.add('idrak-finance-home-active');
      dash.classList.remove('idrak-teacher-home-active');
      var oldT = document.getElementById('idrak-teacher-home-row');
      if (oldT && oldT.parentNode) oldT.parentNode.removeChild(oldT);

      var origin = window.location.origin;
      var esc = function(s) {
        return String(s == null ? '' : s)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      };

      // 1. Collect permitted links from #side-menu
      var sideLinks = document.querySelectorAll('#side-menu a[href]');
      var hrefs = [];
      for (var i = 0; i < sideLinks.length; i++) {
        var h = sideLinks[i].href || sideLinks[i].getAttribute('href') || '';
        if (h && h !== '#' && h.indexOf('javascript:') !== 0) {
          hrefs.push(h);
        }
      }
      var findLink = function(needle, fallback) {
        for (var k = 0; k < hrefs.length; k++) {
          if (hrefs[k].toLowerCase().indexOf(needle) !== -1) return hrefs[k];
        }
        return fallback;
      };

      var URLS = {
        payments: findLink('/student-payments', origin + '/panel/academic/finance/student-payments'),
        ledger: findLink('/general-ledger', origin + '/panel/academic/finance/general-ledger'),
        bankAccounts: findLink('/bank-accounts', origin + '/panel/academic/finance/dictionary/bank-accounts'),
        externalEntities: findLink('/external-entities', origin + '/panel/academic/finance/dictionary/external-entities'),
        categories: findLink('/dictionary/categories', origin + '/panel/academic/finance/dictionary/categories'),
        transportRates: findLink('/transport-rates', origin + '/panel/academic/finance/dictionary/transport-rates'),
        costCenters: findLink('cost_centers', origin + '/panel/cost_centers'),
        notifications: origin + '/panel/notifications'
      };

      var catalog = [
        { needle: '/student-payments', url: URLS.payments, label: 'Ödənişlər', ico: 'fa-money-bill-wave', bg: '#ECFDF5', fg: '#059669' },
        { needle: '/general-ledger', url: URLS.ledger, label: 'Kassa Jurnalı', ico: 'fa-book', bg: '#EFF6FF', fg: '#2563EB' },
        { needle: '/bank-accounts', url: URLS.bankAccounts, label: 'Bank / Kassa', ico: 'fa-university', bg: '#EEF2FF', fg: '#4F46E5' },
        { needle: '/external-entities', url: URLS.externalEntities, label: 'Kənar Tərəflər', ico: 'fa-building', bg: '#FFF7ED', fg: '#EA580C' },
        { needle: '/dictionary/categories', url: URLS.categories, label: 'Kateqoriyalar', ico: 'fa-tags', bg: '#F5F3FF', fg: '#7C3AED' },
        { needle: '/transport-rates', url: URLS.transportRates, label: 'Nəqliyyat', ico: 'fa-bus', bg: '#ECFEFF', fg: '#0891B2' },
        { needle: 'cost_centers', url: URLS.costCenters, label: 'Xərc Mərkəzi', ico: 'fa-sitemap', bg: '#FDF2F8', fg: '#DB2777' }
      ];

      var shortcuts = catalog.filter(function(item) {
        if (hrefs.length === 0) return true;
        return hrefs.some(function(h) { return h.toLowerCase().indexOf(item.needle) !== -1; });
      }).slice(0, 6);

      // 2. Scrape any Finance KPI numbers from dashboard DOM (if rendered)
      var kpiCards = [];
      try {
        dash.querySelectorAll('.kpi-card, .metric-card').forEach(function(c) {
          var v = (c.querySelector('h2, h3, h4, .metric-num, .fw-bold.fs-4') || {}).textContent || '';
          var l = (c.querySelector('p, .metric-label, .text-muted, small') || {}).textContent || '';
          v = v.replace(/\\s+/g, ' ').trim();
          l = l.replace(/\\s+/g, ' ').trim();
          if (v && l && kpiCards.length < 3) {
            kpiCards.push({ val: v, lbl: l });
          }
        });
      } catch (ke) {}

      var isMuhasib = roleTxt.indexOf('muhasib') !== -1 || roleTxt.indexOf('mühasib') !== -1;
      var kpiHtml = kpiCards.length >= 2
        ? kpiCards.map(function(k) {
            return '<a href="' + esc(URLS.ledger) + '" class="ifh-kpi-box"><div class="ifh-kpi-val">' + esc(k.val) + '</div><div class="ifh-kpi-lbl">' + esc(k.lbl) + '</div></a>';
          }).join('')
        : (
            '<a href="' + esc(URLS.payments) + '" class="ifh-kpi-box"><div class="ifh-kpi-val" style="color:#6EE7B7 !important;"><i class="fas fa-wallet"></i></div><div class="ifh-kpi-lbl">Ödənişlər</div></a>' +
            '<a href="' + esc(URLS.ledger) + '" class="ifh-kpi-box"><div class="ifh-kpi-val" style="color:#93C5FD !important;"><i class="fas fa-exchange-alt"></i></div><div class="ifh-kpi-lbl">Gəlir / Xərc</div></a>' +
            '<a href="' + esc(URLS.bankAccounts) + '" class="ifh-kpi-box"><div class="ifh-kpi-val" style="color:#FCD34D !important;"><i class="fas fa-landmark"></i></div><div class="ifh-kpi-lbl">Hesablar</div></a>'
          );

      var shortcutsHtml = shortcuts.map(function(sc) {
        return '<a href="' + esc(sc.url) + '" class="ifh-q-card">' +
          '<div class="ifh-q-ico" style="background:' + sc.bg + ' !important;color:' + sc.fg + ' !important;">' +
            '<i class="fas ' + sc.ico + '"></i>' +
          '</div>' +
          '<div class="ifh-q-lbl">' + esc(sc.label) + '</div>' +
        '</a>';
      }).join('');

      var rowWrap = document.createElement('div');
      rowWrap.className = 'row';
      rowWrap.id = 'idrak-finance-home-row';
      var colWrap = document.createElement('div');
      colWrap.className = 'col-12';

      var hub = document.createElement('div');
      hub.id = 'idrak-finance-home';
      hub.innerHTML =
        '<div class="ifh-hero-card">' +
          '<div class="ifh-hero-top">' +
            '<div class="ifh-badge"><span class="ifh-pulse-dot"></span> ' + (isMuhasib ? 'MÜHASİBAT • MALİYYƏ' : 'XƏZİNƏDAR • KASSA') + '</div>' +
            '<a href="' + esc(URLS.payments) + '" class="ifh-hero-cta"><i class="fas fa-plus-circle me-1"></i> Ödənişlər</a>' +
          '</div>' +
          '<h2 class="ifh-hero-title">Maliyyə və Kassa Mərkəzi</h2>' +
          '<p class="ifh-hero-sub">Şagird ödənişləri, kassa-bank əməliyyatları və xərc uçotu</p>' +
          '<div class="ifh-kpi-grid">' + kpiHtml + '</div>' +
        '</div>' +

        '<div class="ifh-sec-title"><span>Sürətli Keçidlər</span><a href="' + esc(URLS.ledger) + '" class="ifh-sec-link">Kassa Jurnalı →</a></div>' +
        '<div class="ifh-quick-grid">' + shortcutsHtml + '</div>' +

        '<div class="ifh-sec-title"><span>Əsas Əməliyyatlar</span></div>' +
        '<div class="ifh-action-list">' +
          '<a href="' + esc(URLS.payments) + '" class="ifh-op-card">' +
            '<div class="ifh-op-left">' +
              '<div class="ifh-op-ico" style="background:#ECFDF5 !important;color:#059669 !important;"><i class="fas fa-receipt"></i></div>' +
              '<div><div class="ifh-op-title">Şagird Ödənişləri və Qəbz</div><div class="ifh-op-sub">Ödəniş qəbulu, qəbzlər və tarixçə</div></div>' +
            '</div>' +
            '<i class="fas fa-chevron-right" style="color:#94A3B8;"></i>' +
          '</a>' +
          '<a href="' + esc(URLS.ledger) + '" class="ifh-op-card">' +
            '<div class="ifh-op-left">' +
              '<div class="ifh-op-ico" style="background:#EFF6FF !important;color:#2563EB !important;"><i class="fas fa-book-open"></i></div>' +
              '<div><div class="ifh-op-title">Ümumi Gəlir / Xərc Jurnalı</div><div class="ifh-op-sub">Kassa daxilolmaları və xərc qeydləri</div></div>' +
            '</div>' +
            '<i class="fas fa-chevron-right" style="color:#94A3B8;"></i>' +
          '</a>' +
          '<a href="' + esc(URLS.bankAccounts) + '" class="ifh-op-card">' +
            '<div class="ifh-op-left">' +
              '<div class="ifh-op-ico" style="background:#EEF2FF !important;color:#4F46E5 !important;"><i class="fas fa-university"></i></div>' +
              '<div><div class="ifh-op-title">Bank və Kassa Hesabları</div><div class="ifh-op-sub">Cari balanslar və hesab idarəetməsi</div></div>' +
            '</div>' +
            '<i class="fas fa-chevron-right" style="color:#94A3B8;"></i>' +
          '</a>' +
        '</div>';

      colWrap.appendChild(hub);
      rowWrap.appendChild(colWrap);

      var container = dash.querySelector('.container-fluid') || dash;
      container.insertBefore(rowWrap, container.firstChild);

      return true;
    } catch (err) {
      console.warn('[IDRAK-MOBILE] Finance Home Hub error:', err);
      return false;
    }
  }

  if (!tryInitFinanceHome()) {
    var tmr = setInterval(function() {
      if (tryInitFinanceHome() || attempts >= maxAttempts) {
        clearInterval(tmr);
      }
    }, 120);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', tryInitFinanceHome);
    }
    window.addEventListener('load', tryInitFinanceHome);
  }
})();
`;
