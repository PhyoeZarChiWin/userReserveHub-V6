/* ReserveHub — shared chrome: navbar, bottom tabs, footer, venue card */
(function (RH) {
  'use strict';

  /* ---------------- Venue card (U01 popular + U02 results) ---------------- */
  RH.venueCard = function (v, opts) {
    opts = opts || {};
    var fav = RH.store.get('favorites').indexOf(v.id) !== -1;
    var slots = (opts.showDistance ? '<span class="vc-dist">' + RH.icon('map-pin', 'icon-sm') + v.distanceKm + ' km away</span>' : '');
    var maxSlots = 2;
    var slotChips = v.slots.slice(0, maxSlots).map(function (s) {
      return '<span class="slot-chip">' + RH.icon('clock', 'icon-sm') + s + '</span>';
    }).join('');
    var extraSlots = !opts.showDistance && v.slots.length > maxSlots
      ? '<span class="badge" style="letter-spacing:0;background:rgba(122,31,43,0.08);color:var(--burgundy);border:1px solid rgba(122,31,43,0.18);font-weight:700;">+' + (v.slots.length - maxSlots) + '</span>' : '';
    return (
      '<article class="venue-card card-hover">' +
        '<div class="vc-media">' +
          '<img src="' + v.image + '" alt="' + v.name + '" loading="lazy" data-img-fallback="' + v.name + '">' +
          '<span class="vc-cat">' + v.category + '</span>' + slots +
          '<button class="vc-fav' + (fav ? ' is-fav' : '') + '" data-fav="' + v.id + '" aria-label="Toggle favorite for ' + v.name + '">' +
            RH.icon('heart', 'icon', { filled: fav }) +
          '</button>' +
        '</div>' +
        '<div class="vc-body">' +
          '<div>' +
            '<h3 class="clamp1"><a class="vc-title" href="#/U03" data-open-venue="' + v.id + '">' + v.name + '</a></h3>' +
            '<p style="display:flex;align-items:center;gap:6px;margin-top:6px;font-size:12px;color:#64748b;">' +
              '<span class="rating-pill">' + RH.icon('star') + v.rating + '</span>' +
              '<span>· ' + v.reviewsCount + ' reviews</span>' +
            '</p>' +
            (opts.showLocation !== false
              ? '<p class="vc-meta clamp1" style="margin-top:4px;">' + RH.icon('map-pin') + v.location + '</p>'
              : '') +
          '</div>' +
          '<div class="vc-slots">' + slotChips + extraSlots + '</div>' +
          '<div class="vc-foot">' +
            '<div><span class="vc-price-label">' + (opts.priceLabel || 'Base Price') + '</span>' +
            '<span class="vc-price">$' + v.basePrice + ' <small>/ visit</small></span></div>' +
            '<button class="btn btn-primary btn-sm" data-open-venue="' + v.id + '">Book Now</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  };

  /* ---------------- Languages & Flags ---------------- */
  RH.LANGUAGES = [
    {
      code: 'EN',
      name: 'English',
      subtitle: 'English · Global',
      flagSvg: '<svg viewBox="0 0 32 32" class="lang-flag-svg" width="22" height="22" aria-hidden="true"><defs><clipPath id="uk-flag-c"><circle cx="16" cy="16" r="15"/></clipPath></defs><g clip-path="url(#uk-flag-c)"><rect width="32" height="32" fill="#012169"/><path d="M0 0 L32 32 M32 0 L0 32" stroke="#ffffff" stroke-width="5.5"/><path d="M0 0 L32 32 M32 0 L0 32" stroke="#C8102E" stroke-width="3"/><path d="M16 0 V32 M0 16 H32" stroke="#ffffff" stroke-width="8"/><path d="M16 0 V32 M0 16 H32" stroke="#C8102E" stroke-width="4.8"/></g><circle cx="16" cy="16" r="15" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="1"/></svg>'
    },
    {
      code: 'MY',
      name: 'မြန်မာဘာသာ',
      subtitle: 'Myanmar · Myanmar',
      flagSvg: '<svg viewBox="0 0 32 32" class="lang-flag-svg" width="22" height="22" aria-hidden="true"><defs><clipPath id="mm-flag-c"><circle cx="16" cy="16" r="15"/></clipPath></defs><g clip-path="url(#mm-flag-c)"><rect x="0" y="0" width="32" height="11" fill="#FECB00"/><rect x="0" y="10.5" width="32" height="11" fill="#34B233"/><rect x="0" y="21" width="32" height="11" fill="#EA2839"/><polygon points="16,8 18.2,14.5 25,14.5 19.5,18.5 21.6,25 16,21 10.4,25 12.5,18.5 7,14.5 13.8,14.5" fill="#FFFFFF"/></g><circle cx="16" cy="16" r="15" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="1"/></svg>'
    },
    {
      code: 'JA',
      name: '日本語',
      subtitle: 'Japanese · Japan',
      flagSvg: '<svg viewBox="0 0 32 32" class="lang-flag-svg" width="22" height="22" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" stroke-width="1"/><circle cx="16" cy="16" r="6.2" fill="#BC002D"/></svg>'
    }
  ];

  RH.getLangPickerHtml = function (idSuffix) {
    var curCode = RH.store.get('currentLang') || 'JA';
    var curLang = RH.LANGUAGES.find(function (l) { return l.code === curCode; }) || RH.LANGUAGES[2];
    var suffix = idSuffix ? '-' + idSuffix : '';

    var optionsHtml = RH.LANGUAGES.map(function (item) {
      var isSelected = item.code === curCode;
      return (
        '<button type="button" class="lang-option-row' + (isSelected ? ' is-selected' : '') + '" data-select-lang="' + item.code + '" role="menuitem" aria-checked="' + (isSelected ? 'true' : 'false') + '">' +
          '<span class="lang-opt-flag">' + item.flagSvg + '</span>' +
          '<div class="lang-opt-body">' +
            '<div class="lang-opt-name">' + item.name + '</div>' +
            '<div class="lang-opt-sub">' + item.subtitle + '</div>' +
          '</div>' +
          (isSelected ? '<span class="lang-opt-check" aria-hidden="true">' + RH.icon('check') + '</span>' : '') +
        '</button>'
      );
    }).join('');

    return (
      '<div class="lang-picker-wrap" id="lang-picker-wrap' + suffix + '">' +
        '<button type="button" class="header-lang-btn" id="lang-btn' + suffix + '" data-toggle-lang="' + suffix + '" aria-haspopup="true" aria-expanded="false" aria-label="Display Language: ' + curLang.name + '" title="Display Language">' +
          '<span class="lang-btn-flag">' + curLang.flagSvg + '</span>' +
          '<span class="lang-btn-code">' + curLang.code + '</span>' +
          '<span class="lang-btn-chevron">' + RH.icon('chevron-down', 'icon-xs') + '</span>' +
        '</button>' +
        '<div class="lang-dropdown-card" id="lang-dropdown' + suffix + '" role="menu" aria-label="Display Language">' +
          '<div class="lang-dropdown-header">' +
            '<div class="lang-header-titles">' +
              '<h4 class="lang-dropdown-title">Display Language</h4>' +
              '<p class="lang-dropdown-subtitle">Select UI language</p>' +
            '</div>' +
            '<span class="lang-badge-count">3</span>' +
          '</div>' +
          '<div class="lang-dropdown-divider"></div>' +
          '<div class="lang-options-list">' +
            optionsHtml +
          '</div>' +
        '</div>' +
      '</div>'
    );
  };

  /* ---------------- Navbar (desktop header + mobile drawer) ---------------- */
  RH.renderNavbar = function () {
    var st = RH.store;
    var view = st.get('view');
    var unreadNotifications = RH.store.get('unreadNotifications') || 0;
    var bookingsCount = st.get('bookings').filter(function (b) {
      return b.status === 'Confirmed' || b.status === 'Pending';
    }).length;

    var link = function (label, target, iconName, count) {
      var active = view === target;
      return (
        '<button class="nav-link' + (active ? ' is-active' : '') + '" data-nav="' + target + '">' +
          RH.icon(iconName, 'icon') + '<span>' + label + '</span>' +
          (count > 0 ? '<span class="nav-count">' + count + '</span>' : '') +
        '</button>'
      );
    };

    var announceHtml = st.get('announceDismissed') ? '' :
      '<div class="announce-bar" id="announce-bar">' +
        '<span class="announce-body"><span style="display:inline-flex;align-items:center;gap:6px;vertical-align:middle;color:var(--gold);font-weight:700;">' + RH.icon('sparkles', 'icon-sm') + 'Special Dining Privilege:</span>&nbsp;Get 20% off lunch bookings across Yangon &amp; Mandalay with code <strong class="t-gold">LUNCH20</strong></span>' +
        '<button type="button" class="announce-close" id="announce-close" aria-label="Close announcement">' + RH.icon('x', 'icon-sm') + '</button>' +
      '</div>';

    var isLoggedIn = st.get('isLoggedIn');
    var savedCount = (st.get('favorites') && st.get('favorites').length) || 0;
    var userObj = st.get('currentUser') || { name: 'Phyo Win', avatarInitials: 'P' };
    var userInitial = userObj.avatarInitials || (userObj.name ? userObj.name.charAt(0).toUpperCase() : 'P');
    var userDisplayName = userObj.name || 'Member';

    var el = document.getElementById('navbar');
    el.innerHTML =
      announceHtml +
      '<div class="container"><div class="header-main">' +
        '<button class="brand" data-nav="U01" aria-label="ReserveHub home">' +
          '<span class="brand-logo"><span>R</span></span>' +
          '<span class="brand-name">Reserve<em>Hub</em></span>' +
        '</button>' +
        '<nav class="nav-links">' +
          (isLoggedIn ?
            '<button class="nav-link" data-notifications title="Notifications">' +
              RH.icon('bell', 'icon') + '<span>Notifications</span>' +
              (unreadNotifications > 0 ? '<span class="nav-count" style="background:#EF4444;color:#fff;">' + unreadNotifications + '</span>' : '') +
            '</button>'
            : ''
          ) +
          RH.getLangPickerHtml('desktop') +
          (isLoggedIn ?
            '<button class="nav-link" data-open-bookings-modal title="Concierge Table Manager">' +
              RH.icon('calendar', 'icon') + '<span>My Bookings</span>' +
              '<span class="nav-count">' + (bookingsCount > 0 ? bookingsCount : '2') + '</span>' +
            '</button>' +
            '<button class="profile-chip' + (view === 'U08' || view === 'U10' ? ' is-active' : '') + '" data-nav="U08">' +
              '<span class="avatar-circle">' + userInitial + '</span><span>' + userDisplayName + '</span>' +
            '</button>'
            :
            '<button class="btn btn-gold btn-sm" data-nav="U10" style="margin-left:auto;">' + RH.icon('log-in', 'icon-sm') + '<span>Sign In</span></button>'
          ) +
        '</nav>' +
        '<div class="mobile-actions">' +
          RH.getLangPickerHtml('mobile') +
          (isLoggedIn ?
            '<button class="icon-btn" data-notifications aria-label="Notifications" title="Notifications">' +
              RH.icon('bell', 'icon-lg') +
              (unreadNotifications > 0 ? '<span class="nav-count" style="background:#EF4444;color:#fff;">' + unreadNotifications + '</span>' : '') +
            '</button>'
            : ''
          ) +
          (isLoggedIn ?
            '<button class="avatar-circle" data-nav="U08" style="width:32px;height:32px;cursor:pointer;">' + userInitial + '</button>'
            :
            '<button class="btn btn-gold btn-sm" data-nav="U10" aria-label="Sign In">' + RH.icon('log-in', 'icon-sm') + '</button>'
          ) +
        '</div>' +
      '</div></div>';

    /* Announce bar close */
    var announceClose = document.getElementById('announce-close');
    if (announceClose) {
      announceClose.addEventListener('click', function () {
        var bar = document.getElementById('announce-bar');
        if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
        st.patch({ announceDismissed: true });
      });
    }
  };

  /* Global listener for language dropdown outside click & toggles */
  document.addEventListener('click', function (e) {
    var toggleBtn = e.target.closest('[data-toggle-lang]');
    var selectBtn = e.target.closest('[data-select-lang]');

    if (toggleBtn) {
      e.preventDefault();
      e.stopPropagation();
      var wrap = toggleBtn.closest('.lang-picker-wrap');
      var card = wrap ? wrap.querySelector('.lang-dropdown-card') : null;
      var isOpen = card && card.classList.contains('is-open');

      /* Close any other open dropdowns first */
      document.querySelectorAll('.lang-dropdown-card.is-open').forEach(function (d) {
        d.classList.remove('is-open');
      });
      document.querySelectorAll('.header-lang-btn.is-open').forEach(function (b) {
        b.classList.remove('is-open');
        b.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen && card) {
        card.classList.add('is-open');
        toggleBtn.classList.add('is-open');
        toggleBtn.setAttribute('aria-expanded', 'true');
      }
      return;
    }

    if (selectBtn) {
      e.preventDefault();
      var code = selectBtn.getAttribute('data-select-lang');
      var targetLang = RH.LANGUAGES.find(function (l) { return l.code === code; });
      RH.store.patch({ currentLang: code });
      if (targetLang) {
        RH.toast('Display language changed to ' + targetLang.name + ' (' + targetLang.subtitle + ')');
      }
      RH.renderNavbar();
      return;
    }

    /* Clicking outside language picker */
    if (!e.target.closest('.lang-picker-wrap')) {
      document.querySelectorAll('.lang-dropdown-card.is-open').forEach(function (d) {
        d.classList.remove('is-open');
      });
      document.querySelectorAll('.header-lang-btn.is-open').forEach(function (b) {
        b.classList.remove('is-open');
        b.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.lang-dropdown-card.is-open').forEach(function (d) {
        d.classList.remove('is-open');
      });
      document.querySelectorAll('.header-lang-btn.is-open').forEach(function (b) {
        b.classList.remove('is-open');
        b.setAttribute('aria-expanded', 'false');
      });
    }
  });

  /* ---------------- Bottom tab bar ---------------- */
  RH.renderBottomTabs = function () {
    var view = RH.store.get('view');
    var savedCount = (RH.store.get('favorites') && RH.store.get('favorites').length) || 0;
    var bookingsCount = RH.store.get('bookings').filter(function (b) {
      return b.status === 'Confirmed' || b.status === 'Pending';
    }).length;

    var tab = function (target, label, iconName, badge, alsoActive) {
      var active = view === target || alsoActive === true;
      return (
        '<button class="tab' + (active ? ' is-active' : '') + '" data-nav="' + target + '" aria-label="' + label + '">' +
          '<span class="' + (badge ? 'tab-badge-wrap' : '') + '">' + RH.icon(iconName, '', {}) +
          (badge ? '<span class="tab-badge">' + badge + '</span>' : '') + '</span>' +
          '<span>' + label + '</span>' +
        '</button>'
      );
    };

    document.getElementById('bottom-tabs').innerHTML =
      '<div class="tabs-inner">' +
        tab('U01', 'Home', 'home', 0) +
        tab('U02', 'Explore', 'compass', 0, view === 'U03' || view === 'U04' || view === 'U05' || view === 'U06' || view === 'U07') +
        '<button class="tab" data-open-favorites aria-label="Saved Tables">' +
          '<span class="tab-badge-wrap">' + RH.icon('heart', '', { filled: savedCount > 0 }) +
          (savedCount > 0 ? '<span class="tab-badge">' + savedCount + '</span>' : '') + '</span>' +
          '<span>Favorites</span>' +
        '</button>' +
        tab('U08', 'My Page', 'user', bookingsCount > 0 ? bookingsCount : null, view === 'U08' || view === 'U09' || view === 'U10') +
      '</div>';
  };

  /* ---------------- Footer ---------------- */
  RH.renderFooter = function () {
    var isLoggedIn = RH.store.get('isLoggedIn');
    var savedCount = (RH.store.get('favorites') && RH.store.get('favorites').length) || 0;
    var el = document.getElementById('footer');
    if (!el) return;
    el.innerHTML =
      '<div class="site-footer"><div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<div class="footer-brand-row"><span class="footer-mark">R</span>' +
              '<span class="brand-name" style="color:#fff;">Reserve<em style="color:var(--gold);">Hub</em></span></div>' +
            '<p style="line-height:1.6;max-width:380px;">The premier reservation and venue concierge for fine dining, luxury event halls, private boardrooms, and curated culinary experiences.</p>' +
            '<p class="footer-note">' + RH.icon('shield-check') + '<span>100% Instant Confirmation &amp; Verified Partner Venues</span></p>' +
            '<div style="margin-top:16px;">' +
              '<button type="button" class="btn btn-outline btn-sm" data-open-favorites style="color:#FAF7F2;border-color:rgba(255,255,255,0.25);font-size:13px;display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:var(--r-md);">' +
                '<span style="color:#F43F5E;display:inline-flex;">' + RH.icon('heart', 'icon-sm', { filled: true }) + '</span>' +
                '<span>Saved Tables &amp; Favorites (' + savedCount + ')</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="footer-col"><h3>Explore</h3><ul>' +
            '<li><button data-cat-nav="Restaurants">Fine Dining &amp; Restaurants</button></li>' +
            '<li><button data-cat-nav="Event Venues">Weddings &amp; Event Halls</button></li>' +
            '<li><button data-cat-nav="Meeting Rooms">Executive Boardrooms</button></li>' +
            '<li><button data-cat-nav="Promotions">Special Deals &amp; Discounts</button></li>' +
          '</ul></div>' +
          '<div class="footer-col"><h3>Reservations</h3><ul>' +
            '<li><button data-nav="U08">My Active Bookings</button></li>' +
            '<li><button data-open-favorites style="display:inline-flex;align-items:center;gap:6px;background:none;border:none;color:rgba(250,247,242,0.75);font:inherit;cursor:pointer;padding:0;">' +
              '<span style="color:#F43F5E;">' + RH.icon('heart', 'icon-xs', { filled: true }) + '</span>' +
              '<span>Favorite Venues (' + savedCount + ')</span>' +
            '</button></li>' +
            (isLoggedIn ? '' : '<li><button data-nav="U10">Member Login</button></li>') +
            '<li><span style="color:#94A3B8;cursor:default;">Venue Partner Portal</span></li>' +
          '</ul></div>' +
          '<div class="footer-col"><h3>Concierge</h3><div class="footer-contact">' +
            '<p>' + RH.icon('phone') + '+959 123 456 789</p>' +
            '<p>' + RH.icon('mail') + 'concierge@reservehub.com</p>' +
            '<p>' + RH.icon('map-pin') + 'Yangon, Myanmar</p>' +
            '<p class="micro" style="color:#94A3B8;">Hours: 08:30 AM – 10:00 PM Daily</p>' +
          '</div></div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 ReserveHub Prototype · Offline clickable front-end demo — no real reservations are made.</span>' +
          '<span>Terms of Service · Privacy Policy</span>' +
        '</div>' +
      '</div></div>';
  };

  /* ---------------- Favorites Modal (Saved Tables) ---------------- */
  RH.openFavoritesModal = function () {
    var html =
      '<div class="modal-head">' +
        '<div class="fav-modal-head">' +
          '<span class="fav-head-ico">' + RH.icon('heart', 'icon-lg') + '</span>' +
          '<div class="fav-head-text">' +
            '<h2 class="fav-title">Saved Tables</h2>' +
            '<p class="fav-subtitle" id="fav-count-label"></p>' +
          '</div>' +
        '</div>' +
        '<button class="modal-close" data-modal-close aria-label="Close favorites">' + RH.icon('x', 'icon-lg') + '</button>' +
      '</div>' +
      '<div class="modal-body" id="fav-list"></div>';
    RH.openModal(html, { wide: false });
    RH.renderFavList();
  };

  RH.closeFavoritesModal = function () {
    RH.closeActiveModal();
  };

  RH.renderFavList = function () {
    var list = document.getElementById('fav-list');
    if (!list) return;
    var countLabel = document.getElementById('fav-count-label');
    var favs = RH.store.get('favorites') || [];
    var venues = favs.map(function (id) { return RH.utils.findVenue(id); }).filter(Boolean);
    if (countLabel) {
      countLabel.textContent = venues.length === 1 ? '1 restaurant saved' : venues.length + ' restaurants saved';
    }
    if (venues.length === 0) {
      list.innerHTML =
        '<div class="fav-empty">' +
          '<div class="fav-empty-ico">' + RH.icon('heart', 'icon-lg') + '</div>' +
          '<h3 class="fav-empty-title">No saved tables yet</h3>' +
          '<p class="fav-empty-text">Tap the heart on any restaurant to keep your favorite dining spots here for quick, concierge-style booking.</p>' +
          '<button class="btn btn-primary" data-nav="U02">' + RH.icon('compass', 'icon-sm') + 'Explore Restaurants</button>' +
        '</div>';
      return;
    }
    list.innerHTML = venues.map(function (v) {
      var cuisine = v.category || 'Restaurant';
      return (
        '<article class="fav-item">' +
          '<div class="fav-item-media">' +
            '<img src="' + v.image + '" alt="' + v.name + '" loading="lazy" data-img-fallback="' + v.name + '">' +
            '<button class="fav-remove" data-fav="' + v.id + '" aria-label="Remove ' + v.name + ' from favorites" title="Remove from favorites">' + RH.icon('x', 'icon-sm') + '</button>' +
          '</div>' +
          '<div class="fav-item-body">' +
            '<div class="fav-item-top">' +
              '<h4 class="fav-item-name">' + v.name + '</h4>' +
              '<span class="rating-pill">' + RH.icon('star') + v.rating + '</span>' +
            '</div>' +
            '<p class="fav-item-cuisine">' + cuisine + (v.tag ? ' · ' + v.tag : '') + '</p>' +
            '<p class="fav-item-loc">' + RH.icon('map-pin', 'icon-sm') + v.location + '</p>' +
            '<button class="btn btn-primary btn-sm fav-reserve" data-open-venue="' + v.id + '">' + RH.icon('calendar', 'icon-sm') + 'Reserve</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  };

  /* Keep the favorites list in sync when a favorite is toggled from anywhere */
  RH._favModalRefresh = function () {
    RH.renderFavList();
  };
})(window.RH = window.RH || {});
