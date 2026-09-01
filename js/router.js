/* ReserveHub — lightweight hash router (works over file://) */
(function (RH) {
  'use strict';

  var routes = {};
  var outlet = null;
  var suppressHash = false;
  var cleanupFns = [];

  /** Screen registration helper (used by each js/U0X_*.js file). */
  RH.registerScreen = function (id, def) { RH.router.register(id, def); };

  RH.router = {
    /** Register a screen: id -> { title, render(container, params) } */
    register: function (id, def) { routes[id] = def; },

    outletId: 'view',

    current: function () {
      var raw = location.hash.replace(/^#\/?/, '');
      var parts = raw.split('?');
      var id = parts[0] || 'U01';
      return routes[id] ? id : 'U01';
    },

    parseHashParams: function () {
      var raw = location.hash.replace(/^#\/?/, '');
      var qIdx = raw.indexOf('?');
      if (qIdx === -1) return {};
      var qs = raw.slice(qIdx + 1);
      var params = {};
      qs.split('&').forEach(function (pair) {
        if (!pair) return;
        var kv = pair.split('=');
        var k = decodeURIComponent(kv[0]);
        var v = decodeURIComponent(kv[1] || '');
        params[k] = v;
      });
      return params;
    },

    params: function () {
      /* per-navigation params live in store: params */
      return RH.store.get('params') || {};
    },

    /** Register a cleanup to run when the view unmounts (intervals etc.) */
    onCleanup: function (fn) { cleanupFns.push(fn); },

    runCleanups: function () {
      cleanupFns.forEach(function (fn) { try { fn(); } catch (e) { /* noop */ } });
      cleanupFns = [];
    },

    navigate: function (id, params) {
      if (!routes[id]) id = 'U01';
      RH.store.patch({ params: params || {} });
      /* Update the hash silently; rendering happens here synchronously so
         navigation never depends on the hashchange event firing. */
      if (('#/' + id) !== location.hash) {
        suppressHash = true;
        location.hash = '#/' + id;
      }
      this.render(id);
    },

    back: function () {
      if (history.length > 1) history.back();
      else RH.router.navigate('U01');
    },

    render: function (id) {
      if (!outlet) outlet = document.getElementById(this.outletId);
      if (!routes[id]) id = 'U01';

      /* Authentication Guard: Protect member-only screens (U08 My Page, U09 Booking Detail, U20 Account Settings) */
      var isLoggedIn = RH.store.get('isLoggedIn');
      var isGuest = RH.store.get('isGuest') || ((RH.store.get('currentUser') && RH.store.get('currentUser').isGuest) === true);

      if (!isLoggedIn && (id === 'U08' || id === 'U09' || id === 'U20')) {
        RH.store.patch({ params: { redirectTo: id } });
        id = 'U10';
        suppressHash = true;
        location.hash = '#/' + id;
      } else if (isLoggedIn && isGuest && id === 'U08') {
        RH.store.patch({ params: { redirectTo: 'U08' } });
        id = 'U10';
        suppressHash = true;
        location.hash = '#/' + id;
      }

      RH.store.patch({ view: id });
      RH.router.runCleanups();
      var def = routes[id];
      outlet.innerHTML = '';
      outlet.classList.toggle('has-hero', id === 'U01');
      def.render(outlet, RH.store.get('params') || {});
      document.title = 'ReserveHub — ' + def.title;
      RH.renderNavbar();
      RH.renderBottomTabs();
      RH.renderFooter();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    start: function () {
      window.addEventListener('hashchange', function () {
        /* Back/forward navigation: render unless the hash change was ours */
        if (suppressHash) { suppressHash = false; return; }
        var hp = RH.router.parseHashParams();
        if (Object.keys(hp).length > 0) {
          RH.store.patch({ params: Object.assign({}, RH.store.get('params') || {}, hp) });
        }
        RH.router.render(RH.router.current());
      });
      var initial = RH.router.current();
      var initHp = RH.router.parseHashParams();
      if (Object.keys(initHp).length > 0) {
        RH.store.patch({ params: Object.assign({}, RH.store.get('params') || {}, initHp) });
      }
      if (!location.hash) {
        suppressHash = true;
        location.hash = '#/' + initial;
      }
      RH.router.render(initial);
    }
  };
})(window.RH = window.RH || {});
