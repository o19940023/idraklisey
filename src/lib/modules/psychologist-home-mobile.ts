/**
 * IDRAK SCHOOL MOBILE — PSYCHOLOGIST (PSİXOLOQ) HOME HUB
 * Target role: "Psixoloq" / "Psychologist"
 * Page: /panel (dashboard only)
 *
 * Features:
 *  - Calm Executive Violet-Indigo Hero with live KPIs (Gözləyən Müayinə, Psixoloji Nəticə, Keçid İstisnası)
 *  - Permission-aware Quick Shortcuts (Psixoloji Nəticələr, İlk Müayinələr, Keçid İstisnaları, Akademik Qeydlər, Dərs Cədvəli, İdrak Meet, Meyarlar)
 *  - Tabbed live feed: Gözləyən Müayinələr | Son Nəticələr | Keçid İstisnaları
 *  - Safe bottom-bar clearance
 */

export const PSYCHOLOGIST_HOME_MOBILE_CSS = `
  .dashboard-page.idrak-psy-home-active > .container-fluid > .dash-hero-banner,
  .dashboard-page.idrak-psy-home-active > .container-fluid > .row:not(#idrak-psy-home-row),
  .dashboard-page.idrak-psy-home-active #idrak-staff-mobile-hub,
  .dashboard-page.idrak-psy-home-active #idrak-teacher-home,
  .dashboard-page.idrak-psy-home-active #idrak-erh-root {
    display: none !important;
  }

  #idrak-psy-home-row {
    display: block !important;
    margin: 0 !important;
    padding: 0 2px 98px 2px !important;
  }

  .ipsy-wrap {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }

  /* Calm Executive Violet-Indigo Hero */
  .ipsy-hero {
    position: relative !important;
    overflow: hidden !important;
    background: linear-gradient(135deg, #1E1B4B 0%, #3730A3 54%, #6D28D9 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 12px 28px rgba(30, 27, 75, 0.26) !important;
  }

  .ipsy-hero::after {
    content: '' !important;
    position: absolute !important;
    top: -60px !important;
    right: -45px !important;
    width: 180px !important;
    height: 180px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(216, 180, 254, 0.28) 0%, rgba(216, 180, 254, 0) 70%) !important;
    pointer-events: none !important;
  }

  .ipsy-hero-top {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 13px !important;
  }

  .ipsy-role-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.16) !important;
    color: #EDE9FE !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    margin-bottom: 6px !important;
  }

  .ipsy-hero-title {
    font-size: 17.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
    letter-spacing: -0.25px !important;
  }

  .ipsy-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(226, 232, 240, 0.86) !important;
    margin-top: 3px !important;
  }

  .ipsy-refresh {
    width: 34px !important;
    height: 34px !important;
    border-radius: 11px !important;
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
    background: rgba(255, 255, 255, 0.12) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  .ipsy-kpis {
    position: relative !important;
    z-index: 1 !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ipsy-kpi {
    background: rgba(255, 255, 255, 0.13) !important;
    border: 1px solid rgba(255, 255, 255, 0.15) !important;
    border-radius: 14px !important;
    padding: 9px 7px !important;
    text-align: center !important;
    text-decoration: none !important;
    display: block !important;
  }

  .ipsy-kpi-v {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.1 !important;
  }

  .ipsy-kpi-v.amber { color: #FDE68A !important; }
  .ipsy-kpi-v.mint { color: #A7F3D0 !important; }
  .ipsy-kpi-v.lilac { color: #DDD6FE !important; }

  .ipsy-kpi-k {
    font-size: 9px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.86) !important;
    text-transform: uppercase !important;
    margin-top: 3px !important;
    line-height: 1.2 !important;
  }

  .ipsy-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04) !important;
    padding: 13px 14px !important;
  }

  .ipsy-card-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    margin-bottom: 10px !important;
  }

  .ipsy-card-title {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
  }

  .ipsy-shortcuts {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ipsy-shortcut {
    display: flex !important;
    align-items: center !important;
    gap: 9px !important;
    padding: 10px 11px !important;
    border-radius: 14px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    text-decoration: none !important;
    color: #0F172A !important;
    transition: transform 0.14s ease !important;
  }

  .ipsy-shortcut:active {
    transform: scale(0.97) !important;
  }

  .ipsy-sc-ico {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    flex-shrink: 0 !important;
  }

  .ipsy-sc-lbl {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  .ipsy-sc-sub {
    font-size: 10px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 1px !important;
  }

  .ipsy-tabs {
    display: flex !important;
    gap: 6px !important;
    background: #F1F5F9 !important;
    padding: 4px !important;
    border-radius: 12px !important;
    margin-bottom: 10px !important;
  }

  .ipsy-tab {
    flex: 1 !important;
    border: none !important;
    background: transparent !important;
    color: #475569 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 7px 6px !important;
    border-radius: 9px !important;
    cursor: pointer !important;
    text-align: center !important;
  }

  .ipsy-tab.active {
    background: #FFFFFF !important;
    color: #4F46E5 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08) !important;
  }

  .ipsy-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .ipsy-item {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    padding: 10px 11px !important;
    border-radius: 13px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    text-decoration: none !important;
    color: #0F172A !important;
  }

  .ipsy-item-title {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .ipsy-item-sub {
    font-size: 11px !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .ipsy-badge {
    font-size: 10px !important;
    font-weight: 800 !important;
    padding: 3px 8px !important;
    border-radius: 999px !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .ipsy-empty {
    text-align: center !important;
    padding: 18px 10px !important;
    color: #64748B !important;
    font-size: 12px !important;
    font-weight: 600 !important;
  }
`;

export const PSYCHOLOGIST_HOME_MOBILE_JS = `
  (function initPsychologistHomeMobile() {
    try {
      var p = (window.location.pathname || '').replace(/\\/$/, '') || '/';
      if (p !== '/panel' && p !== '/' && !p.includes('/dashboard')) return;
      var dashPage = document.querySelector('.dashboard-page');
      if (!dashPage) return;

      // Detect Psychologist role cleanly (never hijack Super Admin / Parent / Student)
      var roleCandidates = Array.from(document.querySelectorAll('#page-topbar .badge, .dropdown-menu .badge, .breadcrumb-item.active, .page-title-right, .user-role, .active-role'));
      var roleText = roleCandidates.map(function(el) { return (el.textContent || '').trim(); }).join(' ');
      if (window.__IDRAK_USER_ROLE) roleText += ' ' + String(window.__IDRAK_USER_ROLE);
      var rNorm = roleText.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
      if (rNorm.includes('super')) return;
      var isPsy = rNorm.includes('psixoloq') || rNorm.includes('psixolog') || rNorm.includes('psycholog');
      if (!isPsy) return;

      var staleTeacher = document.getElementById('idrak-teacher-home');
      if (staleTeacher) staleTeacher.remove();
      dashPage.classList.remove('idrak-teacher-home-active');

      if (document.getElementById('idrak-psy-home-row')) return;

      function esc(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      }

      // Extract greeting name from hero or header
      var userName = '';
      var h3 = dashPage.querySelector('.dash-hero-banner h3');
      if (h3) {
        userName = (h3.textContent || '').replace(/^[^,]+,\\s*/i, '').replace(/!+$/, '').trim();
      }
      if (!userName) {
        var hdrName = document.querySelector('.header-profile-user + span, .user-name');
        if (hdrName) userName = (hdrName.textContent || '').trim();
      }

      // Scrape live pending psychology count from dashboard badge if present
      var pendingPsyCount = '—';
      var badges = Array.from(dashPage.querySelectorAll('.metric-card .badge'));
      for (var bi = 0; bi < badges.length; bi++) {
        var bt = (badges[bi].textContent || '').trim();
        if (/psixoloj/i.test(bt)) {
          var bm = bt.match(/\\d+/);
          if (bm) pendingPsyCount = bm[0];
        }
      }

      // Collect permitted sidebar URLs so shortcuts ONLY show modules this role actually has permission for
      var sidebarLinks = Array.from(document.querySelectorAll('#sidebar-menu a[href], .vertical-menu a[href]'))
        .map(function(a) { return (a.getAttribute('href') || '').trim(); })
        .filter(function(h) { return h && h !== '#' && h.indexOf('javascript:') !== 0; });

      function hasPermUrl(fragment) {
        if (sidebarLinks.length === 0) return false;
        return sidebarLinks.some(function(h) { return h.indexOf(fragment) !== -1; });
      }

      var allShortcuts = [
        { url: '/panel/psicology/transition_exceptions', label: 'Keçid İstisnaları', sub: 'Sinif / bölmə rəyləri', ico: 'fas fa-exchange-alt', bg: '#E0F2FE', color: '#0284C7' },
        { url: '/panel/academic/notes', label: 'Akademik Qeydlər', sub: 'Davranış və müşahidə', ico: 'fas fa-clipboard-list', bg: '#DCFCE7', color: '#15803D' },
        { url: '/panel/academic/scheduling', label: 'Dərs Cədvəli', sub: 'Sinif və saat cədvəli', ico: 'fas fa-calendar-alt', bg: '#EFF6FF', color: '#2563EB' },
        { url: '/panel/academic/foundations/time_slots', label: 'Zəng / Dərs Saatları', sub: 'Gündəlik dərs intervalları', ico: 'fas fa-clock', bg: '#FEF3C7', color: '#D97706' },
        { url: '/panel/meet', label: 'İdrak Meet', sub: 'Onlayn görüşlər', ico: 'fas fa-video', bg: '#FCE7F3', color: '#DB2777' },
        { url: '/panel/psicology/psicology_results', label: 'Psixoloji Nəticələr', sub: 'Qiymətləndirmə arxivi', ico: 'fas fa-notes-medical', bg: '#EDE9FE', color: '#6D28D9' },
        { url: '/panel/psicology/student_first_time_applications', label: 'İlk Müayinələr', sub: 'Qəbul psixoloji yoxlama', ico: 'fas fa-user-check', bg: '#FEF3C7', color: '#D97706' },
        { url: '/panel/psicology/psicology_creterions', label: 'Psixoloji Meyarlar', sub: 'Qiymətləndirmə şkalası', ico: 'fas fa-tasks', bg: '#F1F5F9', color: '#475569' }
      ];

      var visibleShortcuts = allShortcuts.filter(function(sc) { return hasPermUrl(sc.url); });
      if (visibleShortcuts.length === 0) {
        // Safe fallback: only Psixoloq's core permitted modules
        visibleShortcuts = allShortcuts.slice(0, 5);
      }

      var shortcutsHtml = visibleShortcuts.map(function(sc) {
        return '<a class="ipsy-shortcut" href="' + sc.url + '">'
          + '<div class="ipsy-sc-ico" style="background:' + sc.bg + ';color:' + sc.color + ';"><i class="' + sc.ico + '"></i></div>'
          + '<div><div class="ipsy-sc-lbl">' + esc(sc.label) + '</div><div class="ipsy-sc-sub">' + esc(sc.sub) + '</div></div>'
          + '</a>';
      }).join('');

      var row = document.createElement('div');
      row.id = 'idrak-psy-home-row';
      row.className = 'row';
      row.innerHTML = ''
        + '<div class="ipsy-wrap">'
        + '  <div class="ipsy-hero">'
        + '    <div class="ipsy-hero-top">'
        + '      <div>'
        + '        <div class="ipsy-role-pill"><i class="fas fa-brain"></i> Psixoloji Xidmət Mərkəzi</div>'
        + '        <div class="ipsy-hero-title">Salam' + (userName ? ', ' + esc(userName) : '') + '!</div>'
        + '        <div class="ipsy-hero-sub">Psixoloq • Şagird müşahidə və dəstək paneli</div>'
        + '      </div>'
        + '      <button type="button" class="ipsy-refresh" id="ipsy-refresh-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
        + '    </div>'
        + '    <div class="ipsy-kpis">'
        + '      <a class="ipsy-kpi" href="/panel/psicology/transition_exceptions">'
        + '        <div class="ipsy-kpi-v lilac" id="ipsy-kpi-exc">—</div>'
        + '        <div class="ipsy-kpi-k">Keçid İstisnası</div>'
        + '      </a>'
        + '      <a class="ipsy-kpi" href="/panel/academic/notes">'
        + '        <div class="ipsy-kpi-v mint" id="ipsy-kpi-notes">—</div>'
        + '        <div class="ipsy-kpi-k">Akademik Qeyd</div>'
        + '      </a>'
        + '      <a class="ipsy-kpi" href="/panel/academic/scheduling">'
        + '        <div class="ipsy-kpi-v amber"><i class="fas fa-calendar-alt"></i></div>'
        + '        <div class="ipsy-kpi-k">Dərs Cədvəli</div>'
        + '      </a>'
        + '    </div>'
        + '  </div>'
        + '  <div class="ipsy-card">'
        + '    <div class="ipsy-card-head">'
        + '      <div class="ipsy-card-title"><i class="fas fa-compass" style="color:#6D28D9;"></i> Sürətli Keçidlər</div>'
        + '    </div>'
        + '    <div class="ipsy-shortcuts">' + shortcutsHtml + '</div>'
        + '  </div>'
        + '  <div class="ipsy-card">'
        + '    <div class="ipsy-card-head">'
        + '      <div class="ipsy-card-title"><i class="fas fa-stream" style="color:#4F46E5;"></i> Canlı Xülasə</div>'
        + '    </div>'
        + '    <div class="ipsy-tabs">'
        + '      <button type="button" class="ipsy-tab active" data-tab="exc">Keçid İstisnaları</button>'
        + '      <button type="button" class="ipsy-tab" data-tab="notes">Son Qeydlər</button>'
        + '    </div>'
        + '    <div class="ipsy-list" id="ipsy-feed-list">'
        + '      <div class="ipsy-empty"><i class="fas fa-spinner fa-spin me-1"></i> Yüklənir...</div>'
        + '    </div>'
        + '  </div>'
        + '</div>';

      var container = dashPage.querySelector('.container-fluid') || dashPage;
      container.insertBefore(row, container.firstChild);
      dashPage.classList.add('idrak-psy-home-active');

      var state = { tab: 'exc', excItems: [], noteItems: [] };

      function renderFeed() {
        var box = document.getElementById('ipsy-feed-list');
        if (!box) return;
        var list = state.tab === 'exc' ? state.excItems : state.noteItems;
        var targetUrl = state.tab === 'exc' ? '/panel/psicology/transition_exceptions' : '/panel/academic/notes';
        if (!list || list.length === 0) {
          box.innerHTML = '<div class="ipsy-empty">Hazırda qeyd tapılmadı. <a href="' + targetUrl + '" style="color:#4F46E5;font-weight:800;">Bölməyə keç →</a></div>';
          return;
        }
        box.innerHTML = list.slice(0, 6).map(function(it) {
          return '<a class="ipsy-item" href="' + esc(it.url || targetUrl) + '">'
            + '<div style="min-width:0;flex:1;">'
            + '  <div class="ipsy-item-title">' + esc(it.title) + '</div>'
            + '  <div class="ipsy-item-sub">' + esc(it.sub) + '</div>'
            + '</div>'
            + (it.badge ? '<span class="ipsy-badge" style="background:' + (it.bg || '#EDE9FE') + ';color:' + (it.color || '#5B21B6') + ';">' + esc(it.badge) + '</span>' : '')
            + '</a>';
        }).join('');
      }

      function stripHtml(v) {
        var d = document.createElement('div');
        d.innerHTML = String(v || '');
        return (d.textContent || d.innerText || '').trim();
      }

      function loadLiveData() {
        // 1. Transition exceptions datatable
        fetch('/panel/psicology/transition_exceptions?draw=1&start=0&length=6', {
          headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
        }).then(function(r) { return r.ok ? r.json() : null; }).then(function(j) {
          if (!j) return;
          var total = typeof j.recordsTotal === 'number' ? j.recordsTotal : (Array.isArray(j.data) ? j.data.length : 0);
          var el = document.getElementById('ipsy-kpi-exc');
          if (el) el.textContent = String(total);
          if (Array.isArray(j.data)) {
            state.excItems = j.data.map(function(row) {
              var st = stripHtml(row.student_name || row.student || row.full_name || 'Şagird');
              var dt = stripHtml(row.created_at || row.date || '');
              var status = stripHtml(row.status || 'Aktiv');
              return { title: st, sub: dt || 'Keçid istisnası', badge: status, url: '/panel/psicology/transition_exceptions' };
            });
          }
          renderFeed();
        }).catch(function() { renderFeed(); });

        // 2. Academic notes datatable
        fetch('/panel/academic/notes?draw=1&start=0&length=6', {
          headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
        }).then(function(r) { return r.ok ? r.json() : null; }).then(function(j) {
          if (!j) return;
          var totalNotes = typeof j.recordsTotal === 'number' ? j.recordsTotal : (Array.isArray(j.data) ? j.data.length : 0);
          var elNotes = document.getElementById('ipsy-kpi-notes');
          if (elNotes) elNotes.textContent = String(totalNotes);
          if (!Array.isArray(j.data)) return;
          state.noteItems = j.data.map(function(row) {
            var st = stripHtml(row.student_name || row.student || 'Şagird');
            var note = stripHtml(row.note || row.description || row.title || 'Akademik qeyd');
            var dt = stripHtml(row.created_at || row.date || '');
            return { title: st, sub: note.slice(0, 68), badge: dt.slice(0, 10) || 'Qeyd', bg: '#DCFCE7', color: '#15803D', url: '/panel/academic/notes' };
          });
          if (state.tab === 'notes') renderFeed();
        }).catch(function() {});
      }

      row.querySelectorAll('.ipsy-tab').forEach(function(btn) {
        btn.addEventListener('click', function() {
          row.querySelectorAll('.ipsy-tab').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          state.tab = btn.getAttribute('data-tab') || 'exc';
          renderFeed();
        });
      });

      var refBtn = document.getElementById('ipsy-refresh-btn');
      if (refBtn) {
        refBtn.addEventListener('click', function() {
          loadLiveData();
        });
      }

      loadLiveData();
    } catch (e) {}
  })();
`;
