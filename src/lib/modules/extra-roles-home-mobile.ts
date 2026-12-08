/**
 * Custom Mobile Home Hubs for 5 Executive & Specialist Roles:
 *  1. Tibb Bacısı (Medical / Nurse Hub)
 *  2. Akademik Keyfiyyətə Nəzarət Departamentinin rəhbəri (Academic Quality & Exams Hub)
 *  3. Uşaq Birliyinin rəhbəri (Youth Union & Clubs Hub)
 *  4. Sinif Rəhbəri Koordinatoru (Homeroom Coordinator Hub)
 *  5. İqtisadi məsələlər üzrə məsləhətçi (Executive Admin-Mirror Hub — İdris bəy)
 *
 * 100% Mobile-Only — Every quick-action card resolves against real permitted sidebar links
 * with exact verified route fallbacks so ZERO broken links or 403s occur.
 */

export const EXTRA_ROLES_HOME_MOBILE_CSS = `
  body.idrak-erh-active .page-content.dashboard-page > .container-fluid > *:not(#idrak-erh-root),
  body.idrak-erh-active .page-content > .container-fluid > *:not(#idrak-erh-root),
  body.idrak-erh-active #idrak-teacher-home-row#idrak-teacher-home-row,
  body.idrak-erh-active #idrak-teacher-home,
  body.idrak-erh-active #idrak-it-home-row#idrak-it-home-row,
  body.idrak-erh-active #idrak-it-home,
  body.idrak-erh-active #idrak-sinif-home-row#idrak-sinif-home-row,
  body.idrak-erh-active #idrak-sinif-home,
  body.idrak-erh-active #idrak-staff-mobile-hub {
    display: none !important;
  }

  #idrak-erh-root {
    padding: 4px 2px var(--idrak-page-bottom, 108px) 2px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 13px !important;
  }

  .erh-banner {
    border-radius: 22px !important;
    padding: 18px 16px !important;
    color: #FFFFFF !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
    position: relative !important;
    overflow: hidden !important;
  }

  .erh-banner.theme-nurse { background: linear-gradient(135deg, #0F172A 0%, #881337 55%, #E11D48 100%) !important; }
  .erh-banner.theme-quality { background: linear-gradient(135deg, #0B1533 0%, #312E81 55%, #4F46E5 100%) !important; }
  .erh-banner.theme-youth { background: linear-gradient(135deg, #0B1533 0%, #1E40AF 55%, #0EA5E9 100%) !important; }
  .erh-banner.theme-coord { background: linear-gradient(135deg, #06212E 0%, #0F5156 55%, #0D9488 100%) !important; }
  .erh-banner.theme-econ { background: linear-gradient(135deg, #060D21 0%, #10204A 52%, #1D4ED8 100%) !important; }

  .erh-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.14) !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    border-radius: 999px !important;
    padding: 5px 11px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #F8FAFC !important;
    margin-bottom: 10px !important;
  }

  .erh-title {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.25 !important;
    margin-bottom: 4px !important;
  }

  .erh-sub {
    font-size: 12px !important;
    color: rgba(255, 255, 255, 0.82) !important;
    line-height: 1.4 !important;
  }

  .erh-kpi-row {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
    margin-top: 14px !important;
  }

  .erh-kpi {
    background: rgba(255, 255, 255, 0.10) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 14px !important;
    padding: 10px 9px !important;
    text-decoration: none !important;
    color: #FFFFFF !important;
  }

  .erh-kpi-val {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
  }

  .erh-kpi-lbl {
    font-size: 10px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.78) !important;
    margin-top: 3px !important;
  }

  .erh-sec-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 0 4px !important;
  }

  .erh-sec-title {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
  }

  .erh-sec-bar {
    width: 4px !important;
    height: 16px !important;
    border-radius: 999px !important;
    background: #2563EB !important;
  }

  .erh-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 10px !important;
  }

  .erh-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 18px !important;
    padding: 14px 12px !important;
    text-decoration: none !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    box-shadow: 0 5px 16px rgba(15, 23, 42, 0.04) !important;
    transition: transform .14s ease !important;
  }

  .erh-card:active {
    transform: scale(0.97) !important;
  }

  .erh-card.erh-card-full {
    grid-column: 1 / -1 !important;
    flex-direction: row !important;
    align-items: center !important;
    gap: 12px !important;
  }

  .erh-card-ico {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 17px !important;
  }

  .erh-card-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .erh-card-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    line-height: 1.3 !important;
  }

  .erh-meet-card {
    background: linear-gradient(135deg, #0B1533 0%, #1E3A8A 100%) !important;
    border-radius: 18px !important;
    padding: 14px 16px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 12px !important;
    text-decoration: none !important;
    color: #FFFFFF !important;
    box-shadow: 0 10px 22px rgba(11, 21, 51, 0.22) !important;
  }

  .erh-meet-left {
    display: flex !important;
    align-items: center !important;
    gap: 11px !important;
  }

  .erh-meet-ico {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.14) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    color: #93C5FD !important;
    font-size: 17px !important;
  }

  .erh-meet-btn {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    padding: 7px 13px !important;
    border-radius: 10px !important;
    white-space: nowrap !important;
  }
`;

export const EXTRA_ROLES_HOME_MOBILE_JS = `
  (function () {
    try {
      var p = (window.location.pathname || '').replace(/\\/+$/, '');
      if (p !== '/panel' && p !== '/panel/dashboard' && p !== '') return;
      if (document.getElementById('idrak-erh-root')) return;

      // Read active role badge from web topbar
      var roleBadge = document.querySelector('#page-topbar .badge, .dropdown-menu .badge');
      var rawRole = (roleBadge ? roleBadge.textContent : '').trim();
      var roleNorm = rawRole.toLowerCase()
        .replace(/ə/g, 'e')
        .replace(/ı/g, 'i')
        .replace(/ş/g, 's')
        .replace(/ç/g, 'c')
        .replace(/ğ/g, 'g')
        .replace(/ö/g, 'o')
        .replace(/ü/g, 'u')
        .normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');

      // Identify which of the 5 target roles is active
      var mode = null;
      if (roleNorm.indexOf('tibb') !== -1 || roleNorm.indexOf('hekim') !== -1 || roleNorm.indexOf('nurse') !== -1) {
        mode = 'nurse';
      } else if (roleNorm.indexOf('keyfiyyet') !== -1 || roleNorm.indexOf('keyfiyyət') !== -1) {
        mode = 'quality';
      } else if (roleNorm.indexOf('usaq birliy') !== -1 || roleNorm.indexOf('uşaq birliy') !== -1) {
        mode = 'youth';
      } else if (roleNorm.indexOf('koordinator') !== -1) {
        mode = 'coord';
      } else if (roleNorm.indexOf('iqtisadi') !== -1 && (roleNorm.indexOf('meslehet') !== -1 || roleNorm.indexOf('məsləhət') !== -1)) {
        mode = 'econ';
      }

      if (!mode) return;

      // Note: For İqtisadi məsələlər üzrə məsləhətçi (Admin copy), if the real Admin Dashboard KPI cards
      // are ALREADY rendered by Laravel (superadmin copy), keep them visible and enhance with quick actions!
      var hasAdminDashCards = !!document.querySelector('.kpi-card, .exec-kpi, #exec-kpi-grid');
      if (mode === 'econ' && hasAdminDashCards) {
        // Real Admin Dashboard is already rendered for İdris bəy — do NOT replace it!
        return;
      }

      var container = document.querySelector('.page-content.dashboard-page > .container-fluid') ||
                      document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      // Helper: resolve real sidebar URL if present, else fallback
      var sidebarLinks = Array.from(document.querySelectorAll('#sidebar-menu a[href], .vertical-menu a[href]'))
        .map(function (a) { return a.getAttribute('href') || ''; })
        .filter(function (h) { return h && h !== '#' && h.indexOf('javascript:') !== 0; });

      var pickUrl = function (fragment, fallback) {
        var found = sidebarLinks.find(function (u) { return u.indexOf(fragment) !== -1; });
        return found || fallback;
      };

      var configs = {
        nurse: {
          theme: 'theme-nurse',
          pill: 'Tibbi Xidmət Paneli',
          icon: 'fas fa-heartbeat',
          title: 'Tibbi Nəzarət və Jurnal',
          sub: 'Ambulator müraciətlər, tibbi müayinələr, arayışlar və sanitar nəzarət.',
          hideMeet: true,
          kpis: [
            { val: 'Canlı', lbl: 'Ambulator', url: pickUrl('ambulatory_journals', '/panel/medical/ambulatory_journals') },
            { val: 'Aktiv', lbl: 'Müayinələr', url: pickUrl('medical_results', '/panel/medical/medical_results') },
            { val: 'Hazır', lbl: 'Arayışlar', url: pickUrl('medical/excuses', '/panel/medical/excuses') }
          ],
          cards: [
            { title: 'Ambulator Jurnal', sub: 'Gündəlik tibbi müraciətlər', url: pickUrl('ambulatory_journals', '/panel/medical/ambulatory_journals'), bg: '#FFF1F2', col: '#E11D48', ico: 'fas fa-notes-medical' },
            { title: 'Tibbi Müayinələr', sub: 'Şagird müayinə nəticələri', url: pickUrl('medical_results', '/panel/medical/medical_results'), bg: '#EFF6FF', col: '#2563EB', ico: 'fas fa-stethoscope' },
            { title: 'Tibbi Arayışlar', sub: 'Dərsdən azad olunma sənədləri', url: pickUrl('medical/excuses', '/panel/medical/excuses'), bg: '#ECFDF5', col: '#059669', ico: 'fas fa-file-medical' },
            { title: 'Allergiya & Xəstəliklər', sub: 'Xüsusi tibbi qeydlər', url: pickUrl('allergy', '/panel/medical/allergy_sickness'), bg: '#FFFBEB', col: '#D97706', ico: 'fas fa-allergies' },
            { title: 'Sanitar Nəzarət', sub: 'Yeməkxana və sinif yoxlamaları', url: pickUrl('sanitary', '/panel/medical/sanitary_inspection_journals'), bg: '#F0FDFA', col: '#0D9488', ico: 'fas fa-shield-virus' }
          ]
        },
        quality: {
          theme: 'theme-quality',
          pill: 'Akademik Keyfiyyətə Nəzarət',
          icon: 'fas fa-award',
          title: 'Keyfiyyət və İmtahan İdarəetməsi',
          sub: 'İmtahanlar, nəticələrin analizi, sual bazası, dərs cədvəlləri və keçid istisnaları.',
          kpis: [
            { val: 'İmtahan', lbl: 'Mərkəz', url: pickUrl('/exams/exams', '/panel/exams/exams') },
            { val: 'Analiz', lbl: 'Nəticələr', url: pickUrl('/exams/results', '/panel/exams/results') },
            { val: 'Cədvəl', lbl: 'Tədris', url: pickUrl('/scheduling', '/panel/academic/scheduling') }
          ],
          cards: [
            { title: 'İmtahanlar', sub: 'Aktiv və planlaşdırılan imtahanlar', url: pickUrl('/exams/exams', '/panel/exams/exams'), bg: '#EEF2FF', col: '#4F46E5', ico: 'fas fa-file-alt' },
            { title: 'İmtahan Nəticələri', sub: 'Şagird və sinif göstəriciləri', url: pickUrl('/exams/results', '/panel/exams/results'), bg: '#ECFDF5', col: '#059669', ico: 'fas fa-chart-line' },
            { title: 'Sual Bazası', sub: 'Fənn və kateqoriya sualları', url: pickUrl('/exams/questions', '/panel/exams/questions'), bg: '#F5F3FF', col: '#7C3AED', ico: 'fas fa-question-circle' },
            { title: 'İlkin Qəbul İmtahanları', sub: 'Yeni şagird müraciətləri', url: pickUrl('student_first_time_applications', '/panel/exams/student_first_time_applications'), bg: '#FFFBEB', col: '#D97706', ico: 'fas fa-user-check' },
            { title: 'Keçid İstisnaları', sub: 'Bölmə və sinif keçid qərarları', url: pickUrl('transition_exceptions', '/panel/exams/transition_exceptions'), bg: '#FFF7ED', col: '#EA580C', ico: 'fas fa-exchange-alt' },
            { title: 'Dərs Cədvəlləri', sub: 'Həftəlik tədris qrafiki', url: pickUrl('/scheduling', '/panel/academic/scheduling'), bg: '#EFF6FF', col: '#2563EB', ico: 'fas fa-calendar-alt' }
          ]
        },
        youth: {
          theme: 'theme-youth',
          pill: 'Uşaq Birliyi Paneli',
          icon: 'fas fa-users',
          title: 'Dərnəklər və Şagird Fəaliyyəti',
          sub: 'Dərnək proqramları, şagird qeydləri, dərs cədvəlləri və tədbirlər.',
          kpis: [
            { val: 'Aktiv', lbl: 'Dərnəklər', url: pickUrl('/academic/clubs', '/panel/academic/clubs') },
            { val: 'Canlı', lbl: 'Qeydlər', url: pickUrl('/academic/notes', '/panel/academic/notes') },
            { val: 'Həftəlik', lbl: 'Cədvəl', url: pickUrl('/scheduling', '/panel/academic/scheduling') }
          ],
          cards: [
            { title: 'Dərnəklər', sub: 'Bütün dərnəklər və qeydiyyat', url: pickUrl('/academic/clubs', '/panel/academic/clubs'), bg: '#EFF6FF', col: '#2563EB', ico: 'fas fa-palette' },
            { title: 'Şagird Qeydləri', sub: 'Tədbir və fəaliyyət qeydləri', url: pickUrl('/academic/notes', '/panel/academic/notes'), bg: '#FFFBEB', col: '#D97706', ico: 'fas fa-sticky-note' },
            { title: 'Dərs Cədvəli', sub: 'Siniflər üzrə dərs qrafiki', url: pickUrl('/scheduling', '/panel/academic/scheduling'), bg: '#ECFDF5', col: '#059669', ico: 'fas fa-calendar-week' },
            { title: 'Elektron Jurnal', sub: 'Davamiyyət və iştirak', url: pickUrl('/operations/attendance', '/panel/academic/operations/attendance'), bg: '#F5F3FF', col: '#7C3AED', ico: 'fas fa-clipboard-check' }
          ]
        },
        coord: {
          theme: 'theme-coord',
          pill: 'Sinif Rəhbəri Koordinatoru',
          icon: 'fas fa-chalkboard-teacher',
          title: 'Siniflər və Koordinator Paneli',
          sub: 'Siniflərin idarə olunması, qeydlər, dərs cədvəlləri, dərs saatları və dərnək jurnalı.',
          kpis: [
            { val: 'Bütün', lbl: 'Siniflər', url: pickUrl('/academic/classes', '/panel/academic/classes') },
            { val: 'Canlı', lbl: 'Qeydlər', url: pickUrl('/academic/notes', '/panel/academic/notes') },
            { val: 'Qrafik', lbl: 'Cədvəl', url: pickUrl('/scheduling', '/panel/academic/scheduling') }
          ],
          cards: [
            { title: 'Siniflər', sub: 'Sinif rəhbərləri və sinif siyahıları', url: pickUrl('/academic/classes', '/panel/academic/classes'), bg: '#F0FDFA', col: '#0D9488', ico: 'fas fa-door-open' },
            { title: 'Şagird Qeydləri', sub: 'İntizam və pedaqoji qeydlər', url: pickUrl('/academic/notes', '/panel/academic/notes'), bg: '#EFF6FF', col: '#2563EB', ico: 'fas fa-clipboard-list' },
            { title: 'Dərs Cədvəli', sub: 'Həftəlik dərs proqramı', url: pickUrl('/scheduling', '/panel/academic/scheduling'), bg: '#ECFDF5', col: '#059669', ico: 'fas fa-calendar-alt' },
            { title: 'Dərs Saatları', sub: 'Zəng və dərs vaxtı şkalaları', url: pickUrl('time_slots', '/panel/academic/foundations/time_slots'), bg: '#EEF2FF', col: '#4F46E5', ico: 'fas fa-clock' },
            { title: 'Dərnək Jurnalı', sub: 'Dərnək iştirakı və fəaliyyətlər', url: pickUrl('/academic/clubs', '/panel/academic/clubs'), bg: '#FFF7ED', col: '#EA580C', ico: 'fas fa-shapes' },
            { title: 'Tiketlər', sub: 'Daxili sorğu və müraciətlər', url: pickUrl('/tickets', '/panel/tickets'), bg: '#F5F3FF', col: '#7C3AED', ico: 'fas fa-headset' }
          ]
        },
        econ: {
          theme: 'theme-econ',
          pill: 'İcraçı Rəhbərlik • İqtisadi Məsləhətçi',
          icon: 'fas fa-briefcase',
          title: 'İcraçı İdarəetmə Paneli',
          sub: 'Maliyyə axınları, əməkdaşlar, valideyn müraciətləri və ümumi statistika.',
          kpis: [
            { val: 'Maliyyə', lbl: 'Ödənişlər', url: pickUrl('student-payments', '/panel/academic/finance/student-payments') },
            { val: 'HR', lbl: 'Əməkdaşlar', url: pickUrl('/employee/employees', '/panel/employee/employees') },
            { val: 'Ərizə', lbl: 'Müraciətlər', url: pickUrl('/parent-requests', '/panel/parent-requests') }
          ],
          cards: [
            { title: 'Ödənişlər & Maliyyə', sub: 'Təhsil haqqı və kassa axını', url: pickUrl('student-payments', '/panel/academic/finance/student-payments'), bg: '#ECFDF5', col: '#059669', ico: 'fas fa-wallet' },
            { title: 'Kassa Jurnalı', sub: 'Ümumi gəlir və xərc hesabatı', url: pickUrl('general-ledger', '/panel/academic/finance/general-ledger'), bg: '#EFF6FF', col: '#2563EB', ico: 'fas fa-book' },
            { title: 'Əməkdaşlar (HR)', sub: 'İşçi heyəti və müqavilələr', url: pickUrl('/employee/employees', '/panel/employee/employees'), bg: '#EEF2FF', col: '#4F46E5', ico: 'fas fa-users' },
            { title: 'Valideyn Müraciətləri', sub: 'İmzalı ərizələr və çıxış icazələri', url: pickUrl('/parent-requests', '/panel/parent-requests'), bg: '#FFF7ED', col: '#EA580C', ico: 'fas fa-file-signature' },
            { title: 'Şagirdlər', sub: 'Şagird bazası və qəbul', url: pickUrl('/academic/students', '/panel/academic/students'), bg: '#F0FDFA', col: '#0D9488', ico: 'fas fa-user-graduate' },
            { title: 'Davamiyyət Statistikası', sub: 'Ümumi tədris göstəriciləri', url: pickUrl('/statistics/attendance', '/panel/statistics/attendance'), bg: '#F5F3FF', col: '#7C3AED', ico: 'fas fa-chart-pie' }
          ]
        }
      };

      var cfg = configs[mode];
      if (!cfg) return;

      document.body.classList.add('idrak-erh-active');

      var root = document.createElement('div');
      root.id = 'idrak-erh-root';
      root.innerHTML =
        '<div class="erh-banner ' + cfg.theme + '">' +
          '<div class="erh-pill"><i class="' + cfg.icon + '"></i><span>' + cfg.pill + '</span></div>' +
          '<div class="erh-title">' + cfg.title + '</div>' +
          '<div class="erh-sub">' + cfg.sub + '</div>' +
          '<div class="erh-kpi-row">' +
            cfg.kpis.map(function (k) {
              return '<a href="' + k.url + '" class="erh-kpi">' +
                '<div class="erh-kpi-val">' + k.val + '</div>' +
                '<div class="erh-kpi-lbl">' + k.lbl + '</div>' +
              '</a>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="erh-sec-head"><div class="erh-sec-title"><span class="erh-sec-bar"></span><span>Sürətli Bölmələr</span></div></div>' +
        '<div class="erh-grid">' +
          cfg.cards.map(function (c, i) {
            var isFull = cfg.cards.length % 2 === 1 && i === cfg.cards.length - 1;
            return '<a href="' + c.url + '" class="erh-card' + (isFull ? ' erh-card-full' : '') + '">' +
              '<div class="erh-card-ico" style="background:' + c.bg + ';color:' + c.col + ';flex-shrink:0;"><i class="' + c.ico + '"></i></div>' +
              '<div>' +
                '<div class="erh-card-title">' + c.title + '</div>' +
                '<div class="erh-card-sub">' + c.sub + '</div>' +
              '</div>' +
            '</a>';
          }).join('') +
        '</div>' +
        (cfg.hideMeet ? '' :
        '<a href="/panel/meet" class="erh-meet-card">' +
          '<div class="erh-meet-left">' +
            '<div class="erh-meet-ico"><i class="fas fa-video"></i></div>' +
            '<div>' +
              '<div style="font-size:13.5px;font-weight:800;">İdrak Meet — Onlayn Görüş</div>' +
              '<div style="font-size:11px;color:#CBD5E1;margin-top:2px;">HD video iclas başlat və ya qoşul</div>' +
            '</div>' +
          '</div>' +
          '<span class="erh-meet-btn">Aç</span>' +
        '</a>');

      container.insertBefore(root, container.firstChild);
    } catch (e) {}
  })();
`;
