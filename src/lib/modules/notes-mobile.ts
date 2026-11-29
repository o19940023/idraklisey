/**
 * Akademik Qeydlər — 2026–2027 Flagship Mobile Module (/panel/academic/notes)
 * 100% Mobile-Only — Supports ALL Roles (Student, Parent, Teacher, Admin)
 *
 * Features:
 *  - Seamless Deep Midnight Navy curved header (#081028 -> #10204A, radius 26px)
 *  - Preserves Teacher/Admin "+ Yeni qeyd" (#btn-add-note -> #addNoteModal) & collapsible advanced Filter
 *  - Integrated dark-glass live search bar synced with real backend AJAX filter
 *  - Smooth horizontal quick-filter pills (Hamısı, Şagird qeydləri, Qiymət, Davamiyyət, Tapşırıq)
 *  - Crisp 2026 elevated note cards with colored left accents & native bottom-sheet modal styling
 */

export const NOTES_MOBILE_CSS = `
  /* =========================================================
     AKADEMİK QEYDLƏR — 2026–2027 FLAGSHIP MOBILE DESIGN
     ========================================================= */
  body.idrak-notes-mobile {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  body.idrak-notes-mobile #notesContent {
    padding: 0 12px 104px 12px !important;
    margin-top: 0 !important;
    background: #F4F7FC !important;
  }

  body.idrak-notes-mobile #notesContent > .container-fluid {
    padding: 0 !important;
  }

  /* 1. SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER */
  body.idrak-notes-mobile #notesContent .page-header {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    margin: 0 -12px 12px -12px !important;
    padding: 4px 14px 18px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
    color: #FFFFFF !important;
  }

  body.idrak-notes-mobile #notesContent .page-header .page-header-title {
    gap: 10px !important;
  }

  /* Hide redundant duplicate icon/title text (native header already displays Akademik Qeydlər) */
  body.idrak-notes-mobile #notesContent .page-header h4,
  body.idrak-notes-mobile #notesContent .page-header h3,
  body.idrak-notes-mobile #notesContent .page-header .page-header-title > div:first-child {
    display: none !important;
  }

  body.idrak-notes-mobile #notesContent .page-header .text-muted,
  body.idrak-notes-mobile #notesContent .page-header p {
    color: rgba(148, 163, 184, 0.92) !important;
    font-size: 11.5px !important;
    margin: 0 !important;
  }

  body.idrak-notes-mobile #notesContent .page-header .badge {
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 4px 10px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
  }

  /* Teacher / Admin "+ Yeni qeyd" CTA Button — Sleek Glowing Pill */
  body.idrak-notes-mobile #btn-add-note {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border: 1px solid rgba(147, 197, 253, 0.5) !important;
    color: #FFFFFF !important;
    border-radius: 12px !important;
    padding: 7px 13px !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.42) !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
  }

  body.idrak-notes-mobile #btn-add-note:active {
    transform: scale(0.96) !important;
  }

  /* Custom Compact Toolbar Row inside Dark Header */
  .idrak-notes-header-tools {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin-top: 10px !important;
  }

  .idrak-notes-search-wrap {
    flex: 1 !important;
    position: relative !important;
    display: flex !important;
    align-items: center !important;
  }

  .idrak-notes-search-wrap i {
    position: absolute !important;
    left: 12px !important;
    color: rgba(148, 163, 184, 0.85) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .idrak-notes-search-input {
    width: 100% !important;
    height: 38px !important;
    padding: 0 12px 0 34px !important;
    border-radius: 13px !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    background: rgba(255, 255, 255, 0.08) !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 500 !important;
    outline: none !important;
  }

  .idrak-notes-search-input::placeholder {
    color: rgba(148, 163, 184, 0.82) !important;
  }

  .idrak-notes-filter-toggle {
    height: 38px !important;
    padding: 0 12px !important;
    border-radius: 13px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.08) !important;
    color: #E2E8F0 !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  .idrak-notes-filter-toggle.active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
    color: #FFFFFF !important;
  }

  /* 2. HORIZONTAL SCROLLABLE QUICK FILTER PILLS */
  body.idrak-notes-mobile #notesContent .d-flex:has(.quick-filter-pill) {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    gap: 7px !important;
    padding: 2px 0 10px 0 !important;
    margin-bottom: 4px !important;
    scrollbar-width: none !important;
  }

  body.idrak-notes-mobile #notesContent .d-flex:has(.quick-filter-pill)::-webkit-scrollbar {
    display: none !important;
  }

  body.idrak-notes-mobile #notesContent .d-flex:has(.quick-filter-pill) > span.text-muted {
    display: none !important;
  }

  body.idrak-notes-mobile .quick-filter-pill {
    flex: 0 0 auto !important;
    border-radius: 999px !important;
    padding: 7px 14px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    color: #475569 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
    white-space: nowrap !important;
    transition: all 0.16s ease !important;
  }

  body.idrak-notes-mobile .quick-filter-pill.active {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.34) !important;
  }

  /* 3. COLLAPSIBLE ADVANCED FILTER CARD (Hidden by default, opens via Filtr button for Teachers/Admins) */
  body.idrak-notes-mobile .filter-card {
    display: none !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
  }

  body.idrak-notes-mobile.notes-filters-open .filter-card {
    display: block !important;
  }

  /* 4. 2026–2027 ELEVATED NOTE CARDS */
  body.idrak-notes-mobile .notes-timeline {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  body.idrak-notes-mobile .note-card-modern {
    border-radius: 18px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    border-left-width: 4.5px !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.045) !important;
    margin-bottom: 0 !important;
    overflow: hidden !important;
    transition: transform 0.14s ease !important;
  }

  body.idrak-notes-mobile .note-card-modern:active {
    transform: scale(0.985) !important;
  }

  body.idrak-notes-mobile .note-card-modern .card-body {
    padding: 13px 14px !important;
  }

  body.idrak-notes-mobile .note-card-modern .badge {
    border-radius: 999px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 4px 9px !important;
  }

  body.idrak-notes-mobile .note-card-modern .note-title {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 8px !important;
    margin-bottom: 6px !important;
  }

  body.idrak-notes-mobile .note-card-modern .note-bubble {
    background: #F8FAFC !important;
    border: 1px solid #EEF2F6 !important;
    border-radius: 13px !important;
    padding: 10px 12px !important;
    margin: 6px 0 10px 0 !important;
    font-size: 13px !important;
    line-height: 1.45 !important;
    color: #1E293B !important;
  }

  body.idrak-notes-mobile .note-card-modern .student-avatar-circle {
    width: 34px !important;
    height: 34px !important;
    border-radius: 11px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
  }

  /* 5. NATIVE BOTTOM-SHEET STYLE FOR "+ YENİ QEYD" MODAL (Teachers & Admins) */
  body.idrak-notes-mobile #addNoteModal .modal-dialog {
    margin: 12px !important;
    align-items: flex-end !important;
  }

  body.idrak-notes-mobile #addNoteModal .modal-content {
    border-radius: 24px !important;
    border: none !important;
    box-shadow: 0 20px 50px rgba(8, 16, 40, 0.35) !important;
    overflow: hidden !important;
  }

  body.idrak-notes-mobile #addNoteModal .modal-header {
    background: linear-gradient(135deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 16px 18px !important;
  }

  body.idrak-notes-mobile #addNoteModal .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15.5px !important;
    font-weight: 800 !important;
  }

  body.idrak-notes-mobile #addNoteModal .modal-header .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
  }

  body.idrak-notes-mobile #addNoteModal .form-select,
  body.idrak-notes-mobile #addNoteModal .form-control,
  body.idrak-notes-mobile #addNoteModal textarea {
    border-radius: 12px !important;
    border-color: #E2E8F0 !important;
    font-size: 13.5px !important;
  }

  body.idrak-notes-mobile #addNoteModal .modal-footer .btn-primary {
    border-radius: 12px !important;
    padding: 9px 20px !important;
    font-weight: 700 !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
  }
`;

export const NOTES_MOBILE_JS = `
  (function() {
    try {
      var path = window.location.pathname || '';
      if (path.indexOf('/academic/notes') === -1) return;

      document.body.classList.add('idrak-notes-mobile');

      var header = document.querySelector('#notesContent .page-header');
      var filterForm = document.getElementById('notes-filter-form');
      if (header && !document.getElementById('idrak-notes-header-tools')) {
        var realSearchInput = filterForm ? filterForm.querySelector('input[name="search"], input[type="search"], input[type="text"]') : null;
        var hasExtraFilters = filterForm && filterForm.querySelectorAll('select').length > 0;

        var tools = document.createElement('div');
        tools.id = 'idrak-notes-header-tools';
        tools.className = 'idrak-notes-header-tools';
        tools.innerHTML =
          '<div class="idrak-notes-search-wrap">'
          + '<i class="fas fa-search"></i>'
          + '<input type="search" id="idrak-notes-live-search" class="idrak-notes-search-input" placeholder="Fənn, müəllim və ya qeyd axtar..." value="' + (realSearchInput ? (realSearchInput.value || '').replace(/"/g, '&quot;') : '') + '" />'
          + '</div>'
          + (hasExtraFilters ? '<button type="button" id="idrak-notes-filter-btn" class="idrak-notes-filter-toggle"><i class="fas fa-sliders-h"></i> Filtr</button>' : '');

        header.appendChild(tools);

        // Sync live search bar with real backend filter form
        var liveSearch = document.getElementById('idrak-notes-live-search');
        var searchDebounce = null;
        if (liveSearch && realSearchInput && filterForm) {
          liveSearch.addEventListener('input', function() {
            realSearchInput.value = liveSearch.value;
            clearTimeout(searchDebounce);
            searchDebounce = setTimeout(function() {
              if (window.jQuery) {
                window.jQuery(filterForm).trigger('submit');
              } else {
                filterForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
              }
            }, 420);
          });
        }

        // Toggle advanced filters for Teachers / Admins / Parents
        var filterBtn = document.getElementById('idrak-notes-filter-btn');
        if (filterBtn) {
          filterBtn.addEventListener('click', function() {
            var open = document.body.classList.toggle('notes-filters-open');
            filterBtn.classList.toggle('active', open);
          });
        }
      }
    } catch (e) {}
  })();
`;
