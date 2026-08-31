/* ReserveHub — U03 · Shop Profile (Experience-First Redesign) */
(function (RH) {
  'use strict';

  RH.registerScreen('U03', {
    title: 'Shop Profile',
    render: function (root) {
      var store = RH.store;
      var venue = RH.utils.findVenue(store.get('selectedVenueId')) || store.get('venues')[0];
      var favorites = store.get('favorites') || [];
      var draft = store.get('draft') || {};

      if (!venue) {
        root.innerHTML =
          '<div class="empty-state"><h3>Venue not found.</h3>' +
          '<button class="btn btn-primary btn-sm" data-nav="U02">Return to Explore</button></div>';
        return;
      }

      var isFav = favorites.indexOf(venue.id) !== -1;
      var startingPrice = venue.basePrice || (venue.packages && venue.packages[0] ? venue.packages[0].price : 38);
      var currentGuests = Number(draft.guests) || 2;
      var currentSlot = draft.time || (venue.slots && venue.slots[0] ? venue.slots[0] : '07:00 PM');
      var currentPackageId = draft.packageId || (venue.packages && venue.packages[0] ? venue.packages[0].id : 'pkg-standard');
      var activeTab = 'experience';
      var currentPhotoIdx = 0;

      var gallery = venue.gallery && venue.gallery.length ? venue.gallery : [venue.image];

      function getHtml() {
        return (
          '<div class="page u03-page anim-up">' +

            /* Breadcrumb Navigation */
            '<div style="display:flex;align-items:center;gap:8px;font-size:var(--fs-tiny);color:var(--text-muted);margin-bottom:14px;flex-wrap:wrap;">' +
              '<button class="btn btn-ghost btn-sm" data-nav="U02" style="padding:4px 8px;font-size:var(--fs-tiny);display:inline-flex;align-items:center;gap:4px;">' +
                RH.icon('arrow-left', 'icon-sm') + ' Explore Venues' +
              '</button>' +
              '<span>/</span>' +
              '<span style="font-weight:600;color:var(--burgundy);">' + venue.category + '</span>' +
              '<span>/</span>' +
              '<span style="color:var(--ink);font-weight:700;">' + venue.name + '</span>' +
            '</div>' +

            /* 1. Top Featured Photo Gallery & Thumbnail Strip */
            '<section class="stack" style="gap:10px;margin-bottom:18px;">' +
              '<div class="gallery-main" id="u03-gal-main-wrap">' +
                '<img id="gal-main" src="' + gallery[currentPhotoIdx] + '" alt="' + venue.name + '" title="Click to view full photo">' +
                '<button type="button" class="gallery-nav-btn is-prev" id="u03-gal-prev" aria-label="Previous photo" title="Previous photo">' +
                  RH.icon('chevron-left', 'icon-sm') +
                '</button>' +
                '<button type="button" class="gallery-nav-btn is-next" id="u03-gal-next" aria-label="Next photo" title="Next photo">' +
                  RH.icon('chevron-right', 'icon-sm') +
                '</button>' +
                '<div class="gallery-actions">' +
                  '<button class="img-icon-btn" id="u03-share-btn" aria-label="Share venue" title="Share Venue" style="color:var(--ink);background:rgba(255,255,255,0.9);">' +
                    RH.icon('share-2', 'icon-md') +
                  '</button>' +
                  '<button class="img-icon-btn" id="u03-fav-btn" aria-label="Favorite venue" title="Save to favorites" style="' + (isFav ? 'color:var(--danger);' : 'color:var(--ink);') + 'background:rgba(255,255,255,0.9);">' +
                    RH.icon('heart', 'icon-md', { filled: isFav }) +
                  '</button>' +
                '</div>' +
                '<span class="gallery-count" id="gal-count">' + (currentPhotoIdx + 1) + ' / ' + gallery.length + ' photos</span>' +
              '</div>' +
              '<div class="gallery-thumbs" id="gal-thumbs">' +
                gallery.map(function (g, i) {
                  return (
                    '<button type="button" class="gthumb' + (i === currentPhotoIdx ? ' is-active' : '') + '" data-thumb="' + i + '" aria-label="Photo ' + (i + 1) + '">' +
                      '<img src="' + g + '" alt="' + venue.name + ' photo ' + (i + 1) + '">' +
                    '</button>'
                  );
                }).join('') +
              '</div>' +
            '</section>' +

            /* 2. Hero Title & Floating Info Bar */
            '<section class="u03-hero-bar" style="margin-bottom:20px;">' +
              '<div class="u03-hero-meta-row">' +
                '<div class="u03-tag-pills">' +
                  '<span class="u03-pill-cat">' + venue.category + '</span>' +
                  (venue.tag ? '<span class="u03-pill-vibe">' + RH.icon('sparkles', 'icon-xs') + ' ' + venue.tag + '</span>' : '') +
                  '<span class="badge" style="background:#F0FDF4;color:#15803D;border:1px solid #DCFCE7;font-weight:700;">● Open for Dine-in</span>' +
                '</div>' +
                '<span class="vc-meta" style="color:var(--text-muted);font-size:var(--fs-tiny);">' +
                  RH.icon('clock', 'icon-xs') + ' ' + venue.openingHours +
                '</span>' +
              '</div>' +

              '<div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:12px;">' +
                '<h1 style="font-size:clamp(22px, 3vw, 28px);font-weight:800;line-height:1.2;color:var(--ink);margin:0;">' +
                  venue.name +
                '</h1>' +
              '</div>' +

              '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding-top:12px;border-top:1px solid var(--line-soft);">' +
                '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
                  '<span class="rating-pill">' + RH.icon('star', '', { filled: true }) + ' ' + venue.rating + '</span>' +
                  '<span id="u03-jump-reviews" style="color:var(--burgundy);font-weight:600;font-size:var(--fs-tiny);cursor:pointer;">' +
                    venue.reviewsCount + ' verified reviews' +
                  '</span>' +
                  '<span style="color:var(--border-card);">•</span>' +
                  '<span class="vc-meta" style="color:var(--text-muted);font-size:var(--fs-tiny);">' +
                    RH.icon('map-pin', 'icon-xs') + ' ' + venue.location +
                  '</span>' +
                  '<span class="badge" style="background:#F0FDF4;color:#15803D;border:1px solid #DCFCE7;font-weight:700;">' +
                    RH.icon('shield-check', 'icon-xs') + ' Verified Premium Kitchen' +
                  '</span>' +
                '</div>' +
                '<button type="button" class="u03-header-cta" id="u03-btn-header-reserve">' +
                  RH.icon('calendar', 'icon-sm') + ' Reserve Table ' + RH.icon('arrow-right', 'icon-sm') +
                '</button>' +
              '</div>' +
            '</section>' +

            /* 3. Full-Width Single Column Shop Profile (Pure Shop Information) */
            '<div class="u03-single-col stack" style="gap:18px;">' +

              /* Sub-Navigation Tabs */
              '<div class="u03-tabs-bar" role="tablist">' +
                '<button class="u03-tab-btn' + (activeTab === 'experience' ? ' is-active' : '') + '" data-tab="experience" role="tab" aria-selected="' + (activeTab === 'experience') + '">' +
                  RH.icon('sparkles', 'icon-sm') + ' <span class="u03-tab-label-desktop">Experience &amp; Packages</span><span class="u03-tab-label-mobile">Experience &amp; Atmosphere</span>' +
                '</button>' +
                '<button class="u03-tab-btn' + (activeTab === 'atmosphere' ? ' is-active' : '') + '" data-tab="atmosphere" role="tab" aria-selected="' + (activeTab === 'atmosphere') + '">' +
                  RH.icon('coffee', 'icon-sm') + ' Atmosphere &amp; Vibe' +
                '</button>' +
                '<button class="u03-tab-btn' + (activeTab === 'reviews' ? ' is-active' : '') + '" data-tab="reviews" role="tab" aria-selected="' + (activeTab === 'reviews') + '">' +
                  RH.icon('star', 'icon-sm') + ' Reviews &amp; Location' +
                '</button>' +
              '</div>' +

              /* Tab Pane 1: Experience & Packages */
              '<div class="u03-pane' + (activeTab === 'experience' ? ' is-active' : '') + '" id="pane-experience">' +

                /* Concept & Storytelling */
                '<div class="card pad stack" style="gap:12px;">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;">' +
                    '<h2 style="font-size:var(--fs-md);font-weight:800;color:var(--ink);display:flex;align-items:center;gap:8px;margin:0;">' +
                      RH.icon('compass', 'icon-sm') + ' Culinary Story &amp; Concept' +
                    '</h2>' +
                    '<span class="badge" style="background:var(--burgundy-light);color:var(--burgundy);border:1px solid var(--line-strong);font-weight:700;">' +
                      'Handcrafted Dining' +
                    '</span>' +
                  '</div>' +
                  '<p style="color:var(--ink-60);line-height:1.75;font-size:var(--fs-small);margin:0;">' + venue.description + '</p>' +
                  '<div class="features-grid" style="margin-top:4px;">' +
                    ['Instant Table Confirmation', '100% Free Cancellation up to 24h', 'Priority Lake & Window Seating', 'Zero Reservation Surcharges'].map(function (f) {
                      return '<div class="feature-cell">' + RH.icon('check-circle', 'icon-sm') + '<span>' + f + '</span></div>';
                    }).join('') +
                  '</div>' +
                '</div>' +

                /* Signature Dining Packages & Tasting Menus */
                '<div class="stack" style="gap:12px;">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;">' +
                    '<div>' +
                      '<h2 style="font-size:var(--fs-md);font-weight:800;color:var(--ink);display:flex;align-items:center;gap:8px;margin:0;">' +
                        RH.icon('utensils', 'icon-sm') + ' Signature Dining Packages &amp; Tasting Courses' +
                      '</h2>' +
                      '<p class="tiny t-muted" style="margin-top:2px;">Curated multi-course experiences crafted by executive chefs</p>' +
                    '</div>' +
                  '</div>' +

                  '<div class="u03-pkg-grid">' +
                    (venue.packages || []).map(function (pkg, idx) {
                      var isSelected = currentPackageId === pkg.id;
                      var isFeatured = idx === 1 || pkg.price > 60;
                      return (
                        '<div class="u03-pkg-card' + (isFeatured ? ' is-featured' : '') + '">' +
                          '<div class="u03-pkg-head">' +
                            '<div>' +
                              (isFeatured ? '<span class="badge" style="background:var(--gold);color:var(--ink-deep);font-weight:800;font-size:var(--fs-micro);margin-bottom:6px;display:inline-block;">★ CHEF SIGNATURE TASTING</span>' : '') +
                              '<div class="u03-pkg-title">' + pkg.name + '</div>' +
                            '</div>' +
                            '<div class="u03-pkg-price-wrap">' +
                              '<span class="u03-pkg-price">$' + pkg.price + '</span>' +
                              '<span style="font-size:var(--fs-tiny);color:var(--text-muted);margin-left:3px;">' + (pkg.perText || '/ guest') + '</span>' +
                            '</div>' +
                          '</div>' +
                          '<div class="u03-pkg-inclusions">' +
                            (pkg.includes || []).map(function (inc) {
                              return '<div class="u03-pkg-inc-item">' + RH.icon('check', 'icon-xs') + '<span>' + inc + '</span></div>';
                            }).join('') +
                          '</div>' +
                        '</div>'
                      );
                    }).join('') +
                  '</div>' +
                '</div>' +

              '</div>' +

              /* Tab Pane 2: Atmosphere & Highlights */
              '<div class="u03-pane' + (activeTab === 'atmosphere' ? ' is-active' : '') + '" id="pane-atmosphere">' +

                /* Atmosphere & Experience Summary Card */
                '<div class="card pad stack" style="gap:16px;">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">' +
                    '<div>' +
                      '<h2 style="font-size:var(--fs-md);font-weight:800;color:var(--ink);display:flex;align-items:center;gap:8px;margin:0;">' +
                        RH.icon('sparkles', 'icon-sm') + ' Atmosphere &amp; Dining Summary' +
                      '</h2>' +
                      '<p class="tiny t-muted" style="margin-top:2px;">Ambience snapshot, dress etiquette, and included guest amenities</p>' +
                    '</div>' +
                    '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
                      '<button type="button" class="btn btn-outline btn-sm" id="u03-btn-open-policies" style="font-weight:700;">' +
                        RH.icon('info', 'icon-xs') + ' House Policies' +
                      '</button>' +
                      '<button type="button" class="btn btn-gold btn-sm" id="u03-btn-req-amenity" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">' +
                        RH.icon('sparkles', 'icon-xs') + ' Special Arrangements' +
                      '</button>' +
                    '</div>' +
                  '</div>' +

                  /* 4-Item Atmosphere Grid */
                  '<div class="u03-atmosphere-summary-grid">' +
                    '<div class="u03-atmos-item">' +
                      '<span class="u03-atmos-icon">' + RH.icon('coffee', 'icon-sm') + '</span>' +
                      '<div>' +
                        '<span class="micro t-muted uppercase bold">Atmosphere &amp; Vibe</span>' +
                        '<strong class="u03-atmos-val">' + (venue.vibe || 'Scenic Waterfront · Romantic &amp; Serene') + '</strong>' +
                        '<p class="micro t-muted" style="margin:2px 0 0;">Sunset views &amp; relaxed fine dining ambience</p>' +
                      '</div>' +
                    '</div>' +
                    '<div class="u03-atmos-item">' +
                      '<span class="u03-atmos-icon">' + RH.icon('tag', 'icon-sm') + '</span>' +
                      '<div>' +
                        '<span class="micro t-muted uppercase bold">Dress Code</span>' +
                        '<strong class="u03-atmos-val">Smart Casual / Elegant</strong>' +
                        '<p class="micro t-muted" style="margin:2px 0 0;">Collared attire recommended for evening dinners</p>' +
                      '</div>' +
                    '</div>' +
                    '<div class="u03-atmos-item">' +
                      '<span class="u03-atmos-icon">' + RH.icon('sun', 'icon-sm') + '</span>' +
                      '<div>' +
                        '<span class="micro t-muted uppercase bold">Seating &amp; Views</span>' +
                        '<strong class="u03-atmos-val">Terrace Deck, Gazebo &amp; VIP Rooms</strong>' +
                        '<p class="micro t-muted" style="margin:2px 0 0;">Prime waterfront tables assigned by reservation order</p>' +
                      '</div>' +
                    '</div>' +
                    '<div class="u03-atmos-item">' +
                      '<span class="u03-atmos-icon">' + RH.icon('music', 'icon-sm') + '</span>' +
                      '<div>' +
                        '<span class="micro t-muted uppercase bold">Ambience &amp; Sound</span>' +
                        '<strong class="u03-atmos-val">Low-Acoustic Lounge &amp; Gentle Breeze</strong>' +
                        '<p class="micro t-muted" style="margin:2px 0 0;">Whisper-quiet climate AC in indoor dining halls</p>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +

                  /* Curated Inclusions & Amenities Badges */
                  '<div style="border-top:1px solid var(--line-soft);padding-top:14px;">' +
                    '<span class="micro t-muted uppercase bold" style="display:block;margin-bottom:10px;letter-spacing:0.04em;">Guest Inclusions &amp; On-Site Services</span>' +
                    '<div class="u03-amenity-tags-wrap">' +
                      '<span class="u03-amenity-badge">' + RH.icon('wifi', 'icon-xs') + ' High-Speed Optical WiFi <em class="tag-comp">Complimentary</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('car', 'icon-xs') + ' Valet &amp; Guarded Parking <em class="tag-comp">Complimentary</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('snowflake', 'icon-xs') + ' Multi-Zone Climate AC <em class="tag-inc">Included</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('wine', 'icon-xs') + ' In-House Sommelier Cellar <em class="tag-inc">Included</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('accessibility', 'icon-xs') + ' Step-Free Wheelchair Access <em class="tag-inc">Included</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('smile', 'icon-xs') + ' Child Dining High Chairs <em class="tag-req">On Request</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('utensils', 'icon-xs') + ' Custom Allergen / Halal Prep <em class="tag-req">On Request</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('sparkles', 'icon-xs') + ' Anniversary &amp; Birthday Card <em class="tag-req">On Request</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('battery-charging', 'icon-xs') + ' 22kW Fast EV Charging <em class="tag-comp">Complimentary</em></span>' +
                      '<span class="u03-amenity-badge">' + RH.icon('credit-card', 'icon-xs') + ' Cashless Split Digital Billing <em class="tag-inc">Included</em></span>' +
                    '</div>' +
                  '</div>' +

                '</div>' +

              '</div>' +

              /* Tab Pane 3: Reviews & Location */
              '<div class="u03-pane' + (activeTab === 'reviews' ? ' is-active' : '') + '" id="pane-reviews">' +

                /* Verified Reviews */
                '<div class="card pad stack" style="gap:18px;">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">' +
                    '<div>' +
                      '<h2 style="font-size:var(--fs-md);font-weight:800;color:var(--ink);display:flex;align-items:center;gap:8px;margin:0;">' +
                        RH.icon('star', 'icon-sm') + ' Verified Guest Reviews' +
                      '</h2>' +
                      '<p class="tiny t-muted">Authentic dining feedback from verified diners</p>' +
                    '</div>' +
                    '<span class="badge" style="background:#FEF3C7;color:#92400E;font-weight:700;">' + venue.rating + ' / 5.0 Rating</span>' +
                  '</div>' +

                  '<div class="rating-summary">' +
                    '<div class="rating-score">' +
                      '<span class="big">' + venue.rating + '</span>' +
                      '<div style="display:flex;gap:2px;justify-content:center;margin:6px 0;">' +
                        [0, 1, 2, 3, 4].map(function () {
                          return RH.icon('star', '', { filled: true }).replace('class="icon"', 'class="icon" style="color:var(--gold);width:15px;height:15px;"');
                        }).join('') +
                      '</div>' +
                      '<p class="tiny t-muted">' + venue.reviewsCount + ' reviews</p>' +
                    '</div>' +
                    '<div class="rating-bars">' +
                      [['5 ★', '78%'], ['4 ★', '16%'], ['3 ★', '4%'], ['2 ★', '1%'], ['1 ★', '1%']].map(function (b) {
                        return '<div class="rating-bar-row"><span style="width:26px;">' + b[0] + '</span>' +
                          '<div class="rating-bar-track"><div class="rating-bar-fill" style="width:' + b[1] + ';background:var(--gold);"></div></div>' +
                          '<span style="width:32px;text-align:right;color:var(--text-faint);">' + b[1] + '</span></div>';
                      }).join('') +
                    '</div>' +
                  '</div>' +

                  '<div class="stack" style="gap:12px;">' +
                    (venue.reviews || []).map(function (r) {
                      var stars = '';
                      for (var i = 0; i < r.rating; i++) stars += RH.icon('star', 'icon-sm', { filled: true });
                      return (
                        '<div class="summary-box stack" style="gap:8px;">' +
                          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                            '<div style="display:flex;align-items:center;gap:10px;">' +
                              '<span class="avatar-circle" style="background:var(--burgundy);color:#FFF;">' + r.userAvatar + '</span>' +
                              '<div><strong class="tiny" style="color:var(--ink);">' + r.userName + '</strong><p class="micro t-faint">' + r.date + '</p></div>' +
                            '</div>' +
                            '<div style="display:flex;gap:2px;color:var(--gold);">' + stars + '</div>' +
                          '</div>' +
                          '<p class="tiny" style="color:var(--ink-60);line-height:1.6;margin:0;">' + r.comment + '</p>' +
                        '</div>'
                      );
                    }).join('') +
                  '</div>' +
                '</div>' +

                /* Location & Map */
                '<div class="card pad stack" style="gap:14px;">' +
                  '<div>' +
                    '<h2 style="font-size:var(--fs-md);font-weight:800;color:var(--ink);display:flex;align-items:center;gap:8px;margin:0;">' +
                      RH.icon('map-pin', 'icon-sm') + ' Location &amp; Directions' +
                    '</h2>' +
                    '<p class="tiny t-muted" style="margin-top:2px;">' + venue.address + '</p>' +
                  '</div>' +
                  '<div class="map-visual">' +
                    '<span class="map-pin">' + RH.icon('map-pin', 'icon-lg') + '</span>' +
                    '<h3 class="small bold" style="color:var(--ink);margin:0;">' + venue.name + '</h3>' +
                    '<p class="tiny t-muted" style="max-width:320px;margin-top:2px;">' + venue.address + '</p>' +
                  '</div>' +
                  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
                    '<a class="btn btn-primary" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(venue.address) + '" style="background:var(--burgundy);display:inline-flex;align-items:center;justify-content:center;gap:6px;">' +
                      RH.icon('navigation', 'icon-sm') + ' Directions' +
                    '</a>' +
                    '<a class="btn btn-ghost" href="tel:+959123456789" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">' +
                      RH.icon('phone', 'icon-sm') + ' Call Venue' +
                    '</a>' +
                  '</div>' +
                '</div>' +

              '</div>' +

            '</div>' +

          '</div>'
        );
      }

      function attachEvents() {
        /* 1. Gallery controls: thumbnail click, prev/next buttons, and click to zoom */
        var mainImg = root.querySelector('#gal-main');
        var countSpan = root.querySelector('#gal-count');
        var thumbsWrap = root.querySelector('#gal-thumbs');
        var prevBtn = root.querySelector('#u03-gal-prev');
        var nextBtn = root.querySelector('#u03-gal-next');

        function setPhoto(idx) {
          if (idx < 0) idx = gallery.length - 1;
          if (idx >= gallery.length) idx = 0;
          currentPhotoIdx = idx;
          if (mainImg) {
            mainImg.style.opacity = '0.7';
            setTimeout(function () {
              mainImg.src = gallery[currentPhotoIdx];
              mainImg.style.opacity = '1';
            }, 80);
          }
          if (countSpan) {
            countSpan.textContent = (currentPhotoIdx + 1) + ' / ' + gallery.length + ' photos';
          }
          if (thumbsWrap) {
            thumbsWrap.querySelectorAll('.gthumb').forEach(function (b, i) {
              b.classList.toggle('is-active', i === currentPhotoIdx);
            });
          }
        }

        if (prevBtn) {
          prevBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            setPhoto(currentPhotoIdx - 1);
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            setPhoto(currentPhotoIdx + 1);
          });
        }

        if (thumbsWrap) {
          thumbsWrap.addEventListener('click', function (e) {
            var t = e.target.closest('[data-thumb]');
            if (!t) return;
            setPhoto(Number(t.getAttribute('data-thumb')));
          });
        }

        /* Fullscreen Zoom Lightbox on Main Image Click */
        function openZoomModal() {
          var zoomWrap = document.createElement('div');
          zoomWrap.className = 'modal-overlay anim-fade';
          zoomWrap.id = 'u03-zoom-modal';
          zoomWrap.style.background = 'rgba(0,0,0,0.92)';
          zoomWrap.innerHTML =
            '<div class="modal-card" style="max-width:820px;background:transparent;border:none;box-shadow:none;align-items:center;justify-content:center;padding:12px;">' +
              '<div style="position:relative;max-width:100%;max-height:80vh;display:flex;align-items:center;justify-content:center;">' +
                '<img id="u03-zoom-img" src="' + gallery[currentPhotoIdx] + '" alt="' + venue.name + '" style="max-width:100%;max-height:75vh;border-radius:var(--r-xl);box-shadow:var(--shadow-xl);object-fit:contain;">' +
                '<button type="button" class="modal-close" id="u03-close-zoom" style="position:absolute;top:-12px;right:-12px;background:#FFFFFF;color:var(--ink);box-shadow:var(--shadow-md);border-radius:var(--r-pill);width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;" aria-label="Close zoom">' +
                  RH.icon('x', 'icon-sm') +
                '</button>' +
              '</div>' +
              '<div style="display:flex;align-items:center;justify-content:center;gap:16px;margin-top:16px;">' +
                '<button type="button" class="btn btn-white-ghost btn-sm" id="u03-zoom-prev" style="background:rgba(255,255,255,0.18);color:#FFFFFF;border:1px solid rgba(212,163,115,0.45);border-radius:var(--r-pill);padding:8px 18px;font-weight:700;display:inline-flex;align-items:center;gap:6px;backdrop-filter:blur(8px);cursor:pointer;">' +
                  RH.icon('chevron-left', 'icon-sm') + ' Prev' +
                '</button>' +
                '<span id="u03-zoom-count" style="font-size:var(--fs-tiny);font-weight:800;color:#FFFFFF;background:rgba(255,255,255,0.12);padding:6px 14px;border-radius:var(--r-pill);border:1px solid rgba(255,255,255,0.2);backdrop-filter:blur(8px);">' +
                  (currentPhotoIdx + 1) + ' / ' + gallery.length +
                '</span>' +
                '<button type="button" class="btn btn-white-ghost btn-sm" id="u03-zoom-next" style="background:rgba(255,255,255,0.18);color:#FFFFFF;border:1px solid rgba(212,163,115,0.45);border-radius:var(--r-pill);padding:8px 18px;font-weight:700;display:inline-flex;align-items:center;gap:6px;backdrop-filter:blur(8px);cursor:pointer;">' +
                  'Next ' + RH.icon('chevron-right', 'icon-sm') +
                '</button>' +
              '</div>' +
            '</div>';

          document.body.appendChild(zoomWrap);

          var zoomImg = zoomWrap.querySelector('#u03-zoom-img');
          var zoomCount = zoomWrap.querySelector('#u03-zoom-count');

          function updateZoom(newIdx) {
            setPhoto(newIdx);
            if (zoomImg) zoomImg.src = gallery[currentPhotoIdx];
            if (zoomCount) zoomCount.textContent = (currentPhotoIdx + 1) + ' / ' + gallery.length;
          }

          zoomWrap.querySelector('#u03-zoom-prev').addEventListener('click', function () { updateZoom(currentPhotoIdx - 1); });
          zoomWrap.querySelector('#u03-zoom-next').addEventListener('click', function () { updateZoom(currentPhotoIdx + 1); });

          function closeZoom() {
            if (zoomWrap && zoomWrap.parentNode) zoomWrap.parentNode.removeChild(zoomWrap);
          }
          zoomWrap.querySelector('#u03-close-zoom').addEventListener('click', closeZoom);
          zoomWrap.addEventListener('click', function (e) {
            if (e.target === zoomWrap) closeZoom();
          });
        }

        if (mainImg) mainImg.addEventListener('click', openZoomModal);

        /* 2. Sub-nav tab switching */
        var tabBtns = root.querySelectorAll('.u03-tab-btn');
        tabBtns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            var targetTab = this.getAttribute('data-tab');
            activeTab = targetTab;
            tabBtns.forEach(function (b) {
              var isActive = b.getAttribute('data-tab') === targetTab;
              b.classList.toggle('is-active', isActive);
              b.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            root.querySelectorAll('.u03-pane').forEach(function (pane) {
              pane.classList.toggle('is-active', pane.id === 'pane-' + targetTab);
            });
          });
        });

        /* Jump to reviews tab from hero */
        var jumpRev = root.querySelector('#u03-jump-reviews');
        if (jumpRev) {
          jumpRev.addEventListener('click', function () {
            var revTabBtn = root.querySelector('[data-tab="reviews"]');
            if (revTabBtn) revTabBtn.click();
          });
        }

        /* 3. Package selection */
        root.querySelectorAll('.u03-btn-select-pkg').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var pkgId = this.getAttribute('data-pkg-id');
            currentPackageId = pkgId;
            goBookingFlow(pkgId);
          });
        });

        /* 4. Booking navigation handler */
        function goBookingFlow(explicitPkgId) {
          var targetPkg = explicitPkgId || currentPackageId;
          store.patch({
            selectedVenueId: venue.id,
            draft: Object.assign({}, store.get('draft') || {}, {
              venueId: venue.id,
              date: draft.date || '2026-08-25',
              guests: draft.guests || 2,
              packageId: targetPkg
            })
          });
          RH.router.navigate('U04');
        }

        var headerReserveBtn = root.querySelector('#u03-btn-header-reserve');
        if (headerReserveBtn) headerReserveBtn.addEventListener('click', function () { goBookingFlow(); });

        var floatingReserveBtn = root.querySelector('#u03-btn-floating-reserve');
        if (floatingReserveBtn) floatingReserveBtn.addEventListener('click', function () { goBookingFlow(); });

        /* 7. Favorite toggle */
        var favBtn = root.querySelector('#u03-fav-btn');
        if (favBtn) {
          favBtn.addEventListener('click', function () {
            RH.toggleFavorite(venue.id);
            var nowFav = (RH.store.get('favorites') || []).indexOf(venue.id) !== -1;
            this.style.color = nowFav ? 'var(--danger)' : 'var(--ink)';
            this.innerHTML = RH.icon('heart', 'icon-md', { filled: nowFav });
          });
        }

        /* 8. Share handler */
        var shareBtn = root.querySelector('#u03-share-btn');
        if (shareBtn) {
          shareBtn.addEventListener('click', function () {
            if (navigator.share) {
              navigator.share({ title: venue.name, text: 'Check out ' + venue.name + ' on ReserveHub!', url: location.href }).catch(function () {});
            } else if (navigator.clipboard) {
              navigator.clipboard.writeText(location.href).catch(function () {});
              RH.toast('Venue link copied to clipboard!');
            } else {
              RH.toast('Venue link ready to share!');
            }
          });
        }

        /* 9. Policy Slide-Over Sheet Modal */
        function openPolicySheet() {
          var modalWrap = document.createElement('div');
          modalWrap.className = 'modal-overlay anim-fade';
          modalWrap.id = 'u03-policy-modal';
          modalWrap.innerHTML =
            '<div class="modal-card wide">' +
              '<span class="modal-drag-pill"></span>' +
              '<div class="modal-head">' +
                '<h3 class="h3" style="display:flex;align-items:center;gap:8px;margin:0;">' +
                  RH.icon('shield-check', 'icon-sm') + ' Reservation Policies &amp; Guarantee' +
                '</h3>' +
                '<button type="button" class="modal-close" id="u03-close-policy-modal" aria-label="Close modal">' +
                  RH.icon('x', 'icon-sm') +
                '</button>' +
              '</div>' +
              '<div class="modal-body stack" style="gap:16px;">' +
                '<div class="summary-box stack" style="gap:6px;">' +
                  '<strong style="font-size:var(--fs-small);color:var(--burgundy);display:flex;align-items:center;gap:6px;">' +
                    RH.icon('check-circle', 'icon-xs') + ' 100% Free Cancellation Policy' +
                  '</strong>' +
                  '<p class="tiny t-muted" style="line-height:1.6;margin:0;">Cancel up to 24 hours prior to your seating time for an immediate 100% refund. No cancellation fees or penalty charges.</p>' +
                '</div>' +
                '<div class="summary-box stack" style="gap:6px;">' +
                  '<strong style="font-size:var(--fs-small);color:var(--burgundy);display:flex;align-items:center;gap:6px;">' +
                    RH.icon('clock', 'icon-xs') + ' Table Hold &amp; Arrival Window' +
                  '</strong>' +
                  '<p class="tiny t-muted" style="line-height:1.6;margin:0;">Please arrive 10–15 minutes early. Guaranteed tables are held for a maximum grace period of 20 minutes past your confirmed slot.</p>' +
                '</div>' +
                '<div class="summary-box stack" style="gap:6px;">' +
                  '<strong style="font-size:var(--fs-small);color:var(--burgundy);display:flex;align-items:center;gap:6px;">' +
                    RH.icon('coffee', 'icon-xs') + ' Dietary Preferences &amp; Allergen Safety' +
                  '</strong>' +
                  '<p class="tiny t-muted" style="line-height:1.6;margin:0;">Halal-certified, vegetarian, vegan, and nut/shellfish allergen preparations can be specified directly during the booking step.</p>' +
                '</div>' +
                '<div class="summary-box stack" style="gap:6px;">' +
                  '<strong style="font-size:var(--fs-small);color:var(--burgundy);display:flex;align-items:center;gap:6px;">' +
                    RH.icon('credit-card', 'icon-xs') + ' Supported Payment Methods' +
                  '</strong>' +
                  '<p class="tiny t-muted" style="line-height:1.6;margin:0;">Accepts KBZPay, CBPay, WavePay, AYA Pay, Visa, Mastercard, and digital dining passes.</p>' +
                '</div>' +
              '</div>' +
              '<div class="modal-foot" style="justify-content:flex-end;">' +
                '<button type="button" class="btn btn-primary" id="u03-dismiss-policy-btn">Understood</button>' +
              '</div>' +
            '</div>';

          document.body.appendChild(modalWrap);

          function closePolicyModal() {
            if (modalWrap && modalWrap.parentNode) {
              modalWrap.parentNode.removeChild(modalWrap);
            }
          }

          var closeBtn = modalWrap.querySelector('#u03-close-policy-modal');
          if (closeBtn) closeBtn.addEventListener('click', closePolicyModal);

          var dismissBtn = modalWrap.querySelector('#u03-dismiss-policy-btn');
          if (dismissBtn) dismissBtn.addEventListener('click', closePolicyModal);

          modalWrap.addEventListener('click', function (e) {
            if (e.target === modalWrap) closePolicyModal();
          });
        }

        var policyBtn = root.querySelector('#u03-btn-open-policies');
        if (policyBtn) policyBtn.addEventListener('click', openPolicySheet);

        var sidePolicyBtn = root.querySelector('#u03-side-policies');
        if (sidePolicyBtn) sidePolicyBtn.addEventListener('click', openPolicySheet);

        /* 10. Special Arrangements & Concierge Modal */
        var reqAmenityBtn = root.querySelector('#u03-btn-req-amenity');
        if (reqAmenityBtn) {
          reqAmenityBtn.addEventListener('click', function () {
            var modalWrap = document.createElement('div');
            modalWrap.className = 'modal-overlay anim-fade';
            modalWrap.id = 'u03-amenities-req-modal';
            modalWrap.innerHTML =
              '<div class="modal-card wide">' +
                '<span class="modal-drag-pill"></span>' +
                '<div class="modal-head">' +
                  '<h3 class="h3" style="display:flex;align-items:center;gap:8px;margin:0;">' +
                    RH.icon('sparkles', 'icon-sm') + ' Special Concierge Arrangements' +
                  '</h3>' +
                  '<button type="button" class="modal-close" id="u03-close-amenity-modal" aria-label="Close modal">' +
                    RH.icon('x', 'icon-sm') +
                  '</button>' +
                '</div>' +
                '<div class="modal-body stack" style="gap:16px;">' +
                  '<p class="tiny t-muted" style="line-height:1.5;margin:0;">Select any custom hospitality requests you would like our head host and executive kitchen team to prepare ahead of your arrival:</p>' +
                  '<div class="stack" style="gap:10px;">' +
                    '<label class="checkbox-row" style="cursor:pointer;">' +
                      '<input type="checkbox" id="req-cake" checked />' +
                      '<div>' +
                        '<strong style="font-size:var(--fs-small);color:var(--ink);display:block;">Anniversary / Birthday Dessert Card &amp; Candles</strong>' +
                        '<p class="tiny t-muted" style="margin:2px 0 0;">Complimentary signature pastry presentation with customized gold lettering.</p>' +
                      '</div>' +
                    '</label>' +
                    '<label class="checkbox-row" style="cursor:pointer;">' +
                      '<input type="checkbox" id="req-allergy" />' +
                      '<div>' +
                        '<strong style="font-size:var(--fs-small);color:var(--ink);display:block;">Strict Allergen &amp; Dietary Segregation</strong>' +
                        '<p class="tiny t-muted" style="margin:2px 0 0;">Inform kitchen in advance for nut-free, shellfish-free, gluten-free or Halal preparations.</p>' +
                      '</div>' +
                    '</label>' +
                    '<label class="checkbox-row" style="cursor:pointer;">' +
                      '<input type="checkbox" id="req-booth" />' +
                      '<div>' +
                        '<strong style="font-size:var(--fs-small);color:var(--ink);display:block;">Quiet Window or Romantic Terrace Priority</strong>' +
                        '<p class="tiny t-muted" style="margin:2px 0 0;">Request prime corner booth or scenic waterfront table location.</p>' +
                      '</div>' +
                    '</label>' +
                    '<label class="checkbox-row" style="cursor:pointer;">' +
                      '<input type="checkbox" id="req-sommelier" />' +
                      '<div>' +
                        '<strong style="font-size:var(--fs-small);color:var(--ink);display:block;">Pre-Selected Sommelier Cellar Flight</strong>' +
                        '<p class="tiny t-muted" style="margin:2px 0 0;">Have curated vintage wine or rare sake decanted and aerated prior to seating.</p>' +
                      '</div>' +
                    '</label>' +
                  '</div>' +
                  '<div style="background:var(--cream-soft);border:1px solid var(--gold-border);border-radius:var(--r-md);padding:12px;display:flex;align-items:center;gap:10px;">' +
                    '<span style="color:var(--burgundy);">' + RH.icon('check-circle', 'icon-sm') + '</span>' +
                    '<span class="tiny" style="color:var(--ink);">Accommodations will be automatically attached to your booking file.</span>' +
                  '</div>' +
                '</div>' +
                '<div class="modal-foot" style="justify-content:flex-end;gap:8px;">' +
                  '<button type="button" class="btn btn-outline" id="u03-cancel-amenity-btn">Cancel</button>' +
                  '<button type="button" class="btn btn-gold" id="u03-save-amenity-btn">Save &amp; Continue Booking</button>' +
                '</div>' +
              '</div>';

            document.body.appendChild(modalWrap);

            function closeAmenityModal() {
              if (modalWrap && modalWrap.parentNode) {
                modalWrap.parentNode.removeChild(modalWrap);
              }
            }

            var closeBtn = modalWrap.querySelector('#u03-close-amenity-modal');
            if (closeBtn) closeBtn.addEventListener('click', closeAmenityModal);

            var cancelBtn = modalWrap.querySelector('#u03-cancel-amenity-btn');
            if (cancelBtn) cancelBtn.addEventListener('click', closeAmenityModal);

            var saveBtn = modalWrap.querySelector('#u03-save-amenity-btn');
            if (saveBtn) {
              saveBtn.addEventListener('click', function () {
                closeAmenityModal();
                RH.toast('Special accommodations noted for your booking!');
                RH.router.navigate('U04', { venueId: venue.id });
              });
            }

            modalWrap.addEventListener('click', function (e) {
              if (e.target === modalWrap) closeAmenityModal();
            });
          });
        }
      }

      root.innerHTML = getHtml();
      attachEvents();
    }
  });
})(window.RH = window.RH || {});
