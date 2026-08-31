/* ReserveHub — U12 · Password Reset & Account Recovery */
(function (RH) {
  'use strict';

  RH.registerScreen('U12', {
    title: 'Reset Password',
    render: function (root, params) {
      /* Steps: 'request' | 'verify' | 'newpass' | 'success' */
      var currentStep = (params && params.step) || 'request';
      var resetMethod = (params && params.method) || 'email'; /* 'email' | 'sms' */
      var targetIdentifier = (params && params.identifier) || 'phyo.win@example.com';
      var resendCooldown = 60;
      var cooldownTimer = null;
      var otpCode = ['', '', '', '', '', ''];

      function startCooldown() {
        if (cooldownTimer) clearInterval(cooldownTimer);
        resendCooldown = 60;
        cooldownTimer = setInterval(function () {
          resendCooldown--;
          var cdEl = document.getElementById('resend-countdown');
          var btnEl = document.getElementById('btn-resend-otp');
          if (cdEl) cdEl.textContent = resendCooldown > 0 ? '(' + resendCooldown + 's)' : '';
          if (resendCooldown <= 0) {
            clearInterval(cooldownTimer);
            cooldownTimer = null;
            if (btnEl) {
              btnEl.removeAttribute('disabled');
              btnEl.style.opacity = '1';
              btnEl.style.cursor = 'pointer';
            }
          }
        }, 1000);
      }

      RH.router.onCleanup(function () {
        if (cooldownTimer) clearInterval(cooldownTimer);
      });

      function render() {
        var stepIndicatorHtml =
          '<div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:24px;">' +
            '<div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:' + (currentStep === 'request' ? 'var(--burgundy)' : '#10B981') + ';">' +
              '<span style="width:22px;height:22px;border-radius:50%;background:' + (currentStep === 'request' ? 'var(--burgundy)' : '#10B981') + ';color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;">' + (currentStep === 'request' ? '1' : '✓') + '</span>' +
              '<span>Request</span>' +
            '</div>' +
            '<span style="width:24px;height:2px;background:' + (currentStep !== 'request' ? '#10B981' : '#E2E8F0') + ';"></span>' +
            '<div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:' + (currentStep === 'verify' ? 'var(--burgundy)' : (currentStep === 'newpass' || currentStep === 'success' ? '#10B981' : 'var(--text-muted)')) + ';">' +
              '<span style="width:22px;height:22px;border-radius:50%;background:' + (currentStep === 'verify' ? 'var(--burgundy)' : (currentStep === 'newpass' || currentStep === 'success' ? '#10B981' : '#E2E8F0')) + ';color:' + (currentStep === 'request' ? 'var(--text-muted)' : '#fff') + ';display:inline-flex;align-items:center;justify-content:center;font-size:11px;">' + (currentStep === 'newpass' || currentStep === 'success' ? '✓' : '2') + '</span>' +
              '<span>Verify</span>' +
            '</div>' +
            '<span style="width:24px;height:2px;background:' + (currentStep === 'newpass' || currentStep === 'success' ? '#10B981' : '#E2E8F0') + ';"></span>' +
            '<div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:' + (currentStep === 'newpass' ? 'var(--burgundy)' : (currentStep === 'success' ? '#10B981' : 'var(--text-muted)')) + ';">' +
              '<span style="width:22px;height:22px;border-radius:50%;background:' + (currentStep === 'newpass' ? 'var(--burgundy)' : (currentStep === 'success' ? '#10B981' : '#E2E8F0')) + ';color:' + (currentStep === 'success' ? '#fff' : (currentStep === 'newpass' ? '#fff' : 'var(--text-muted)')) + ';display:inline-flex;align-items:center;justify-content:center;font-size:11px;">' + (currentStep === 'success' ? '✓' : '3') + '</span>' +
              '<span>New Password</span>' +
            '</div>' +
          '</div>';

        var bodyHtml = '';

        /* ---------------- STEP 1: REQUEST ---------------- */
        if (currentStep === 'request') {
          bodyHtml =
            '<div class="auth-header">' +
              '<div class="auth-logo-badge">' +
                '<span class="auth-logo-mark">' + RH.icon('lock', 'icon-lg') + '</span>' +
              '</div>' +
              '<h1 class="auth-title">Reset Your Password</h1>' +
              '<p class="auth-subtitle">Enter your registered email or mobile number and we will send you secure recovery instructions.</p>' +
            '</div>' +

            '<div class="auth-tabs" style="margin-bottom:18px;">' +
              '<button type="button" class="auth-tab' + (resetMethod === 'email' ? ' is-active' : '') + '" id="tab-method-email">' +
                RH.icon('mail', 'icon-sm') + ' Email Link' +
              '</button>' +
              '<button type="button" class="auth-tab' + (resetMethod === 'sms' ? ' is-active' : '') + '" id="tab-method-sms">' +
                RH.icon('phone', 'icon-sm') + ' SMS Code' +
              '</button>' +
            '</div>' +

            '<form class="auth-form" id="form-request">' +
              (resetMethod === 'email'
                ? '<div class="field">' +
                    '<label for="reset-email">Registered Email Address</label>' +
                    '<div class="input-wrap">' +
                      RH.icon('mail', 'icon-sm') +
                      '<input type="email" id="reset-email" class="input" placeholder="name@example.com" value="' + targetIdentifier + '" required autocomplete="email">' +
                    '</div>' +
                  '</div>'
                : '<div class="field">' +
                    '<label for="reset-phone">Mobile Phone Number</label>' +
                    '<div style="display:flex;gap:8px;">' +
                      '<select id="reset-country-code" class="input" style="width:115px;flex:none;padding-right:4px;" aria-label="Country Code">' +
                        '<option value="+95" selected>🇲🇲 +95 (MM)</option>' +
                        '<option value="+1">🇺🇸 +1 (US)</option>' +
                        '<option value="+65">🇸🇬 +65 (SG)</option>' +
                        '<option value="+66">🇹🇭 +66 (TH)</option>' +
                        '<option value="+44">🇬🇧 +44 (UK)</option>' +
                      '</select>' +
                      '<div class="input-wrap" style="flex:1;">' +
                        RH.icon('phone', 'icon-sm') +
                        '<input type="tel" id="reset-phone" class="input" placeholder="9 798 123 456" value="9 798 123 456" required autocomplete="tel">' +
                      '</div>' +
                    '</div>' +
                  '</div>') +

              '<div style="background:var(--cream);border:1px solid rgba(197,155,109,0.3);border-radius:var(--r-md);padding:10px 12px;font-size:12px;color:var(--text-muted);display:flex;align-items:flex-start;gap:8px;">' +
                RH.icon('info', 'icon-sm', { cls: 't-burgundy' }) +
                '<span>We will send a 6-digit verification code to authenticate your identity before creating a new password.</span>' +
              '</div>' +

              '<button type="submit" class="btn btn-primary auth-submit-btn">' +
                '<span>Send Verification Code</span> ' + RH.icon('arrow-right', 'icon-sm') +
              '</button>' +
            '</form>' +

            '<div class="auth-card-foot">' +
              '<span>Remember your credentials? </span>' +
              '<button type="button" class="auth-switch-link" data-nav="U10">Back to Sign In</button>' +
            '</div>';
        }

        /* ---------------- STEP 2: VERIFY OTP ---------------- */
        else if (currentStep === 'verify') {
          bodyHtml =
            '<div class="auth-header">' +
              '<div class="auth-logo-badge" style="background:linear-gradient(135deg,#1E3A8A 0%,#0F172A 100%);border-color:#60A5FA;">' +
                '<span class="auth-logo-mark" style="color:#93C5FD;">' + RH.icon('shield-check', 'icon-lg') + '</span>' +
              '</div>' +
              '<h1 class="auth-title">Enter 6-Digit Code</h1>' +
              '<p class="auth-subtitle">We sent a verification code to <strong style="color:var(--ink);">' + targetIdentifier + '</strong>.</p>' +
            '</div>' +

            '<form class="auth-form" id="form-verify">' +
              '<div class="field">' +
                '<label style="text-align:center;display:block;margin-bottom:8px;">Verification Security Code</label>' +
                '<div style="display:flex;justify-content:center;gap:8px;" id="otp-inputs-wrap">' +
                  [0, 1, 2, 3, 4, 5].map(function (i) {
                    return '<input type="text" maxlength="1" pattern="[0-9]" inputmode="numeric" class="input otp-digit-box" data-otp-idx="' + i + '" value="' + (otpCode[i] || '') + '" style="width:46px;height:52px;text-align:center;font-size:20px;font-weight:700;padding:0;" required>';
                  }).join('') +
                '</div>' +
              '</div>' +

              /* Quick fill helper for review/demo testing */
              '<div style="text-align:center;margin-top:2px;">' +
                '<button type="button" id="btn-autofill-otp" class="btn btn-ghost btn-sm" style="font-size:11.5px;color:var(--burgundy);padding:4px 8px;">' +
                  RH.icon('sparkles', 'icon-sm') + ' Autofill Demo Code (849201)' +
                '</button>' +
              '</div>' +

              '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--cream);border-radius:var(--r-md);font-size:12px;color:var(--text-muted);">' +
                '<span>Didn\'t receive code?</span>' +
                '<button type="button" id="btn-resend-otp" class="auth-switch-link" style="font-size:12px;" ' + (resendCooldown > 0 ? 'disabled style="opacity:0.6;cursor:not-allowed;"' : '') + '>' +
                  'Resend Code <span id="resend-countdown">' + (resendCooldown > 0 ? '(' + resendCooldown + 's)' : '') + '</span>' +
                '</button>' +
              '</div>' +

              '<button type="submit" class="btn btn-primary auth-submit-btn">' +
                '<span>Verify &amp; Continue</span> ' + RH.icon('arrow-right', 'icon-sm') +
              '</button>' +
            '</form>' +

            '<div class="auth-card-foot">' +
              '<button type="button" class="auth-switch-link" id="btn-back-request">← Change Email or Phone</button>' +
            '</div>';
        }

        /* ---------------- STEP 3: NEW PASSWORD ---------------- */
        else if (currentStep === 'newpass') {
          bodyHtml =
            '<div class="auth-header">' +
              '<div class="auth-logo-badge" style="background:linear-gradient(135deg,#064E3B 0%,#022C22 100%);border-color:#34D399;">' +
                '<span class="auth-logo-mark" style="color:#6EE7B7;">' + RH.icon('unlock', 'icon-lg') + '</span>' +
              '</div>' +
              '<h1 class="auth-title">Create New Password</h1>' +
              '<p class="auth-subtitle">Your identity has been verified. Choose a strong new password for your ReserveHub account.</p>' +
            '</div>' +

            '<form class="auth-form" id="form-newpass">' +
              '<div class="field">' +
                '<label for="new-pass">New Password</label>' +
                '<div class="input-wrap has-pwd-toggle">' +
                  RH.icon('lock', 'icon-sm') +
                  '<input type="password" id="new-pass" class="input" placeholder="At least 8 characters" required minlength="8" autocomplete="new-password">' +
                  '<button type="button" class="pwd-toggle-btn" data-pwd-toggle="new-pass" aria-label="Show password" title="Show password">' +
                    RH.icon('eye', 'icon-sm') +
                  '</button>' +
                '</div>' +
                /* Strength bar */
                '<div style="margin-top:6px;">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--text-muted);margin-bottom:4px;">' +
                    '<span>Password strength:</span>' +
                    '<strong id="pass-strength-label" style="color:#EF4444;">Too short</strong>' +
                  '</div>' +
                  '<div style="height:4px;width:100%;background:#E2E8F0;border-radius:2px;overflow:hidden;display:flex;gap:3px;">' +
                    '<div id="bar-1" style="flex:1;background:#EF4444;transition:background 0.2s;"></div>' +
                    '<div id="bar-2" style="flex:1;background:#E2E8F0;transition:background 0.2s;"></div>' +
                    '<div id="bar-3" style="flex:1;background:#E2E8F0;transition:background 0.2s;"></div>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<div class="field">' +
                '<label for="confirm-new-pass">Confirm New Password</label>' +
                '<div class="input-wrap has-pwd-toggle">' +
                  RH.icon('lock', 'icon-sm') +
                  '<input type="password" id="confirm-new-pass" class="input" placeholder="Re-enter new password" required minlength="8" autocomplete="new-password">' +
                  '<button type="button" class="pwd-toggle-btn" data-pwd-toggle="confirm-new-pass" aria-label="Show password" title="Show password">' +
                    RH.icon('eye', 'icon-sm') +
                  '</button>' +
                '</div>' +
              '</div>' +

              '<div style="background:var(--cream);border:1px solid rgba(197,155,109,0.3);border-radius:var(--r-md);padding:10px 12px;font-size:11.5px;color:var(--text-muted);display:grid;gap:4px;">' +
                '<div id="req-len" style="display:flex;align-items:center;gap:6px;"><span style="color:#94A3B8;">○</span> Minimum 8 characters</div>' +
                '<div id="req-num" style="display:flex;align-items:center;gap:6px;"><span style="color:#94A3B8;">○</span> Contains at least 1 number or symbol</div>' +
              '</div>' +

              '<button type="submit" class="btn btn-primary auth-submit-btn">' +
                '<span>Save &amp; Update Password</span> ' + RH.icon('check', 'icon-sm') +
              '</button>' +
            '</form>' +

            '<div class="auth-card-foot">' +
              '<button type="button" class="auth-switch-link" data-nav="U10">Cancel and Return to Sign In</button>' +
            '</div>';
        }

        /* ---------------- STEP 4: SUCCESS ---------------- */
        else if (currentStep === 'success') {
          bodyHtml =
            '<div class="auth-header" style="margin-bottom:16px;">' +
              '<div class="auth-logo-badge" style="background:linear-gradient(135deg,#065F46 0%,#047857 100%);border-color:#34D399;width:64px;height:64px;border-radius:20px;">' +
                '<span class="auth-logo-mark" style="color:#FFFFFF;font-size:32px;">✓</span>' +
              '</div>' +
              '<h1 class="auth-title" style="font-size:24px;color:#065F46;">Password Reset Complete</h1>' +
              '<p class="auth-subtitle">Your password has been successfully updated. You can now sign in with your new credentials.</p>' +
            '</div>' +

            '<div style="background:#ECFDF5;border:1px solid #A7F3D0;border-radius:var(--r-lg);padding:16px;margin-bottom:20px;text-align:center;">' +
              '<div style="font-size:13px;font-weight:700;color:#065F46;margin-bottom:4px;">Account Security Updated</div>' +
              '<div style="font-size:12px;color:#047857;">Active sessions on other devices have been securely refreshed.</div>' +
            '</div>' +

            '<button type="button" class="btn btn-primary auth-submit-btn" id="btn-goto-signin">' +
              RH.icon('lock', 'icon-sm') +
              '<span>Sign In with New Password</span> ' + RH.icon('arrow-right', 'icon-sm') +
            '</button>' +

            '<div class="auth-card-foot">' +
              '<span>Need further assistance? </span>' +
              '<a href="tel:+959798123456" class="auth-switch-link" style="text-decoration:none;">Contact Concierge Desk</a>' +
            '</div>';
        }

        root.innerHTML =
          '<div class="page auth-page anim-up" style="max-width:480px;margin:30px auto 60px;padding:0 16px;">' +
            '<div class="auth-card">' +
              (currentStep !== 'success' ? stepIndicatorHtml : '') +
              bodyHtml +
            '</div>' +

            /* Benefits Footer */
            '<div class="auth-benefits">' +
              '<div class="auth-benefit-item">' +
                RH.icon('shield-check', 'icon-sm') +
                '<span>256-Bit Encrypted Recovery</span>' +
              '</div>' +
              '<div class="auth-benefit-item">' +
                RH.icon('sparkles', 'icon-sm') +
                '<span>Instant Verified Access</span>' +
              '</div>' +
            '</div>' +
          '</div>';

        bindEvents();
      }

      function bindEvents() {
        /* Step 1 Handlers */
        var tabEmail = document.getElementById('tab-method-email');
        var tabSms = document.getElementById('tab-method-sms');
        if (tabEmail) {
          tabEmail.addEventListener('click', function () {
            resetMethod = 'email';
            render();
          });
        }
        if (tabSms) {
          tabSms.addEventListener('click', function () {
            resetMethod = 'sms';
            render();
          });
        }

        var formRequest = document.getElementById('form-request');
        if (formRequest) {
          formRequest.addEventListener('submit', function (e) {
            e.preventDefault();
            if (resetMethod === 'email') {
              var emailInput = document.getElementById('reset-email');
              targetIdentifier = emailInput ? emailInput.value.trim() : 'phyo.win@example.com';
            } else {
              var code = document.getElementById('reset-country-code') ? document.getElementById('reset-country-code').value : '+95';
              var phone = document.getElementById('reset-phone') ? document.getElementById('reset-phone').value.trim() : '9 798 123 456';
              targetIdentifier = code + ' ' + phone;
            }
            RH.toast('Security code dispatched to ' + targetIdentifier);
            currentStep = 'verify';
            startCooldown();
            render();
          });
        }

        /* Step 2 Handlers */
        var formVerify = document.getElementById('form-verify');
        var btnAutofill = document.getElementById('btn-autofill-otp');
        var btnResend = document.getElementById('btn-resend-otp');
        var btnBackReq = document.getElementById('btn-back-request');
        var otpInputs = document.querySelectorAll('.otp-digit-box');

        otpInputs.forEach(function (inp, idx) {
          inp.addEventListener('input', function () {
            var val = inp.value.replace(/[^0-9]/g, '');
            inp.value = val;
            otpCode[idx] = val;
            if (val && idx < 5) {
              var nextInp = document.querySelector('.otp-digit-box[data-otp-idx="' + (idx + 1) + '"]');
              if (nextInp) nextInp.focus();
            }
          });

          inp.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && !inp.value && idx > 0) {
              var prevInp = document.querySelector('.otp-digit-box[data-otp-idx="' + (idx - 1) + '"]');
              if (prevInp) {
                prevInp.focus();
                prevInp.value = '';
                otpCode[idx - 1] = '';
              }
            }
          });

          inp.addEventListener('paste', function (e) {
            e.preventDefault();
            var pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '');
            if (pasteData) {
              for (var j = 0; j < 6; j++) {
                var char = pasteData.charAt(j) || '';
                otpCode[j] = char;
                var digitInp = document.querySelector('.otp-digit-box[data-otp-idx="' + j + '"]');
                if (digitInp) digitInp.value = char;
              }
              var lastInp = document.querySelector('.otp-digit-box[data-otp-idx="5"]');
              if (lastInp) lastInp.focus();
            }
          });
        });

        if (btnAutofill) {
          btnAutofill.addEventListener('click', function () {
            var sample = '849201';
            for (var k = 0; k < 6; k++) {
              otpCode[k] = sample.charAt(k);
              var dInp = document.querySelector('.otp-digit-box[data-otp-idx="' + k + '"]');
              if (dInp) dInp.value = sample.charAt(k);
            }
            RH.toast('Demo verification code (849201) entered');
          });
        }

        if (btnResend) {
          btnResend.addEventListener('click', function () {
            if (resendCooldown > 0) return;
            startCooldown();
            render();
            RH.toast('A new security code has been dispatched to ' + targetIdentifier);
          });
        }

        if (btnBackReq) {
          btnBackReq.addEventListener('click', function () {
            currentStep = 'request';
            render();
          });
        }

        if (formVerify) {
          formVerify.addEventListener('submit', function (e) {
            e.preventDefault();
            var codeStr = otpCode.join('');
            if (codeStr.length < 6) {
              RH.toast('Please enter the full 6-digit verification code', 'error');
              return;
            }
            RH.toast('Identity verified successfully!');
            currentStep = 'newpass';
            render();
          });
        }

        /* Step 3 Handlers */
        var formNewPass = document.getElementById('form-newpass');
        var newPassInput = document.getElementById('new-pass');
        var confirmPassInput = document.getElementById('confirm-new-pass');

        if (newPassInput) {
          newPassInput.addEventListener('input', function () {
            var val = newPassInput.value;
            var bar1 = document.getElementById('bar-1');
            var bar2 = document.getElementById('bar-2');
            var bar3 = document.getElementById('bar-3');
            var lbl = document.getElementById('pass-strength-label');
            var reqLen = document.getElementById('req-len');
            var reqNum = document.getElementById('req-num');

            var hasLen = val.length >= 8;
            var hasNum = /[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(val);

            if (reqLen) {
              reqLen.innerHTML = hasLen
                ? '<span style="color:#10B981;font-weight:700;">✓</span> Minimum 8 characters'
                : '<span style="color:#94A3B8;">○</span> Minimum 8 characters';
            }
            if (reqNum) {
              reqNum.innerHTML = hasNum
                ? '<span style="color:#10B981;font-weight:700;">✓</span> Contains at least 1 number or symbol'
                : '<span style="color:#94A3B8;">○</span> Contains at least 1 number or symbol';
            }

            if (!val || val.length < 4) {
              if (lbl) { lbl.textContent = 'Too short'; lbl.style.color = '#EF4444'; }
              if (bar1) bar1.style.background = '#EF4444';
              if (bar2) bar2.style.background = '#E2E8F0';
              if (bar3) bar3.style.background = '#E2E8F0';
            } else if (hasLen && hasNum) {
              if (lbl) { lbl.textContent = 'Strong'; lbl.style.color = '#10B981'; }
              if (bar1) bar1.style.background = '#10B981';
              if (bar2) bar2.style.background = '#10B981';
              if (bar3) bar3.style.background = '#10B981';
            } else {
              if (lbl) { lbl.textContent = 'Medium'; lbl.style.color = '#F59E0B'; }
              if (bar1) bar1.style.background = '#F59E0B';
              if (bar2) bar2.style.background = '#F59E0B';
              if (bar3) bar3.style.background = '#E2E8F0';
            }
          });
        }

        if (formNewPass) {
          formNewPass.addEventListener('submit', function (e) {
            e.preventDefault();
            var p1 = newPassInput ? newPassInput.value : '';
            var p2 = confirmPassInput ? confirmPassInput.value : '';

            if (p1.length < 8) {
              RH.toast('Password must be at least 8 characters long', 'error');
              return;
            }
            if (p1 !== p2) {
              RH.toast('Passwords do not match. Please re-enter.', 'error');
              return;
            }

            RH.toast('Password updated successfully!');
            currentStep = 'success';
            render();
          });
        }

        /* Step 4 Handlers */
        var btnGotoSignIn = document.getElementById('btn-goto-signin');
        if (btnGotoSignIn) {
          btnGotoSignIn.addEventListener('click', function () {
            RH.router.navigate('U10');
          });
        }
      }

      render();
    }
  });
})(window.RH = window.RH || {});
