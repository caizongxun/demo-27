(function () {
  'use strict';

  var THEME_KEY = 'mj_theme_v1';
  var VALID_THEMES = ['travertine-day', 'sandstone-dusk', 'aegean-night'];
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Cross-Page Theme Persistence */
  function applyTheme(theme) {
    if (VALID_THEMES.indexOf(theme) === -1) theme = 'travertine-day';
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    var buttons = document.querySelectorAll('[data-theme-pick]');
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute('data-theme-pick') === theme;
      buttons[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  var initialTheme = document.documentElement.getAttribute('data-theme') || 'travertine-day';
  try {
    var saved = localStorage.getItem(THEME_KEY);
    if (VALID_THEMES.indexOf(saved) !== -1) initialTheme = saved;
  } catch (e) {}
  applyTheme(initialTheme);

  var themeBtns = document.querySelectorAll('[data-theme-pick]');
  for (var t = 0; t < themeBtns.length; t++) {
    themeBtns[t].addEventListener('click', function () {
      applyTheme(this.getAttribute('data-theme-pick'));
    });
  }

  /* 2. Header Scroll Elevation & Mobile Drawer */
  var header = document.querySelector('.mj-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 12) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    }, { passive: true });
  }

  var menuBtn = document.getElementById('mjMenuBtn');
  var drawer = document.getElementById('mjMobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
  }

  /* 3. Designed Cross-Page Transition Veil */
  var veil = document.getElementById('mjVeil');
  var pageLinks = document.querySelectorAll('a[data-mj-nav]');
  for (var p = 0; p < pageLinks.length; p++) {
    pageLinks[p].addEventListener('click', function (ev) {
      var href = this.getAttribute('href');
      if (!href || href.charAt(0) === '#' || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
      if (reducedMotion || !veil) return;
      ev.preventDefault();
      veil.classList.add('is-active');
      window.setTimeout(function () {
        window.location.href = href;
      }, 210);
    });
  }
  window.addEventListener('pageshow', function () {
    if (veil) veil.classList.remove('is-active');
  });

  /* 4. Gentle rAF Hero Parallax (Index) */
  var parallaxImg = document.querySelector('[data-mj-parallax]');
  if (parallaxImg && !reducedMotion) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var shift = Math.min(14, Math.max(0, window.scrollY * 0.035));
          parallaxImg.style.transform = 'translateY(' + shift.toFixed(1) + 'px) scale(1.03)';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* 5. Latitude Unfurl Scroll Reveal */
  var revealCards = document.querySelectorAll('[data-mj-reveal]');
  if (revealCards.length) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      for (var r = 0; r < revealCards.length; r++) revealCards[r].classList.add('is-revealed');
    } else {
      var io = new IntersectionObserver(function (entries) {
        for (var e = 0; e < entries.length; e++) {
          if (entries[e].isIntersecting) {
            entries[e].target.classList.add('is-revealed');
            io.unobserve(entries[e].target);
          }
        }
      }, { threshold: 0.16 });
      for (var k = 0; k < revealCards.length; k++) io.observe(revealCards[k]);
    }
  }

  /* 6. Index Compass Coordinate Ticker */
  var COMPASS_DATA = {
    amalfi: {
      note: 'Private limestone villa overlooking Ravello, Riva Aquarama coastal crossing, and sunset cellar harvest.',
      season: 'May – Oct',
      pace: '8 Nights',
      ratio: '1 : 2 Guests'
    },
    kyoto: {
      note: 'After-hours moss temple tea ceremony, private cedar pavilion stay, and Seto Inland Sea art crossing.',
      season: 'Mar – Nov',
      pace: '10 Nights',
      ratio: '1 : 2 Guests'
    },
    patagonia: {
      note: 'Glacial lake timber sanctuary, private glaciologist ridge walk, and Patagonian estancia fire table.',
      season: 'Nov – Mar',
      pace: '9 Nights',
      ratio: '1 : 3 Guests'
    },
    morocco: {
      note: 'Full zellige riad buyout in Marrakech, Atlas valley cedar picnic, and private desert astronomer dusk.',
      season: 'Sep – May',
      pace: '7 Nights',
      ratio: '1 : 2 Guests'
    }
  };

  var compassPills = document.querySelectorAll('[data-compass-pick]');
  var cNote = document.getElementById('mjCompassNote');
  var cSeason = document.getElementById('mjCompassSeason');
  var cPace = document.getElementById('mjCompassPace');
  var cRatio = document.getElementById('mjCompassRatio');

  if (compassPills.length && cNote) {
    for (var c = 0; c < compassPills.length; c++) {
      compassPills[c].addEventListener('click', function () {
        var key = this.getAttribute('data-compass-pick');
        var item = COMPASS_DATA[key];
        if (!item) return;
        for (var j = 0; j < compassPills.length; j++) {
          compassPills[j].setAttribute('aria-selected', compassPills[j] === this ? 'true' : 'false');
        }
        cNote.textContent = item.note;
        if (cSeason) cSeason.textContent = item.season;
        if (cPace) cPace.textContent = item.pace;
        if (cRatio) cRatio.textContent = item.ratio;
      });
    }
  }

  /* 7. Itineraries Page Animated Region Tabs */
  var regionTabs = document.querySelectorAll('[data-region-tab]');
  var regionPanels = document.querySelectorAll('[data-region-panel]');

  function activateRegion(slug) {
    for (var i = 0; i < regionTabs.length; i++) {
      var on = regionTabs[i].getAttribute('data-region-tab') === slug;
      regionTabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    for (var j = 0; j < regionPanels.length; j++) {
      var show = regionPanels[j].getAttribute('data-region-panel') === slug;
      regionPanels[j].classList.toggle('is-active', show);
      regionPanels[j].hidden = !show;
    }
  }

  if (regionTabs.length && regionPanels.length) {
    for (var rt = 0; rt < regionTabs.length; rt++) {
      regionTabs[rt].addEventListener('click', function () {
        activateRegion(this.getAttribute('data-region-tab'));
      });
    }
    var hashRegion = (window.location.hash || '').replace('#', '');
    if (hashRegion && document.querySelector('[data-region-tab="' + hashRegion + '"]')) {
      activateRegion(hashRegion);
    }
  }

  /* 8. Bespoke Page Journey Budget Calculator */
  var nightsSlider = document.getElementById('mjNightsRange');
  var nightsVal = document.getElementById('mjNightsVal');
  var totalOut = document.getElementById('mjTotalOut');
  var nightlyOut = document.getElementById('mjNightlyOut');
  var conciergeOut = document.getElementById('mjConciergeOut');
  var barStays = document.getElementById('mjBarStays');
  var barAccess = document.getElementById('mjBarAccess');
  var barTransit = document.getElementById('mjBarTransit');
  var lblStays = document.getElementById('mjLblStays');
  var lblAccess = document.getElementById('mjLblAccess');
  var lblTransit = document.getElementById('mjLblTransit');

  if (nightsSlider && totalOut) {
    var calcState = {
      nights: parseInt(nightsSlider.value, 10) || 9,
      guests: 2,
      regionRate: 1450,
      tierMult: 1.0
    };

    function fmtUsd(num) {
      return '$' + Math.round(num).toLocaleString('en-US');
    }

    function updateEstimate() {
      var perGuestNight = calcState.regionRate * calcState.tierMult;
      var total = perGuestNight * calcState.nights * calcState.guests;
      var staysPct = calcState.tierMult > 1.3 ? 54 : 58;
      var accessPct = calcState.tierMult > 1.3 ? 26 : 27;
      var transitPct = 100 - staysPct - accessPct;

      if (nightsVal) nightsVal.textContent = calcState.nights + ' nights';
      totalOut.textContent = fmtUsd(total);
      if (nightlyOut) nightlyOut.textContent = fmtUsd(perGuestNight) + ' / guest / night';
      if (conciergeOut) conciergeOut.textContent = calcState.guests + ' guests · Dedicated Curator';

      if (barStays) barStays.style.width = staysPct + '%';
      if (barAccess) barAccess.style.width = accessPct + '%';
      if (barTransit) barTransit.style.width = transitPct + '%';
      if (lblStays) lblStays.textContent = fmtUsd(total * staysPct / 100);
      if (lblAccess) lblAccess.textContent = fmtUsd(total * accessPct / 100);
      if (lblTransit) lblTransit.textContent = fmtUsd(total * transitPct / 100);
    }

    nightsSlider.addEventListener('input', function () {
      calcState.nights = parseInt(this.value, 10) || 9;
      updateEstimate();
    });

    function bindGroup(selector, prop, parseFn) {
      var els = document.querySelectorAll(selector);
      for (var i = 0; i < els.length; i++) {
        els[i].addEventListener('click', function () {
          for (var j = 0; j < els.length; j++) {
            els[j].setAttribute('aria-pressed', els[j] === this ? 'true' : 'false');
          }
          calcState[prop] = parseFn(this.getAttribute(selector.replace(/[\[\]]/g, '')));
          updateEstimate();
        });
      }
    }

    bindGroup('[data-mj-guests]', 'guests', function (v) { return parseInt(v, 10); });
    bindGroup('[data-mj-rate]', 'regionRate', function (v) { return parseFloat(v); });
    bindGroup('[data-mj-tier]', 'tierMult', function (v) { return parseFloat(v); });
    updateEstimate();
  }

  /* 9. Bespoke Consultation Form */
  var form = document.getElementById('mjInquiryForm');
  var statusBox = document.getElementById('mjInquiryStatus');
  if (form && statusBox) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = (document.getElementById('mjFullName').value || '').trim();
      var email = (document.getElementById('mjEmail').value || '').trim();
      var region = (document.getElementById('mjRegionSelect').value || '').trim();
      if (!name || !email || email.indexOf('@') === -1) {
        statusBox.className = 'status-box is-error';
        statusBox.textContent = 'Please provide your full name and a valid email address so a senior curator can prepare your private dossier.';
        return;
      }
      var code = 'MJ-' + String(2400 + ((name.length * 137 + email.length * 53) % 7200));
      statusBox.className = 'status-box is-shown';
      statusBox.textContent = 'Dossier ' + code + ' opened for ' + name + ' (' + region + '). Your private travel curator will respond within 24 hours.';
      form.reset();
    });
  }
})();
