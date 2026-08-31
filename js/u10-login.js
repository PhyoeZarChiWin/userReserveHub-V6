/* ReserveHub — U10 · Member Login & Guest Access */
(function (RH) {
  'use strict';

  RH.registerScreen('U10', {
    title: 'Sign In & Guest Access',
    render: function (root, params) {
      var isSignUp = params && params.mode === 'signup';
      var isGuestParam = params && (params.mode === 'guest' || params.guest === true || params.guest === 'true');
      var authMode = isSignUp ? 'signup' : (isGuestParam ? 'guest' : 'login');

      function renderContent() {
        var pageTitle = 'Welcome Back';
        var pageSubtitle = 'Access your saved reservations, VIP concierge tables, and curated culinary experiences.';
        if (authMode === 'guest') {
          pageTitle = 'Guest Sign In';
          pageSubtitle = 'Sign in instantly with only your mobile number to view and manage your reservations.';
        } else if (authMode === 'signup') {
          pageTitle = 'Create an Account';
          pageSubtitle = 'Join ReserveHub to unlock exclusive table allocations, chef tables, and VIP pricing.';
        }

        root.innerHTML =
          '<div class="page auth-page anim-up" style="max-width:480px;margin:30px auto 60px;padding:0 16px;">' +
            '<div class="auth-card">' +
              
              /* Brand Badge & Header */
              '<div class="auth-header">' +
                '<div class="auth-logo-badge">' +
                  '<span class="auth-logo-mark">R</span>' +
                '</div>' +
                '<h1 class="auth-title">' + pageTitle + '</h1>' +
                '<p class="auth-subtitle">' + pageSubtitle + '</p>' +
              '</div>' +

              /* Mode Switcher Tabs */
              '<div class="auth-tabs">' +
                '<button type="button" class="auth-tab' + (authMode === 'login' ? ' is-active' : '') + '" id="tab-login">' +
                  'Member Sign In' +
                '</button>' +
                '<button type="button" class="auth-tab' + (authMode === 'guest' ? ' is-active' : '') + '" id="tab-guest">' +
                  'Guest (Phone)' +
                '</button>' +
              '</div>' +

              /* GUEST PHONE LOGIN VIEW */
              (authMode === 'guest' ?
                '<form class="auth-form" id="guest-form">' +
                  '<div class="field">' +
                    '<label for="guest-phone">Mobile Phone Number</label>' +
                    '<div style="display:flex;gap:8px;">' +
                      '<select id="guest-country-code" class="input" style="width:115px;flex:none;padding-right:4px;" aria-label="Country Code">' +
                        '<option value="+95" selected>🇲🇲 +95 (MM)</option>' +
                        '<option value="+1">🇺🇸 +1 (US)</option>' +
                        '<option value="+65">🇸🇬 +65 (SG)</option>' +
                        '<option value="+66">🇹🇭 +66 (TH)</option>' +
                        '<option value="+44">🇬🇧 +44 (UK)</option>' +
                        '<option value="+81">🇯🇵 +81 (JP)</option>' +
                        '<option value="+61">🇦🇺 +61 (AU)</option>' +
                        '<option value="+86">🇨🇳 +86 (CN)</option>' +
                        '<option value="+82">🇰🇷 +82 (KR)</option>' +
                        '<option value="+33">🇫🇷 +33 (FR)</option>' +
                      '</select>' +
                      '<div class="input-wrap" style="flex:1;">' +
                        RH.icon('phone', 'icon-sm') +
                        '<input type="tel" id="guest-phone" class="input" placeholder="9 798 123 456" value="9 798 123 456" required autocomplete="tel" pattern="[0-9 \\-+()]{6,20}">' +
                      '</div>' +
                    '</div>' +
                  '</div>' +

                  '<div class="field">' +
                    '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                      '<label for="guest-name" style="margin-bottom:0;">Guest Name</label>' +
                      '<span style="font-size:11px;color:var(--text-faint);">Optional</span>' +
                    '</div>' +
                    '<div class="input-wrap" style="margin-top:6px;">' +
                      RH.icon('user', 'icon-sm') +
                      '<input type="text" id="guest-name" class="input" placeholder="e.g. Alex Win" value="Alex (Guest)">' +
                    '</div>' +
                  '</div>' +

                  '<div style="background:var(--cream);border:1px solid rgba(197,155,109,0.3);border-radius:var(--r-md);padding:10px 12px;margin:6px 0 16px;font-size:12px;color:var(--text-muted);display:grid;gap:6px;">' +
                    '<div style="display:flex;align-items:center;gap:6px;color:var(--ink);font-weight:600;">' +
                      '<span style="color:#10B981;">✓</span> No password or email verification required' +
                    '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;">' +
                      '<span style="color:#10B981;">✓</span> Instant SMS booking passes and live status updates' +
                    '</div>' +
                  '</div>' +

                  '<button type="submit" class="btn btn-primary auth-submit-btn" style="width:100%;">' +
                    RH.icon('phone', 'icon-sm') +
                    '<span>Continue as Guest</span> ' + RH.icon('arrow-right', 'icon-sm') +
                  '</button>' +
                '</form>' +

                /* Switch mode footer */
                '<div class="auth-card-foot">' +
                  '<span>Have an existing member account? </span><button type="button" class="auth-switch-link" id="switch-login">Sign in with email</button>' +
                '</div>'
                :
                /* MEMBER EMAIL / SOCIAL VIEW */
                '<div>' +
                  /* Quick Social Sign-In Buttons */
                  '<div class="auth-social-buttons">' +
                    '<button type="button" class="auth-social-btn" id="btn-google">' +
                      '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.3l3.7 2.9C6.2 7.2 8.9 5 12 5z"/><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"/><path fill="#FBBC05" d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.6 7.3C.6 9.3 0 11.6 0 14s.6 4.7 1.6 6.7l3.7-2.9z"/><path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.2-6.7-5.2L1.6 16c1.9 3.7 5.8 7 10.4 7z"/></svg>' +
                      '<span>Continue with Google</span>' +
                    '</button>' +
                    '<button type="button" class="auth-social-btn" id="btn-apple">' +
                      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.87c.66-.82 1.1-1.95.98-3.08-1.02.04-2.24.68-2.97 1.53-.63.73-1.17 1.89-1.03 3 .12.01.24.02.37.02 1 0 2.01-.64 2.65-1.47z"/></svg>' +
                      '<span>Continue with Apple</span>' +
                    '</button>' +
                  '</div>' +

                  /* Divider */
                  '<div class="auth-divider">' +
                    '<span>or with email</span>' +
                  '</div>' +

                  /* Form */
                  '<form class="auth-form" id="auth-form">' +
                    (authMode === 'signup'
                      ? '<div class="field">' +
                          '<label for="auth-name">Full Name</label>' +
                          '<div class="input-wrap">' +
                            RH.icon('user', 'icon-sm') +
                            '<input type="text" id="auth-name" class="input" placeholder="e.g. Phyo Win" value="Phyo Win" required>' +
                          '</div>' +
                        '</div>'
                      : '') +

                    '<div class="field">' +
                      '<label for="auth-email">Email Address</label>' +
                      '<div class="input-wrap">' +
                        RH.icon('mail', 'icon-sm') +
                        '<input type="email" id="auth-email" class="input" placeholder="name@example.com" value="phyo.win@example.com" required>' +
                      '</div>' +
                    '</div>' +

                    '<div class="field">' +
                      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                        '<label for="auth-pass" style="margin-bottom:0;">Password</label>' +
                        (authMode === 'login'
                          ? '<button type="button" class="auth-forgot-link" id="btn-forgot">Forgot password?</button>'
                          : '') +
                      '</div>' +
                      '<div class="input-wrap has-pwd-toggle" style="margin-top:6px;">' +
                        RH.icon('lock', 'icon-sm') +
                        '<input type="password" id="auth-pass" class="input" placeholder="••••••••••••" value="reserve12345" required>' +
                        '<button type="button" class="pwd-toggle-btn" data-pwd-toggle="auth-pass" aria-label="Show password" title="Show password">' +
                          RH.icon('eye', 'icon-sm') +
                        '</button>' +
                      '</div>' +
                    '</div>' +

                    (authMode === 'signup'
                      ? '<div class="auth-terms">' +
                          '<label style="display:flex;align-items:flex-start;gap:8px;font-size:12px;color:var(--text-muted);cursor:pointer;">' +
                            '<input type="checkbox" checked style="margin-top:2px;" required>' +
                            '<span>I agree to ReserveHub\'s <a href="#" class="t-burgundy" data-terms>Terms of Concierge</a> and <a href="#" class="t-burgundy" data-privacy>Privacy Policy</a>.</span>' +
                          '</label>' +
                        '</div>'
                      : '<div class="auth-remember">' +
                          '<label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-muted);cursor:pointer;">' +
                            '<input type="checkbox" checked>' +
                            '<span>Keep me signed in on this device</span>' +
                          '</label>' +
                        '</div>') +

                    '<button type="submit" class="btn btn-primary auth-submit-btn">' +
                      (authMode === 'login' ? 'Sign In to ReserveHub' : 'Create Member Account') +
                      ' ' + RH.icon('arrow-right', 'icon-sm') +
                    '</button>' +
                  '</form>' +

                  /* Guest Quick Box in Member View */
                  '<div style="margin-top:16px;padding:12px 14px;background:var(--cream);border:1px dashed var(--gold);border-radius:var(--r-lg);display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
                    '<div>' +
                      '<strong style="font-size:13px;color:var(--ink);display:block;">Dining without password?</strong>' +
                      '<span style="font-size:11.5px;color:var(--text-muted);">Sign in instantly with just your phone number</span>' +
                    '</div>' +
                    '<button type="button" class="btn btn-outline btn-sm" id="btn-quick-guest" style="white-space:nowrap;font-size:12px;padding:6px 12px;font-weight:700;">' +
                      'Guest Access →' +
                    '</button>' +
                  '</div>' +

                  /* Switch mode footer */
                  '<div class="auth-card-foot">' +
                    (authMode === 'login'
                      ? '<span>Don\'t have an account yet? </span><button type="button" class="auth-switch-link" id="switch-signup">Sign up for free</button>'
                      : '<span>Already have an account? </span><button type="button" class="auth-switch-link" id="switch-login">Sign in</button>') +
                  '</div>' +
                '</div>'
              ) +

            '</div>' +

            /* Benefits Footer */
            '<div class="auth-benefits">' +
              '<div class="auth-benefit-item">' +
                RH.icon('shield-check', 'icon-sm') +
                '<span>100% Guaranteed Seating</span>' +
              '</div>' +
              '<div class="auth-benefit-item">' +
                RH.icon('sparkles', 'icon-sm') +
                '<span>Exclusive VIP Allocation</span>' +
              '</div>' +
              '<div class="auth-benefit-item">' +
                RH.icon('clock', 'icon-sm') +
                '<span>Instant Table Confirmation</span>' +
              '</div>' +
            '</div>' +
          '</div>';

        bindEvents();
      }

      function bindEvents() {
        var tabLogin = document.getElementById('tab-login');
        var tabGuest = document.getElementById('tab-guest');
        var tabSignup = document.getElementById('tab-signup');
        var switchSignup = document.getElementById('switch-signup');
        var switchLogin = document.getElementById('switch-login');
        var btnQuickGuest = document.getElementById('btn-quick-guest');
        var forgotBtn = document.getElementById('btn-forgot');
        var form = document.getElementById('auth-form');
        var guestForm = document.getElementById('guest-form');
        var googleBtn = document.getElementById('btn-google');
        var appleBtn = document.getElementById('btn-apple');

        if (tabLogin) tabLogin.addEventListener('click', function () { authMode = 'login'; renderContent(); });
        if (tabGuest) tabGuest.addEventListener('click', function () { authMode = 'guest'; renderContent(); });
        if (tabSignup) tabSignup.addEventListener('click', function () { RH.router.navigate('U11'); });
        if (switchSignup) switchSignup.addEventListener('click', function () { RH.router.navigate('U11'); });
        if (switchLogin) switchLogin.addEventListener('click', function () { authMode = 'login'; renderContent(); });
        if (btnQuickGuest) btnQuickGuest.addEventListener('click', function () { authMode = 'guest'; renderContent(); });

        if (forgotBtn) {
          forgotBtn.addEventListener('click', function () {
            var emailVal = document.getElementById('auth-email') ? document.getElementById('auth-email').value : '';
            RH.router.navigate('U12', { identifier: emailVal || 'phyo.win@example.com' });
          });
        }

        function getRedirectTarget(forGuest) {
          var p = RH.store.get('params') || {};
          if (forGuest) {
            return (p.redirectTo && p.redirectTo !== 'U08' && p.redirectTo !== 'U20') ? p.redirectTo : 'U01';
          }
          return p.redirectTo || 'U08';
        }

        /* Handle Guest Phone Login */
        if (guestForm) {
          guestForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var codeEl = document.getElementById('guest-country-code');
            var code = codeEl ? codeEl.value : '+95';
            var phoneInput = document.getElementById('guest-phone');
            var rawPhone = phoneInput ? phoneInput.value.trim() : '';
            if (!rawPhone) {
              RH.toast('Please enter a valid phone number', 'error');
              return;
            }
            var fullPhone = rawPhone.startsWith('+') ? rawPhone : (code + ' ' + rawPhone);
            var nameInput = document.getElementById('guest-name');
            var guestName = (nameInput && nameInput.value.trim()) || 'Guest Diner';
            var initial = guestName.charAt(0).toUpperCase() || 'G';

            RH.store.patch({
              isLoggedIn: true,
              isGuest: true,
              currentUser: {
                name: guestName,
                phone: fullPhone,
                email: '',
                isGuest: true,
                avatarInitials: initial,
                membershipTier: 'Guest Diner',
                memberSince: '2026',
                city: 'Yangon'
              }
            });

            RH.toast('Signed in as Guest (' + fullPhone + ')');
            RH.router.navigate(getRedirectTarget(true));
          });
        }

        if (googleBtn) {
          googleBtn.addEventListener('click', function () {
            RH.store.patch({
              isLoggedIn: true,
              isGuest: false,
              currentUser: {
                name: 'Phyo Win',
                email: 'phyo.win@gmail.com',
                phone: '+95 9 798 123 456',
                isGuest: false,
                avatarInitials: 'P',
                membershipTier: 'VIP Concierge Member',
                memberSince: '2025',
                city: 'Yangon'
              }
            });
            RH.toast('Welcome back, Phyo Win! (Signed in with Google)');
            RH.router.navigate(getRedirectTarget());
          });
        }

        if (appleBtn) {
          appleBtn.addEventListener('click', function () {
            RH.store.patch({
              isLoggedIn: true,
              isGuest: false,
              currentUser: {
                name: 'Phyo Win',
                email: 'phyo.win@icloud.com',
                phone: '+95 9 798 123 456',
                isGuest: false,
                avatarInitials: 'P',
                membershipTier: 'VIP Concierge Member',
                memberSince: '2025',
                city: 'Yangon'
              }
            });
            RH.toast('Welcome back, Phyo Win! (Signed in with Apple)');
            RH.router.navigate(getRedirectTarget());
          });
        }

        if (form) {
          form.addEventListener('submit', function (e) {
            e.preventDefault();
            var email = document.getElementById('auth-email').value;
            var name = document.getElementById('auth-name') ? document.getElementById('auth-name').value : 'Phyo Win';
            var initial = name.charAt(0).toUpperCase() || 'P';

            RH.store.patch({
              isLoggedIn: true,
              isGuest: false,
              currentUser: {
                name: name,
                email: email,
                phone: '+95 9 798 123 456',
                isGuest: false,
                avatarInitials: initial,
                membershipTier: 'VIP Concierge Member',
                memberSince: '2025',
                city: 'Yangon'
              }
            });

            if (authMode === 'login') {
              RH.toast('Welcome back! Signed in as ' + email);
            } else {
              RH.toast('Welcome to ReserveHub, ' + name + '! Account created successfully.');
            }
            RH.router.navigate(getRedirectTarget());
          });
        }
      }

      renderContent();
    }
  });
})(window.RH = window.RH || {});
