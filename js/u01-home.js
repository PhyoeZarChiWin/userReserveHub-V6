/* ReserveHub — U01 · Top Page (Home)
   Polished, Elegant, Sophisticated, High-End Hospitality Design
*/
(function (RH) {
  'use strict';

  function countdownPaint(el) {
    if (!el) return;
    var now = new Date();
    var end = new Date(); end.setHours(23, 59, 59, 999);
    var diff = Math.max(0, end - now);
    var h = Math.floor(diff / 3600000), m = Math.floor(diff / 60000) % 60, s = Math.floor(diff / 1000) % 60;
    el.textContent =
      String(h).padStart(2, '0') + 'h : ' +
      String(m).padStart(2, '0') + 'm : ' +
      String(s).padStart(2, '0') + 's left';
  }

  /* Hero date dropdown — "Tonight (Aug 26)" labels, ISO values for U02 */
  function heroDateOptions() {
    var opts = [];
    for (var i = 0; i < 7; i++) {
      var day = new Date();
      day.setDate(day.getDate() + i);
      var iso = day.getFullYear() + '-' + String(day.getMonth() + 1).padStart(2, '0') + '-' + String(day.getDate()).padStart(2, '0');
      var label = i === 0 ? 'Tonight' : (i === 1 ? 'Tomorrow' : day.toLocaleDateString('en-US', { weekday: 'short' }));
      label += ' (' + day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ')';
      opts.push('<option value="' + iso + '"' + (i === 0 ? ' selected' : '') + '>' + label + '</option>');
    }
    return opts.join('');
  }

  RH.registerScreen('U01', {
    title: 'Discover & Reserve Fine Dining',
    render: function (root) {
      var store = RH.store;
      var venues = store.get('venues');
      var bookings = store.get('bookings');

      /* ---------------- markup ---------------- */
      root.innerHTML =
      '<div class="page u01-page">' +

        /* ===== HERO BILLBOARD ===== */
        '<section class="hero" id="u01-hero">' +
          '<div class="hero-inner">' +

            '<div class="hero-top-grid">' +
              '<div class="hero-intro">' +
                '<div class="hero-eyebrow"><span class="hero-sparkle-ico">' + RH.icon('utensils', 'icon-sm') + '</span><span>Instant Table Reservations</span></div>' +
                '<h1 class="hero-title">Reserve the Best <span class="hero-highlight">Restaurants</span></h1>' +
                '<p class="hero-desc">Discover top-rated dining spots, view real-time table availability, and secure your reservation instantly.</p>' +
                '<div class="hero-perks">' +
                  '<span class="hero-perk"><span class="perk-ico perk-zap">⚡</span><span>Instant Hold</span></span>' +
                  '<span class="hero-perk"><span class="perk-ico perk-card">💳</span><span>No Prepayment</span></span>' +
                  '<span class="hero-perk"><span class="perk-ico perk-award">🎖</span><span>Concierge Support</span></span>' +
                '</div>' +
              '</div>' +

              '<aside class="hero-hub" aria-label="Quick access hub">' +
                '<div class="hero-hub-grid">' +
                  '<button class="hero-hub-card card-hot-deals" data-hero-section="hot-deals">' +
                    '<span class="hero-hub-top"><span class="hero-hub-ico">🔥</span><span class="hero-hub-badge b-gold">38 Active</span></span>' +
                    '<span class="hero-hub-body"><b>Hot Deals</b><small>Dining offers &amp; discounts</small></span>' +
                  '</button>' +
                  '<button class="hero-hub-card is-featured card-most-reserved" data-hero-section="popular">' +
                    '<span class="hero-hub-top"><span class="hero-hub-ico">⭐</span><span class="hero-hub-badge b-green">Popular</span></span>' +
                    '<span class="hero-hub-body"><b>Most Reserved</b><small>Tonight’s top booked tables</small></span>' +
                  '</button>' +
                  '<button class="hero-hub-card card-dining-events" data-hero-section="events">' +
                    '<span class="hero-hub-top"><span class="hero-hub-ico">🎉</span><span class="hero-hub-badge b-purple">8 Events</span></span>' +
                    '<span class="hero-hub-body"><b>Upcoming Events</b><small>Tastings &amp; curated nights</small></span>' +
                  '</button>' +
                  '<button class="hero-hub-card card-chef-picks" data-hero-section="chef-picks">' +
                    '<span class="hero-hub-top"><span class="hero-hub-ico">👨‍🍳</span><span class="hero-hub-badge b-heritage">Heritage</span></span>' +
                    '<span class="hero-hub-body"><b>Chef Picks</b><small>Hand-selected dining</small></span>' +
                  '</button>' +
                '</div>' +
              '</aside>' +
            '</div>' +

            '<div class="hero-concierge">' +
              '<form class="hero-searchbar concierge-search" id="hero-search" aria-label="Find a table">' +
              '<div class="hero-bar-field">' +
                '<label for="hero-location"><span class="bar-field-ico">📍</span><span>LOCATION</span></label>' +
                '<div class="hero-select-wrap">' +
                  '<select id="hero-location" class="hero-bar-control">' +
                    '<option value="Inya Lake & Bahan (Yangon)" selected>Inya Lake &amp; Bahan (Yangon)</option>' +
                    '<option value="Yangon (Downtown & Waterfront)">Yangon (Downtown &amp; Waterfront)</option>' +
                    '<option value="Mandalay (Palace & Heritage)">Mandalay (Palace &amp; Heritage)</option>' +
                    '<option value="All Locations">All Locations (Myanmar)</option>' +
                  '</select>' +
                  '<span class="hero-select-chevron">⌵</span>' +
                '</div>' +
              '</div>' +
              '<div class="hero-bar-field">' +
                '<label for="hero-cuisine"><span class="bar-field-ico">🍴</span><span>CUISINE &amp; STYLE</span></label>' +
                '<div class="hero-select-wrap">' +
                  '<select id="hero-cuisine" class="hero-bar-control">' +
                    '<option value="" selected>All Cuisines &amp; Styles</option>' +
                    '<option value="Restaurants">Restaurants</option>' +
                    '<option value="Japanese">Japanese</option>' +
                    '<option value="Myanmar">Myanmar</option>' +
                    '<option value="Italian">Italian</option>' +
                    '<option value="European">European</option>' +
                  '</select>' +
                  '<span class="hero-select-chevron">⌵</span>' +
                '</div>' +
              '</div>' +
              '<div class="hero-bar-field">' +
                '<label for="hero-date"><span class="bar-field-ico">📅</span><span>DATE</span></label>' +
                '<div class="hero-select-wrap">' +
                  '<select id="hero-date" class="hero-bar-control">' + heroDateOptions() + '</select>' +
                  '<span class="hero-select-chevron">⌵</span>' +
                '</div>' +
              '</div>' +
              '<div class="hero-bar-field">' +
                '<label for="hero-guests"><span class="bar-field-ico">👥</span><span>GUESTS</span></label>' +
                '<div class="hero-select-wrap">' +
                  '<select id="hero-guests" class="hero-bar-control">' +
                    '<option value="1 Guest">1 Guest (Table)</option>' +
                    '<option value="2 Guests" selected>2 Guests (Table)</option>' +
                    '<option value="3 Guests">3 Guests (Table)</option>' +
                    '<option value="4 Guests">4 Guests (Table)</option>' +
                    '<option value="6 Guests">6 Guests (Table)</option>' +
                    '<option value="8+ Guests">8+ Guests (Table)</option>' +
                  '</select>' +
                  '<span class="hero-select-chevron">⌵</span>' +
                '</div>' +
              '</div>' +
               '<button class="hero-bar-submit" type="submit">' + RH.icon('search', 'icon-sm') + '<span>Search Tables</span></button>' +
            '</form>' +
            '</div>' +

          '</div>' +

          '<div class="hero-curve" aria-hidden="true">' +
            '<svg viewBox="0 0 1440 70" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
              '<path d="M0,70 L0,38 C360,2 1080,2 1440,38 L1440,70 Z" fill="var(--bg-page)"></path>' +
            '</svg>' +
          '</div>' +

        '</section>' +

        /* ===== LOGIN CTA (shown when not logged in) ===== */
        (!store.get('isLoggedIn') && !store.get('loginCtaDismissed') ?
          '<section class="login-cta-banner" style="position:relative;background:linear-gradient(135deg,#7A1F2B 0%,#5C141E 100%);color:#fff;padding:24px 20px;margin:0 auto;max-width:960px;border-radius:16px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">' +
            '<button type="button" class="login-cta-close" data-login-cta-close aria-label="Dismiss sign-in prompt" style="position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:50%;border:none;background:rgba(255,255,255,.18);color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:background .15s;">' + RH.icon('x', 'icon-sm') + '</button>' +
            '<div style="display:flex;align-items:center;gap:14px;min-width:0;padding-right:28px;">' +
              '<span style="font-size:36px;">🔐</span>' +
              '<div style="min-width:0;">' +
                '<h3 style="margin:0;font-size:18px;font-weight:700;color:#fff;">Sign in to unlock exclusive perks</h3>' +
                '<p style="margin:4px 0 0;font-size:13px;color:rgba(255,255,255,.8);">VIP concierge tables, instant booking, personalized recommendations & more.</p>' +
              '</div>' +
            '</div>' +
            '<button class="btn btn-gold" data-nav="U10" style="white-space:nowrap;">' + RH.icon('log-in', 'icon-sm') + '<span>Sign In</span></button>' +
          '</section>'
        : '') +

        /* ===== CHEF SIGNATURE DISHES ===== */
        '<section class="chef-dishes-section" id="chef-picks">' +
          '<div class="chef-dishes-head">' +
            '<div class="chef-dishes-head-info">' +
              '<h2 class="chef-dishes-title">' +
                RH.icon('chef-hat', 'icon-md') +
                '<span>Chef Signature Dishes</span>' +
              '</h2>' +
            '</div>' +
            '<div class="chef-dishes-head-aside">' +
              '<button class="link-arrow chef-explore-link" data-nav="U02" style="white-space:nowrap;">Explore tasting menus ' + RH.icon('chevron-right', 'icon-sm') + '</button>' +
              '<div class="chef-dishes-arrows">' +
                '<button class="scroll-arrow" data-scroll-left="#dish-row" aria-label="Scroll dishes left">' + RH.icon('chevron-left', 'icon-sm') + '</button>' +
                '<button class="scroll-arrow" data-scroll-right="#dish-row" aria-label="Scroll dishes right">' + RH.icon('chevron-right', 'icon-sm') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="hscroll chef-dishes-scroll" id="dish-row"></div>' +
        '</section>' +

        /* ===== MYANMAR SPECIALTIES ===== */
        '<section class="mm-section">' +
          '<div class="section-head u-wrap" style="align-items:flex-start;">' +
            '<div>' +
              '<h2 class="section-title" style="display:flex;align-items:center;gap:10px;"><span style="font-size:26px;">🍲</span>Authentic Myanmar Food &amp; Cuisines</h2>' +
            '</div>' +
            '<button class="link-arrow" id="mm-see-all" style="white-space:nowrap;">See all Myanmar venues ' + RH.icon('chevron-right') + '</button>' +
          '</div>' +
          '<div class="hscroll" id="mm-tabs" style="padding:16px 0 14px;"></div>' +
          '<h3 class="mm-subcat" id="mm-subcat"></h3>' +
          '<div class="mm-menu-grid" id="mm-list"></div>' +
        '</section>' +

        /* ===== POPULAR RESERVATIONS ===== */
        '<section class="stack" id="popular" style="gap:16px;">' +
          '<div class="section-head">' +
            '<div>' +
              '<h2 class="section-title black">Popular Reservations</h2>' +
            '</div>' +
            '<button class="link-arrow" data-nav="U02">Explore all venues ' + RH.icon('chevron-right') + '</button>' +
          '</div>' +
          '<div class="grid-auto" id="popular-grid"></div>' +
        '</section>' +

        /* ===== HOT DEALS ===== */
        '<section class="stack" id="hot-deals" style="gap:14px;">' +
          '<div class="section-head u-wrap">' +
            '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
              '<div>' +
                '<h2 class="section-title black" style="display:inline-flex;align-items:center;gap:8px;"><span style="font-size:22px;">🔥</span> Hot Deals &amp; Promotions</h2>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<button class="link-arrow" data-nav="U02">Explore all ' + RH.icon('chevron-right', 'icon-sm') + '</button>' +
            '</div>' +
          '</div>' +
          '<div id="deals-wrap">' +
            '<div>' +
              '<div class="card card-hover deal-feature" id="featured-deal">' +
                '<div class="deal-banner">' +
                  '<img src="' + RH.IMAGES.lopera + '" alt="La Bella Vista Lunch Special">' +
                  '<span class="deal-hot">' + RH.icon('flame', 'icon-sm', { filled: true }) + 'HOT PRIVILEGE • 20% OFF</span>' +
                  '<span class="deal-rating">★ 4.8</span>' +
                  '<div class="deal-banner-content">' +
                    '<small class="deal-banner-sub">Italian Fine Dining • Downtown Yangon</small>' +
                    '<h3 class="deal-banner-title">La Bella Vista Italian Trattoria</h3>' +
                  '</div>' +
                '</div>' +
                '<div class="deal-body">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
                    '<h4 class="deal-offer-title">20% Off Weekday Lunch Reservations</h4>' +
                    '<span class="deal-countdown-badge">' +
                      RH.icon('timer', 'icon-sm') + '<strong id="deal-countdown" style="font-variant-numeric:tabular-nums;margin-left:4px;">08h : 42m : 32s left</strong>' +
                    '</span>' +
                  '</div>' +
                  '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                    '<span class="warn-chip">Weekdays 11:30 AM – 02:30 PM</span>' +
                  '</div>' +
                  '<p class="deal-offer-desc clamp1">Includes complimentary artisanal rosemary focaccia, truffle dipping oil &amp; Italian espresso.</p>' +
                  '<div class="deal-action-row">' +
                    '<button class="promo-code-btn" id="copy-lunch20" title="Click to copy voucher code">Code: <strong>LUNCH20</strong>' + RH.icon('copy', 'icon-sm') + '</button>' +
                    '<button class="btn btn-primary btn-sm deal-claim-btn" id="claim-lunch20">Claim Privilege ' + RH.icon('arrow-right', 'icon-sm') + '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="stack" style="gap:12px;" id="mini-deals"></div>' +
          '</div>' +
        '</section>' +

        /* ===== UPCOMING EVENTS ===== */
        '<section class="stack" id="events" style="gap:12px;">' +
          '<div class="section-head u-wrap">' +
            '<div>' +
              '<h2 class="section-title black" style="display:inline-flex;align-items:center;gap:8px;">' +
                RH.icon('sparkles', 'icon-sm') + ' Upcoming Events' +
              '</h2>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:6px;">' +
              '<button class="scroll-arrow" id="event-prev" aria-label="Previous event">' + RH.icon('chevron-left', 'icon-sm') + '</button>' +
              '<button class="scroll-arrow" id="event-next" aria-label="Next event">' + RH.icon('chevron-right', 'icon-sm') + '</button>' +
              '<button class="link-arrow" data-nav="U02">Explore all ' + RH.icon('chevron-right', 'icon-sm') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="event-banner" id="event-banner"></div>' +
        '</section>' +

        /* ===== VERIFIED REVIEWS ===== */
        '<section class="card pad verified-reviews-card">' +
          '<div class="section-head u-wrap" style="border-bottom:1px solid rgba(212,163,115,.22);padding-bottom:12px;margin-bottom:14px;">' +
            '<div>' +
              '<h2 class="section-title black" style="display:flex;align-items:center;gap:10px;">Verified Diner Reviews' +
                '<span class="rating-pill">' + RH.icon('star') + '4.9 / 5.0</span></h2>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:8px;align-self:flex-start;">' +
              '<button class="btn btn-primary btn-sm" id="write-review">' + RH.icon('sparkles', 'icon-sm') + 'Write Review</button>' +
              '<button class="scroll-arrow" data-scroll-left="#review-row" style="background:#fff;" aria-label="Scroll reviews left">' + RH.icon('chevron-left', 'icon-sm') + '</button>' +
              '<button class="scroll-arrow" data-scroll-right="#review-row" style="background:#fff;" aria-label="Scroll reviews right">' + RH.icon('chevron-right', 'icon-sm') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="hscroll" id="review-row" style="gap:14px;padding-bottom:4px;"></div>' +
        '</section>' +

        /* ===== UPCOMING BOOKINGS PREVIEW ===== */
        '<section class="stack" style="gap:16px;' + (bookings.some(function (b) { return b.status === 'Confirmed' || b.status === 'Pending'; }) ? '' : 'display:none;') + '" id="upcoming-section">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title black">Your Upcoming Reservations</h2>' +
            '</div>' +
            '<button class="link-arrow" data-nav="U08">View all bookings ' + RH.icon('chevron-right') + '</button>' +
          '</div>' +
          '<div class="stack" style="gap:10px;" id="upcoming-list"></div>' +
        '</section>' +

      '</div>';

      /* ---------------- dynamic fragments ---------------- */

      /* Dishes ribbon */
      document.getElementById('dish-row').innerHTML = RH.DISHES.map(function (d) {
        var iconHtml = '';
        if (d.socialIcon === 'crown') {
          iconHtml = RH.icon('crown', 'icon-xs', { filled: true });
        } else if (d.socialIcon === 'flame') {
          iconHtml = RH.icon('flame', 'icon-xs', { filled: true });
        } else if (d.socialIcon === 'star') {
          iconHtml = RH.icon('star', 'icon-xs', { filled: true });
        } else if (d.socialIcon === 'trending-up') {
          iconHtml = RH.icon('trending-up', 'icon-xs');
        } else {
          iconHtml = RH.icon('sparkles', 'icon-xs');
        }

        return (
          '<article class="dish-card" data-dish-id="' + d.id + '" data-venue-id="' + (d.venueId || '') + '" data-cuisine="' + (d.cuisineFilter || '') + '" tabindex="0" role="button" aria-label="' + d.name + ' at ' + d.restaurant + '">' +
            '<div class="dish-hero-media">' +
              '<img src="' + d.image + '" alt="' + d.name + '" loading="lazy" class="dish-hero-img" />' +
              '<div class="dish-hero-gradient"></div>' +
              '<div class="dish-social-pill pill-' + d.socialColor + '">' +
                iconHtml +
                '<span>' + d.socialProof + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="dish-card-body">' +
              '<div class="dish-info-group">' +
                '<h3 class="dish-title">' + d.name + '</h3>' +
                '<p class="dish-restaurant-name">' + d.restaurant + '</p>' +
              '</div>' +
              '<div class="dish-footer-row">' +
                '<span class="dish-price-amount">' + d.price + '</span>' +
                '<button class="dish-reserve-cta" type="button" data-reserve-dish="' + (d.venueId || '') + '" title="Reserve table at ' + d.restaurant + '">' +
                  '<span>Reserve</span>' +
                  RH.icon('arrow-right', 'icon-xs') +
                '</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      /* Myanmar specialties */
      var mmCat = 'salads';
      function paintMmTabs() {
        document.getElementById('mm-tabs').innerHTML = RH.MM_CATEGORIES.map(function (c) {
          return '<button class="chip' + (mmCat === c.id ? ' is-active' : '') + '" data-mm-tab="' + c.id + '"><span>' + c.icon + '</span>' + c.name + '</button>';
        }).join('');
      }
      function paintMmList() {
        var items = RH.MM_MENU[mmCat] || [];
        var cat = RH.MM_CATEGORIES.filter(function (c) { return c.id === mmCat; })[0];
        document.getElementById('mm-subcat').textContent = (cat ? cat.name : '') + ' Specialties';
        document.getElementById('mm-list').innerHTML = items.map(function (item) {
          var v = RH.utils.findVenue(item.venueId);
          return (
            '<article class="mm-item">' +
              '<div class="mm-thumb"><img src="' + item.image + '" alt="' + item.name + '" loading="lazy">' +
                (item.popular ? '<span class="mm-popular">Chef Pick</span>' : '') + '</div>' +
              '<div class="mm-body">' +
                '<h4 class="mm-title">' + item.name + '</h4>' +
                '<p class="mm-desc">' + item.description + '</p>' +
                '<div class="mm-foot">' +
                  '<strong class="mm-price">' + item.price + '</strong>' +
                  '<button class="mm-view-btn" data-open-venue="' + (v ? v.id : '') + '"' + (v ? '' : ' disabled') + '><span>View</span><span class="mm-btn-word">&nbsp;Restaurant</span> ' + RH.icon('chevron-right', 'icon-sm') + '</button>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');
      }
      paintMmTabs(); paintMmList();

      /* Popular reservations */
      document.getElementById('popular-grid').innerHTML = venues.slice(0, 4).map(function (v) {
        return RH.venueCard(v, { priceLabel: 'Starting from' });
      }).join('');

      /* Mini deals */
      var MINI_DEALS = [
        {
          tagText: 'Happy Hour Privileges',
          tagIcon: '🍸',
          tagBg: '#F0FDF4',
          tagColor: '#15803D',
          tagBorder: '#DCFCE7',
          restaurant: 'Thai Bistro & Lounge',
          cuisine: 'Thai & Cocktails',
          location: 'Kandawgyi Lake',
          rating: '4.7',
          timeBadge: 'Daily 4 - 7 PM',
          offer: '1-for-1 Signature Cocktails & Botanic Tapas',
          image: RH.IMAGES.rangoon,
          match: 'golden-mandalay'
        },
        {
          tagText: 'Birthday Privilege',
          tagIcon: '🎂',
          tagBg: '#FFF1F2',
          tagColor: '#BE123C',
          tagBorder: '#FFE4E6',
          restaurant: 'Sky Lounge 360',
          cuisine: 'Rooftop & Bar',
          location: 'Skyline Tower',
          rating: '4.9',
          timeBadge: 'All Week',
          offer: 'Complimentary Moët Champagne & Dessert Card',
          image: RH.IMAGES.rooftop,
          match: 'rooftop-yangon'
        },
        {
          tagText: 'Weekend BBQ Tasting',
          tagIcon: '🔥',
          tagBg: '#FFF7ED',
          tagColor: '#C2410C',
          tagBorder: '#FFEDD5',
          restaurant: 'BBQ Nights Smokehouse',
          cuisine: 'Grill & Smoke',
          location: 'Inya Lake',
          rating: '4.8',
          timeBadge: 'Fri - Sun',
          offer: 'Family Wagyu Combo Discount & Craft Pitcher',
          image: RH.IMAGES.padonmar,
          match: 'lakeview-terrace'
        }
      ];
      document.getElementById('mini-deals').innerHTML = MINI_DEALS.map(function (d, i) {
        return (
          '<div class="mini-deal" data-mini-deal="' + i + '">' +
            '<div class="thumb">' +
              '<img src="' + d.image + '" alt="' + d.restaurant + '">' +
              '<span class="rating">★ ' + d.rating + '</span>' +
            '</div>' +
            '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;">' +
              '<div style="display:flex;justify-content:space-between;gap:6px;align-items:center;">' +
                '<span class="mini-deal-tag" style="background:' + d.tagBg + ';color:' + d.tagColor + ';border:1px solid ' + d.tagBorder + ';">' +
                  '<span>' + d.tagIcon + '</span> ' + d.tagText +
                '</span>' +
                '<span class="micro mini-deal-time">' + d.timeBadge + '</span>' +
              '</div>' +
              '<h4 class="mini-deal-name truncate">' + d.restaurant + '</h4>' +
              '<p class="mini-deal-offer truncate">' + d.offer + '</p>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px;">' +
                '<span class="micro mini-deal-meta truncate">' + d.cuisine + ' • ' + d.location + '</span>' +
                '<span class="claim-chip">Claim ' + RH.icon('chevron-right', 'icon-sm') + '</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
      root._miniDeals = MINI_DEALS;

      /* Events slideshow */
      var evtIdx = 0;
      var EVENTS = RH.EVENTS;
      function paintEvent() {
        var e = EVENTS[evtIdx];
        var v = RH.utils.findVenue(e.venueId);
        document.getElementById('event-banner').innerHTML =
          '<div class="event-bg"><img src="' + e.image + '" alt="' + e.title + '" loading="lazy"></div>' +
          '<div class="event-overlay"></div>' +
          '<div class="event-shell">' +
            '<div class="event-content">' +
              '<div class="event-header-row">' +
                '<div class="event-eyebrows">' +
                  '<span class="eb-white">' + e.badge + '</span>' +
                  '<span class="eb-dark">' + RH.icon('sparkles', 'icon-sm') + e.category + '</span>' +
                  '<span class="eb-gold">' + e.spotsLeft + ' seats left</span>' +
                '</div>' +
                '<div class="event-dots-inline">' +
                  EVENTS.map(function (_, i) {
                    return '<button class="dot' + (i === evtIdx ? ' is-active' : '') + '" data-event-dot="' + i + '" aria-label="Go to event ' + (i + 1) + '"></button>';
                  }).join('') +
                '</div>' +
              '</div>' +
              '<div class="event-copy">' +
                '<h3 class="event-title">' + e.title + '</h3>' +
                '<p class="event-description truncate">' + e.description + '</p>' +
              '</div>' +
              '<div class="event-footer">' +
                '<div class="event-details">' +
                  '<span class="event-meta">' + RH.icon('calendar', 'icon-sm') + '<span>' + e.date + ' · ' + e.time + '</span></span>' +
                  '<span class="event-meta event-host" data-event-photo="' + (v ? v.id : '') + '" role="button" tabindex="0">' + RH.icon('map-pin', 'icon-sm') + '<span class="truncate">' + e.venueName + '</span></span>' +
                '</div>' +
                '<div class="event-action">' +
                  '<span class="event-price"><span>' + e.pricePerPerson + '</span></span>' +
                  '<button class="btn btn-gold btn-sm event-reserve-btn" data-event-reserve="' + e.venueId + '"><span>Reserve Spot</span> ' + RH.icon('arrow-right', 'icon-sm') + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';
      }
      paintEvent();
      var evtTimer = setInterval(function () { evtIdx = (evtIdx + 1) % EVENTS.length; paintEvent(); }, 5000);
      RH.router.onCleanup(function () { clearInterval(evtTimer); });

      /* Reviews */
      var reviews = RH.FEATURED_REVIEWS.slice();
      var liked = {};
      var expanded = {};
      var EXP_TAGS = ['Anniversary Dinner', 'Business Dinner', 'Family Gathering', 'Omakase Experience', 'Romantic Dinner'];
      function expTag(occasion) {
        var o = (occasion || '').toLowerCase();
        if (o.indexOf('anniversary') !== -1) return 'Anniversary Dinner';
        if (o.indexOf('board') !== -1 || o.indexOf('business') !== -1) return 'Business Dinner';
        if (o.indexOf('family') !== -1) return 'Family Gathering';
        if (o.indexOf('omakase') !== -1) return 'Omakase Experience';
        if (o.indexOf('romantic') !== -1 || o.indexOf('sunset') !== -1 || o.indexOf('cocktail') !== -1) return 'Romantic Dinner';
        for (var i = 0; i < EXP_TAGS.length; i++) {
          if (o.indexOf(EXP_TAGS[i].toLowerCase()) !== -1) return EXP_TAGS[i];
        }
        return occasion || 'Dining Experience';
      }
      function paintReviews() {
        var row = document.getElementById('review-row');
        row.innerHTML = reviews.map(function (r) {
          var isLiked = !!liked[r.id];
          var count = r.helpfulCount + (isLiked ? 1 : 0);
          var isExp = !!expanded[r.id];
          return (
            '<article class="review-card">' +
              /* 1 · Reviewer */
              '<div class="review-head">' +
                '<div class="review-user">' +
                  '<img class="review-avatar" src="' + r.avatar + '" alt="' + r.customerName + '">' +
                  '<div style="min-width:0;"><strong class="tiny clamp1" style="display:block;">' + r.customerName + '</strong>' +
                  '<small class="micro t-faint clamp1" style="display:block;">' + (r.customerRole || r.visitedDate) + '</small></div>' +
                '</div>' +
              '</div>' +
              /* 2 · Experience Tag · 3 · Rating */
              '<div class="review-meta-row">' +
                '<span class="exp-tag">' + RH.icon('sparkles', 'icon-xs') + '<span>' + expTag(r.occasion) + '</span></span>' +
                '<span class="rating-pill">' + RH.icon('star') + r.rating + '.0</span>' +
              '</div>' +
              /* 4 · Review Summary (max 2 lines + Read more) */
              '<p class="review-text clamp2' + (isExp ? ' is-expanded' : '') + '" id="rt-' + r.id + '">“' + r.reviewText + '”</p>' +
              '<button class="review-readmore" type="button" id="rm-' + r.id + '" data-readmore="' + r.id + '" hidden>' + (isExp ? 'Show less' : 'Read more') + '</button>' +
              /* 5 · Must-Try Recommendation (primary element) */
              (r.recommendedDish ?
                '<div class="review-musttry">' +
                  '<span class="musttry-label">' + RH.icon('utensils', 'icon-xs') + 'Chef Must-Try Dish</span>' +
                  '<span class="musttry-dish">' + r.recommendedDish + '</span>' +
                '</div>' : '') +
              /* 6 · Restaurant Name */
              '<div class="review-foot">' +
                '<button class="edit-link clamp1" data-review-venue="' + (r.venueId || '') + '" style="text-align:left;">' + r.restaurantName + '</button>' +
                '<button class="helpful-btn' + (isLiked ? ' is-liked' : '') + '" data-like="' + r.id + '">' +
                  RH.icon('thumbs-up', 'icon-sm') + '<span>Helpful ' + count + '</span></button>' +
              '</div>' +
            '</article>'
          );
        }).join('');

        /* Reveal "Read more" only when the 2-line clamp actually hides text */
        row.querySelectorAll('.review-text').forEach(function (p) {
          var btn = document.getElementById('rm-' + p.id.replace('rt-', ''));
          if (btn) btn.hidden = !(p.scrollHeight > p.clientHeight + 2);
        });
      }
      paintReviews();

      /* Upcoming bookings preview */
      var upcoming = bookings.filter(function (b) { return b.status === 'Confirmed' || b.status === 'Pending'; }).slice(0, 3);
      document.getElementById('upcoming-list').innerHTML = upcoming.map(function (b) {
        return (
          '<div class="upcoming-row" data-nav="U08">' +
            '<div style="display:flex;align-items:center;gap:14px;min-width:0;">' +
              '<span class="upcoming-ico">' + RH.icon('calendar', 'icon-lg') + '</span>' +
              '<div style="min-width:0;"><strong class="small clamp1" style="display:block;">' + b.venueName + '</strong>' +
              '<p class="tiny t-muted truncate" style="margin-top:2px;">' + b.date + ' · ' + b.time + ' · ' + b.guests + ' guests</p></div>' +
            '</div>' +
            '<span class="status-pill ' + (b.status === 'Confirmed' ? 'st-confirmed' : 'st-pending') + '">' + b.status + '</span>' +
          '</div>'
        );
      }).join('');

      /* ---------------- bindings ---------------- */

      /* Login CTA dismiss */
      var loginCtaClose = root.querySelector('[data-login-cta-close]');
      if (loginCtaClose) {
        loginCtaClose.addEventListener('click', function () {
          RH.store.patch({ loginCtaDismissed: true });
          var banner = root.querySelector('.login-cta-banner');
          if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
        });
      }

      /* Hero search → U02 with the selected search context */
      document.getElementById('hero-search').addEventListener('submit', function (e) {
        e.preventDefault();
        RH.store.patch({
          searchQuery: document.getElementById('hero-cuisine').value,
          selectedCategory: 'All',
          heroLocation: document.getElementById('hero-location').value,
          heroDate: document.getElementById('hero-date').value,
          heroGuests: document.getElementById('hero-guests').value
        });
        RH.router.navigate('U02');
      });

      document.querySelectorAll('[data-hero-section]').forEach(function (card) {
        card.addEventListener('click', function () {
          var section = document.getElementById(card.getAttribute('data-hero-section'));
          if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      /* Dish cards + cuisines → U03 (venue reservation) or U02 (explore) */
      var dishRow = document.getElementById('dish-row');
      if (dishRow) {
        dishRow.addEventListener('click', function (e) {
          var cuisineBadge = e.target.closest('[data-filter-cuisine]');
          if (cuisineBadge) {
            e.stopPropagation();
            RH.goExplore('Restaurants', cuisineBadge.getAttribute('data-filter-cuisine'));
            return;
          }

          var card = e.target.closest('.dish-card');
          if (!card) return;
          var venueId = card.getAttribute('data-venue-id');
          var cuisine = card.getAttribute('data-cuisine');
          if (venueId && RH.utils.findVenue(venueId)) {
            RH.openVenue(venueId, 'U03');
          } else {
            RH.goExplore('Restaurants', cuisine);
          }
        });

        dishRow.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            var card = e.target.closest('.dish-card');
            if (card) {
              e.preventDefault();
              card.click();
            }
          }
        });
      }

      /* Myanmar interactions */
      document.getElementById('mm-tabs').addEventListener('click', function (e) {
        var t = e.target.closest('[data-mm-tab]');
        if (!t) return;
        mmCat = t.getAttribute('data-mm-tab');
        paintMmTabs(); paintMmList();
      });
      document.getElementById('mm-see-all').addEventListener('click', function () {
        RH.goExplore('Restaurants', 'Myanmar');
      });

      /* Deals */
      var lakeviewDeal = function () { RH.openVenue('lakeview-terrace', 'U03'); };
      document.getElementById('featured-deal').addEventListener('click', lakeviewDeal);
      document.getElementById('claim-lunch20').addEventListener('click', function (e) {
        e.stopPropagation(); lakeviewDeal();
      });
      document.getElementById('copy-lunch20').addEventListener('click', function (e) {
        e.stopPropagation();
        if (navigator.clipboard) navigator.clipboard.writeText('LUNCH20');
        this.classList.add('copied');
        this.innerHTML = RH.icon('check', 'icon-sm') + ' Copied!';
        var self = this;
        setTimeout(function () {
          self.classList.remove('copied');
          self.innerHTML = 'Code: <strong>LUNCH20</strong>' + RH.icon('copy', 'icon-sm');
        }, 2500);
      });
      document.getElementById('mini-deals').addEventListener('click', function (e) {
        var card = e.target.closest('[data-mini-deal]');
        if (!card) return;
        var deal = root._miniDeals[Number(card.getAttribute('data-mini-deal'))];
        RH.openVenue(deal.match, 'U03');
      });

      /* Events */
      document.getElementById('event-prev').addEventListener('click', function () { evtIdx = (evtIdx - 1 + EVENTS.length) % EVENTS.length; paintEvent(); });
      document.getElementById('event-next').addEventListener('click', function () { evtIdx = (evtIdx + 1) % EVENTS.length; paintEvent(); });
      document.getElementById('event-banner').addEventListener('click', function (e) {
        var dot = e.target.closest('[data-event-dot]');
        if (dot) { evtIdx = Number(dot.getAttribute('data-event-dot')); paintEvent(); return; }
        var res = e.target.closest('[data-event-reserve]');
        if (res) {
          var vid = res.getAttribute('data-event-reserve');
          if (RH.utils.findVenue(vid)) RH.openVenue(vid, 'U03'); else RH.router.navigate('U02');
          return;
        }
        if (e.target.closest('[data-event-photo]')) {
          var pid = e.target.closest('[data-event-photo]').getAttribute('data-event-photo');
          if (pid && RH.utils.findVenue(pid)) RH.openVenue(pid, 'U03'); else RH.router.navigate('U02');
        }
      });

      /* Reviews interactions */
      document.getElementById('review-row').addEventListener('click', function (e) {
        var rm = e.target.closest('[data-readmore]');
        if (rm) {
          var id = rm.getAttribute('data-readmore');
          expanded[id] = !expanded[id];
          var p = document.getElementById('rt-' + id);
          if (p) p.classList.toggle('is-expanded', expanded[id]);
          rm.textContent = expanded[id] ? 'Show less' : 'Read more';
          return;
        }
        var like = e.target.closest('[data-like]');
        if (like) {
          var id2 = like.getAttribute('data-like');
          liked[id2] = !liked[id2];
          paintReviews();
          return;
        }
        var rv = e.target.closest('[data-review-venue]');
        if (rv) {
          var vid = rv.getAttribute('data-review-venue');
          if (vid && RH.utils.findVenue(vid)) RH.openVenue(vid, 'U03'); else RH.router.navigate('U02');
        }
      });

      document.getElementById('write-review').addEventListener('click', function () {
        var opts = venues.map(function (v) { return '<option>' + v.name + '</option>'; }).join('');
        var occOpts = ['Romantic Dinner', 'Anniversary Celebration', 'Executive Board Dinner', 'Chef Omakase Experience', 'Family Gathering', 'Birthday Party']
          .map(function (o) { return '<option>' + o + '</option>'; }).join('');
        RH.openModal(
          '<div class="modal-head"><div style="display:flex;align-items:center;gap:10px;">' +
            '<span class="upcoming-ico">' + RH.icon('sparkles', 'icon-lg') + '</span>' +
            '<div><h3>Share Your Dining Experience</h3><p class="tiny t-muted">Your review appears on this page once your reservation is verified.</p></div></div>' +
            '<button class="modal-close" data-modal-close>' + RH.icon('x', 'icon-lg') + '</button></div>' +
          '<form class="modal-body review-modal-form" id="review-form">' +
            '<div class="field"><label>Display Name</label><input class="input" id="rv-name" required placeholder="e.g., Daw May Thant"></div>' +
            '<div class="filter-grid review-field-group" style="gap:12px;">' +
              '<div class="field"><label>Restaurant</label><select class="select" id="rv-rest">' + opts + '</select></div>' +
              '<div class="field"><label>Overall Rating</label><select class="select" id="rv-rating">' +
                '<option value="5">5.0 ★ (Exceptional)</option><option value="4">4.0 ★ (Very Good)</option><option value="3">3.0 ★ (Average)</option></select></div>' +
            '</div>' +
            '<div class="filter-grid review-field-group" style="gap:12px;">' +
              '<div class="field"><label>Occasion</label><select class="select" id="rv-occ">' + occOpts + '</select></div>' +
              '<div class="field"><label>Dish You Recommend <small class="t-muted">(optional)</small></label><input class="input" id="rv-dish" placeholder="e.g., Truffle Wagyu Nigiri"></div>' +
            '</div>' +
            '<div class="field"><label>Your Review</label>' +
            '<textarea class="textarea" id="rv-text" rows="3" required placeholder="Tell us about the atmosphere, service, and dishes..."></textarea></div>' +
            '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-modal-close>Cancel</button>' +
            '<button type="submit" class="btn btn-primary">Post Review ' + RH.icon('arrow-right', 'icon-sm') + '</button></div>' +
          '</form>',
          { wide: true }
        );
        document.getElementById('review-form').addEventListener('submit', function (ev) {
          ev.preventDefault();
          var name = document.getElementById('rv-name').value.trim();
          var text = document.getElementById('rv-text').value.trim();
          if (!name || !text) return;
          reviews.unshift({
            id: 'rev-user-' + Date.now(),
            customerName: name,
            avatar: RH.avatarSvg(name.charAt(0).toUpperCase(), '#7A1F2B'),
            rating: Number(document.getElementById('rv-rating').value),
            occasion: document.getElementById('rv-occ').value,
            recommendedDish: document.getElementById('rv-dish').value.trim(),
            reviewText: text,
            restaurantName: document.getElementById('rv-rest').value,
            venueId: null,
            visitedDate: 'Verified Dine · Just now',
            helpfulCount: 0
          });
          RH.closeActiveModal();
          paintReviews();
          RH.toast('Thank you! Your verified dining review has been posted.');
        });
      });

      /* Countdown ticker */
      var cdEl = document.getElementById('deal-countdown');
      countdownPaint(cdEl);
      var cdTimer = setInterval(function () { countdownPaint(cdEl); }, 1000);
      RH.router.onCleanup(function () { clearInterval(cdTimer); });
    }
  });
})(window.RH = window.RH || {});
