/* ReserveHub — U04 · Concierge Table Allocation & Experience Selection */
(function (RH) {
  'use strict';

  RH.registerScreen('U04', {
    title: 'Dining Concierge',
    render: function (root) {
      var store = RH.store;
      var draft = store.get('draft') || {};
      var venue = RH.utils.findVenue(draft.venueId || store.get('selectedVenueId')) || store.get('venues')[0];

      if (!venue) {
        root.innerHTML =
          '<div class="empty-state"><h3>Please select a venue first.</h3>' +
          '<button class="btn btn-primary btn-sm" data-nav="U02">Explore Venues</button></div>';
        return;
      }

      /* Date options */
      var todayStr = '2026-08-25';
      var tomorrowStr = '2026-08-26';
      var fridayStr = '2026-08-28';
      var saturdayStr = '2026-08-29';

      var sel = {
        date: draft.date || todayStr,
        time: draft.time || (venue.slots && venue.slots[0] ? venue.slots[0] : '07:00 PM'),
        guests: Number(draft.guests) || 2,
        packageId: venue.packages && venue.packages.some(function (p) { return p.id === draft.packageId; })
          ? draft.packageId
          : (venue.packages && venue.packages[0] ? venue.packages[0].id : 'pkg-standard')
      };

      /* Experiential Service Period Groups */
      var allSlots = venue.slots || ['12:00 PM', '01:30 PM', '06:00 PM', '07:30 PM', '08:30 PM', '09:30 PM'];

      var serviceGroups = [
        {
          name: 'Lunch Service',
          icon: 'sun',
          timeRange: '11:30 AM – 02:30 PM',
          ambiance: 'Sunlit Waterfront & Terrace Seating',
          slots: allSlots.filter(function (s) {
            return s.indexOf('AM') !== -1 || s.indexOf('12:') !== -1 || s.indexOf('01:') !== -1 || s.indexOf('02:') !== -1;
          })
        },
        {
          name: 'Golden Hour & Sunset Dining',
          icon: 'moon',
          timeRange: '05:30 PM – 08:30 PM',
          ambiance: 'Prime Sunset Lakefront Tables · High Demand',
          slots: allSlots.filter(function (s) {
            return s.indexOf('05:') !== -1 || s.indexOf('06:') !== -1 || s.indexOf('07:') !== -1 || s.indexOf('08:') !== -1;
          })
        },
        {
          name: 'Late Evening & Wine Lounge',
          icon: 'sparkles',
          timeRange: '09:00 PM – 11:00 PM',
          ambiance: 'Candlelight, Live Jazz & Curated Cellar',
          slots: allSlots.filter(function (s) {
            return s.indexOf('09:') !== -1 || s.indexOf('10:') !== -1 || s.indexOf('11:') !== -1;
          })
        }
      ].filter(function (g) { return g.slots.length > 0; });

      if (serviceGroups.length === 0) {
        serviceGroups = [{ name: 'Chef Table Service', icon: 'clock', timeRange: 'Open Dining Hours', ambiance: 'Guaranteed Seating Allocation', slots: allSlots }];
      }

      /* Party Size options with experiential context */
      var partyOptions = [
        { count: 1, label: '1 Guest', type: 'Solo Counter' },
        { count: 2, label: '2 Guests', type: 'Intimate Couples Table' },
        { count: 3, label: '3 Guests', type: 'Small Gathering' },
        { count: 4, label: '4 Guests', type: 'Dining Salon' },
        { count: 6, label: '6 Guests', type: 'VIP Gazebo' },
        { count: 8, label: '8 Guests', type: 'Private Pavilion' },
        { count: 10, label: '10+ Guests', type: 'Chef Banquet Room' }
      ];

      function currentPkg() {
        return (venue.packages || []).filter(function (p) { return p.id === sel.packageId; })[0] ||
          (venue.packages && venue.packages[0]) ||
          { id: 'pkg-standard', name: 'Standard Dining Reservation', price: venue.basePrice || 38, perText: '/ guest', includes: ['Reserved Table Seating', 'Welcome Drink'] };
      }

      function calcTotals() {
        var pkg = currentPkg();
        var baseTotal = pkg.price * sel.guests;
        var promoDiscount = Math.round(baseTotal * 0.15);
        var grandTotal = Math.max(0, baseTotal - promoDiscount);
        return {
          pkg: pkg,
          baseTotal: baseTotal,
          discount: promoDiscount,
          total: grandTotal
        };
      }

      function paintSummary() {
        var totals = calcTotals();
        var sumDate = document.getElementById('sum-date');
        var sumTime = document.getElementById('sum-time');
        var sumGuests = document.getElementById('sum-guests');
        var sumLine = document.getElementById('sum-line');
        var sumSubtotal = document.getElementById('sum-subtotal');
        var sumDiscount = document.getElementById('sum-discount');
        var sumGrand = document.getElementById('sum-grand');
        var barMeta = document.getElementById('bar-meta');
        var barTotal = document.getElementById('bar-total');

        if (sumDate) sumDate.textContent = sel.date;
        if (sumTime) sumTime.textContent = sel.time || 'Select a time slot';
        if (sumGuests) sumGuests.textContent = sel.guests + (sel.guests === 1 ? ' Guest' : ' Guests');
        if (sumLine) {
          sumLine.innerHTML =
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<span class="tiny" style="color:var(--ink);font-weight:600;">' + totals.pkg.name + ' (' + sel.guests + ' × $' + totals.pkg.price + ')</span>' +
              '<strong class="tiny" style="color:var(--ink);font-weight:800;">$' + totals.baseTotal + '</strong>' +
            '</div>';
        }
        if (sumSubtotal) sumSubtotal.textContent = '$' + totals.baseTotal;
        if (sumDiscount) sumDiscount.textContent = '-$' + totals.discount;
        if (sumGrand) sumGrand.textContent = '$' + totals.total;

        var mobPrice = document.getElementById('mob-total-price');
        var mobSub = document.getElementById('mob-total-sub');
        if (mobPrice) mobPrice.textContent = '$' + totals.total;
        if (mobSub) mobSub.textContent = sel.guests + (sel.guests === 1 ? ' Guest' : ' Guests') + (sel.time ? ' · ' + sel.time : '');

        document.querySelectorAll('.u04-continue').forEach(function (b) {
          b.disabled = !sel.time;
        });
      }

      var heroThumb = (venue.gallery && venue.gallery[0]) || venue.image;

      root.innerHTML =
      '<div class="page anim-up u04-page-container" style="padding-bottom:32px;">' +

        /* 1. Compact Venue Strip */
        '<div class="u04-concierge-header">' +
          '<div style="display:flex;align-items:center;gap:12px;">' +
            '<button class="back-btn" id="btn-back-u03" data-nav-back="U03" aria-label="Back to Shop Profile" title="Back to Shop Profile" style="width:34px;height:34px;">' +
              RH.icon('arrow-left') +
            '</button>' +
            '<div class="u04-venue-thumb">' +
              '<img src="' + heroThumb + '" alt="' + venue.name + '">' +
            '</div>' +
            '<div>' +
              '<h1 style="font-size:16px;font-weight:800;color:var(--ink);margin:0 0 2px;">' +
                venue.name +
              '</h1>' +
              '<p class="tiny t-muted" style="margin:0;display:flex;align-items:center;gap:4px;">' +
                RH.icon('map-pin', 'icon-xs') + venue.location + ' · <span style="color:var(--success);font-weight:700;">● Live Availability</span>' +
              '</p>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span class="rating-pill">' + RH.icon('star', '', { filled: true }) + ' ' + venue.rating + '</span>' +
            '<span class="badge" style="background:#F0FDF4;color:#15803D;border:1px solid #DCFCE7;font-weight:700;font-size:11px;">✓ Table Guarantee</span>' +
          '</div>' +
        '</div>' +

        '<div class="flow-layout">' +

          /* Left Column — Concierge Reservation Options */
          '<div class="stack" style="gap:14px;">' +

            /* Section 1: Date & Guests */
            '<section class="step-panel stack" style="gap:14px;">' +
              '<h2 style="font-size:var(--fs-md);font-weight:800;color:var(--ink);display:flex;align-items:center;gap:8px;margin:0;">' +
                'Date &amp; Guests' +
              '</h2>' +

              /* Quick Date Selection */
              '<div>' +
                '<label class="tiny bold uppercase" style="color:var(--text-muted);display:flex;align-items:center;gap:6px;margin-bottom:8px;">' +
                  RH.icon('calendar', 'icon-xs') + ' Curated Service Dates' +
                '</label>' +
                '<div class="u04-quick-dates" id="u04-date-chips">' +
                  '<button type="button" class="u04-date-chip' + (sel.date === todayStr ? ' is-active' : '') + '" data-set-date="' + todayStr + '">' +
                    RH.icon('sun', 'icon-xs') + ' Tonight (Aug 25) · Sunset 6:15 PM' +
                  '</button>' +
                  '<button type="button" class="u04-date-chip' + (sel.date === tomorrowStr ? ' is-active' : '') + '" data-set-date="' + tomorrowStr + '">' +
                    'Tomorrow (Aug 26)' +
                  '</button>' +
                  '<button type="button" class="u04-date-chip' + (sel.date === fridayStr ? ' is-active' : '') + '" data-set-date="' + fridayStr + '">' +
                    'This Friday (Aug 28)' +
                  '</button>' +
                  '<button type="button" class="u04-date-chip' + (sel.date === saturdayStr ? ' is-active' : '') + '" data-set-date="' + saturdayStr + '">' +
                    'This Saturday (Aug 29)' +
                  '</button>' +
                '</div>' +
              '</div>' +

              /* Side-by-Side: Custom Calendar Date + Party Size & Seating Preference */
              '<div class="u04-date-guest-row">' +
                '<div>' +
                  '<label for="pk-date" class="tiny bold uppercase" style="color:var(--text-muted);display:flex;align-items:center;gap:6px;margin-bottom:8px;">' +
                    RH.icon('calendar', 'icon-xs') + ' Custom Calendar Date' +
                  '</label>' +
                  '<input type="date" id="pk-date" class="input" value="' + sel.date + '" min="' + todayStr + '" style="background:var(--bg-page);border-radius:var(--r-md);height:40px;box-sizing:border-box;border:1.5px solid var(--border-card);">' +
                '</div>' +
                '<div>' +
                  '<label for="pk-guests" class="tiny bold uppercase" style="color:var(--text-muted);display:flex;align-items:center;gap:6px;margin-bottom:8px;">' +
                    RH.icon('users', 'icon-xs') + ' Party Size &amp; Seating Preference' +
                  '</label>' +
                  '<select id="pk-guests" class="u04-guest-select">' +
                    [
                      { count: 1, label: '1 Guest (Table)' },
                      { count: 2, label: '2 Guests (Table)' },
                      { count: 3, label: '3 Guests (Table)' },
                      { count: 4, label: '4 Guests (Table)' },
                      { count: 6, label: '6 Guests (Table)' },
                      { count: 8, label: '8+ Guests (Table)' },
                      { count: 10, label: '10+ Guests (Table)' }
                    ].map(function (opt) {
                      var isSelected = opt.count === sel.guests || (opt.count === 10 && sel.guests >= 10);
                      return '<option value="' + opt.count + '"' + (isSelected ? ' selected' : '') + '>' + opt.label + '</option>';
                    }).join('') +
                  '</select>' +
                '</div>' +
              '</div>' +

            '</section>' +

            /* Section 2: Available Service Periods & Minimalist Slot Chips */
            '<section class="step-panel stack" style="gap:12px;">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
                '<h2 style="font-size:var(--fs-md);font-weight:800;color:var(--ink);display:flex;align-items:center;gap:8px;margin:0;">' +
                  'Available Time Slots' +
                '</h2>' +
                '<span class="badge" style="background:#FFF1F2;color:#9F1239;border:1px solid #FECDD3;font-weight:700;font-size:11px;">' +
                  allSlots.length + ' Slots Open' +
                '</span>' +
              '</div>' +

              '<div class="u04-services-box" id="u04-services-container">' +
                serviceGroups.map(function (group) {
                  return (
                    '<div class="u04-service-row">' +
                      '<div class="u04-service-meta">' +
                        '<div class="u04-service-title">' +
                          RH.icon(group.icon, 'icon-xs') + ' ' + group.name +
                        '</div>' +
                        '<span class="u04-service-time">' + group.timeRange + '</span>' +
                      '</div>' +
                      '<div class="u04-slots-row">' +
                        group.slots.map(function (slotTime, sIdx) {
                          var isSelected = slotTime === sel.time;
                          return (
                            '<button type="button" class="u04-slot-chip-min' + (isSelected ? ' is-selected' : '') + '" data-slot="' + slotTime + '">' +
                              '<span class="u04-slot-dot"></span>' +
                              '<span>' + slotTime + '</span>' +
                            '</button>'
                          );
                        }).join('') +
                      '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</section>' +

            /* Section 3: Minimalist Collapsible Drawer Tasting Accordion */
            '<section class="step-panel stack" style="gap:12px;">' +
              '<h2 style="font-size:var(--fs-md);font-weight:800;color:var(--ink);display:flex;align-items:center;gap:8px;margin:0;">' +
                'Dining Packages' +
              '</h2>' +

              '<div class="stack" style="gap:10px;" id="u04-pkg-list">' +
                (venue.packages || []).map(function (p, idx) {
                  var active = p.id === sel.packageId;
                  var isFeatured = idx === 1 || p.price > 60;
                  return (
                    '<div class="u04-pkg-accordion' + (active ? ' is-active is-open' : '') + '" data-pkg="' + p.id + '">' +
                      '<div class="u04-pkg-acc-header">' +
                        '<div class="u04-pkg-acc-left">' +
                          '<div class="u04-pkg-radio-circle">' +
                            '<span class="u04-pkg-radio-dot"></span>' +
                          '</div>' +
                          '<div>' +
                            '<div class="u04-pkg-acc-title">' +
                              p.name +
                              (isFeatured ? '<span class="badge" style="background:var(--gold);color:var(--ink-deep);font-weight:800;font-size:10px;padding:2px 6px;">★ Chef Signature</span>' : '') +
                            '</div>' +
                          '</div>' +
                        '</div>' +
                        '<div class="u04-pkg-acc-right">' +
                          '<div>' +
                            '<span class="u04-pkg-acc-price">$' + p.price + '</span>' +
                            '<span class="u04-pkg-acc-per">' + (p.perText || '/ guest') + '</span>' +
                          '</div>' +
                          '<button type="button" class="u04-pkg-toggle-btn" aria-label="Toggle course inclusions">' +
                            RH.icon('chevron-down', 'icon-sm') +
                          '</button>' +
                        '</div>' +
                      '</div>' +
                      '<div class="u04-pkg-acc-drawer">' +
                        '<div class="u04-pkg-inc-row">' +
                          (p.includes || []).map(function (inc) {
                            return '<span class="u04-pkg-inc-pill">' + RH.icon('check', 'icon-xs') + inc + '</span>';
                          }).join('') +
                        '</div>' +
                      '</div>' +
                    '</div>'
                  );
                }).join('') + '</div>' +
            '</section>' +

          '</div>' +

          /* Right Column — Concierge Trust Guarantee & Reservation Summary */
          '<aside class="sticky-side">' +
            '<div class="u04-concierge-sidebar">' +

              '<div>' +
                '<div class="u04-maitre-seal">' +
                  '<span style="color:var(--burgundy);">' + RH.icon('shield-check', 'icon-lg') + '</span>' +
                  '<div>' +
                    '<strong style="font-size:var(--fs-small);color:var(--burgundy);display:block;">Maître d\' Prime Table Allocation</strong>' +
                    '<span class="micro t-muted">Guaranteed waterfront seating &amp; VIP host reception</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<div class="summary-box stack" style="gap:8px;background:var(--bg-page);border-radius:var(--r-md);padding:14px;border:1px solid var(--border-card);">' +
                '<div class="sum-row"><span style="display:inline-flex;align-items:center;gap:6px;color:var(--text-muted);font-size:var(--fs-tiny);">' + RH.icon('calendar', 'icon-xs') + 'Date</span><strong id="sum-date" style="color:var(--ink);font-size:var(--fs-tiny);">' + sel.date + '</strong></div>' +
                '<div class="sum-row"><span style="display:inline-flex;align-items:center;gap:6px;color:var(--text-muted);font-size:var(--fs-tiny);">' + RH.icon('clock', 'icon-xs') + 'Time Slot</span><strong id="sum-time" style="color:var(--burgundy);font-size:var(--fs-tiny);">' + sel.time + '</strong></div>' +
                '<div class="sum-row"><span style="display:inline-flex;align-items:center;gap:6px;color:var(--text-muted);font-size:var(--fs-tiny);">' + RH.icon('users', 'icon-xs') + 'Party Size</span><strong id="sum-guests" style="color:var(--ink);font-size:var(--fs-tiny);">' + sel.guests + ' Guests</strong></div>' +
              '</div>' +

              '<div class="stack" style="gap:10px;">' +
                '<div id="sum-line"></div>' +
                '<div class="sum-row" style="color:var(--success);font-weight:700;font-size:var(--fs-tiny);">' +
                  '<span style="display:flex;align-items:center;gap:4px;">' + RH.icon('tag', 'icon-xs') + ' Exclusive Member Privilege (15%)</span>' +
                  '<span id="sum-discount">-$0</span>' +
                '</div>' +
                '<div class="sum-total" style="border-top:1px dashed var(--border-card);padding-top:10px;margin-top:2px;">' +
                  '<span style="font-weight:800;font-size:var(--fs-small);color:var(--ink);">Total Table Deposit</span>' +
                  '<span class="amount" id="sum-grand" style="font-size:var(--fs-2xl);color:var(--burgundy);font-weight:900;">$0</span>' +
                '</div>' +
                '<p class="micro t-muted" style="margin:0;">Deposit applies directly toward your total dining bill on arrival.</p>' +
              '</div>' +

              '<button class="btn btn-primary btn-lg btn-block u04-continue" id="continue-desktop" style="background:var(--burgundy);color:var(--white);font-weight:800;padding:14px;border-radius:var(--r-md);display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 4px 14px rgba(122,31,43,0.3);">' +
                RH.icon('user-check', 'icon-sm') + ' Continue to Guest Details ' + RH.icon('arrow-right', 'icon-sm') +
              '</button>' +

              '<div style="border-top:1px solid var(--line-soft);padding-top:12px;display:flex;flex-direction:column;gap:6px;">' +
                '<div style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--text-muted);">' +
                  RH.icon('check', 'icon-xs') + ' 100% Free Cancellation up to 24 hours' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--text-muted);">' +
                  RH.icon('check', 'icon-xs') + ' Instant digital QR dining pass upon confirmation' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--text-muted);">' +
                  RH.icon('check', 'icon-xs') + ' Zero booking fees or hidden charges' +
                '</div>' +
              '</div>' +

            '</div>' +
          '</aside>' +

        '</div>' +

        /* Mobile Floating Action Bar */
        '<div class="u04-mobile-actionbar">' +
          '<div class="u04-mob-action-info">' +
            '<span class="u04-mob-action-label">Total Table Deposit</span>' +
            '<div style="display:flex;align-items:baseline;gap:6px;">' +
              '<span class="u04-mob-action-price" id="mob-total-price">$38</span>' +
              '<span class="u04-mob-action-sub" id="mob-total-sub">2 Guests</span>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="u04-mob-action-btn u04-continue" id="continue-mobile">' +
            'Continue ' + RH.icon('arrow-right', 'icon-sm') +
          '</button>' +
        '</div>' +

      '</div>';

      paintSummary();

      /* ---------------- Bindings & Event Handlers ---------------- */

      /* 1. Date Input */
      var dateInput = document.getElementById('pk-date');
      if (dateInput) {
        dateInput.addEventListener('change', function (e) {
          sel.date = e.target.value;
          document.querySelectorAll('.u04-date-chip').forEach(function (c) {
            c.classList.toggle('is-active', c.getAttribute('data-set-date') === sel.date);
          });
          paintSummary();
        });
      }

      /* 2. Quick Date Filter Chips */
      var chipsWrap = document.getElementById('u04-date-chips');
      if (chipsWrap) {
        chipsWrap.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-set-date]');
          if (!btn) return;
          sel.date = btn.getAttribute('data-set-date');
          if (dateInput) dateInput.value = sel.date;
          chipsWrap.querySelectorAll('.u04-date-chip').forEach(function (c) { c.classList.remove('is-active'); });
          btn.classList.add('is-active');
          paintSummary();
        });
      }

      /* 3. Guest Dropdown */
      var guestsSelect = document.getElementById('pk-guests');
      if (guestsSelect) {
        guestsSelect.addEventListener('change', function (e) {
          sel.guests = Number(e.target.value) || 2;
          paintSummary();
        });
      }

      /* 4. Service Slots Matrix */
      var servicesContainer = document.getElementById('u04-services-container');
      if (servicesContainer) {
        servicesContainer.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-slot]');
          if (!btn) return;
          sel.time = btn.getAttribute('data-slot');
          servicesContainer.querySelectorAll('.u04-slot-chip-min').forEach(function (b) { b.classList.remove('is-selected'); });
          btn.classList.add('is-selected');
          paintSummary();
        });
      }

      /* 5. Package Selection & Drawer Toggle */
      var pkgList = document.getElementById('u04-pkg-list');
      if (pkgList) {
        pkgList.addEventListener('click', function (e) {
          var card = e.target.closest('[data-pkg]');
          if (!card) return;

          var toggleBtn = e.target.closest('.u04-pkg-toggle-btn');
          if (toggleBtn) {
            e.stopPropagation();
            card.classList.toggle('is-open');
            return;
          }

          sel.packageId = card.getAttribute('data-pkg');
          pkgList.querySelectorAll('.u04-pkg-accordion').forEach(function (c) {
            var active = c.getAttribute('data-pkg') === sel.packageId;
            c.classList.toggle('is-active', active);
            if (active) c.classList.add('is-open');
          });
          paintSummary();
        });
      }

      /* 6. Proceed to U05 (Guest Details) */
      function proceedToU05() {
        if (!sel.time) {
          RH.toast('Please select an available dining time slot');
          return;
        }
        var totals = calcTotals();
        store.patch({
          draft: {
            venueId: venue.id,
            date: sel.date,
            time: sel.time,
            guests: sel.guests,
            packageId: sel.packageId,
            packageName: totals.pkg.name,
            seating: 'Main Dining Room',
            dietary: [],
            addons: [],
            specialNotes: '',
            promoCode: 'MEMBER15',
            discount: totals.discount,
            baseTotal: totals.baseTotal,
            total: totals.total
          }
        });
        RH.router.navigate('U05');
      }

      var continueDesktop = document.getElementById('continue-desktop');
      if (continueDesktop) continueDesktop.addEventListener('click', proceedToU05);

      var continueMobile = document.getElementById('continue-mobile');
      if (continueMobile) continueMobile.addEventListener('click', proceedToU05);
    }
  });
})(window.RH = window.RH || {});

