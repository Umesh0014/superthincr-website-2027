(function () {
  'use strict';

  var SETTINGS = {
    aberration: 3,
    density: 15,
    opacity: 0.9,
    speed: 1.5,
  };

  function mount() {
    var hero = document.querySelector('.superthincr-sinta-case .cs_section-hero');
    if (!hero || hero.querySelector('[data-sinta-hero-shader]')) return;

    var canvas = document.createElement('canvas');
    canvas.className = 'sinta-hero-shader-canvas';
    canvas.dataset.sintaHeroShader = '';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.tabIndex = -1;
    hero.insertBefore(canvas, hero.firstChild);

    var context = canvas.getContext('2d', { alpha: true });
    if (!context) {
      canvas.hidden = true;
      return;
    }

    var width = 1;
    var height = 1;
    var time = 0;
    var frame = 0;
    var last = 0;
    var onScreen = true;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function noise(x, tick) {
      return (
        Math.sin(x * 0.01 + tick) +
        Math.sin(x * 0.03 + tick * 2) * 0.5 +
        Math.sin(x * 0.1 + tick * 4) * 0.25
      ) / 1.75;
    }

    function resize() {
      var box = hero.getBoundingClientRect();
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(box.width));
      height = Math.max(1, Math.round(box.height));
      var pixelWidth = Math.max(1, Math.round(width * ratio));
      var pixelHeight = Math.max(1, Math.round(height * ratio));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function drawBeam(x, tick, color, widthModifier) {
      var variation = noise(x, tick * 0.5);
      var beamHeight = height * (0.6 + variation * 0.4);
      var beamWidth = (width / SETTINGS.density) * widthModifier;
      var gradient = context.createLinearGradient(x, height, x, height - beamHeight);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      context.fillStyle = gradient;
      context.beginPath();
      context.moveTo(x - beamWidth / 2, height);
      context.lineTo(x + beamWidth / 2, height);
      context.lineTo(x + beamWidth, height - beamHeight);
      context.lineTo(x - beamWidth, height - beamHeight);
      context.closePath();
      context.fill();
    }

    function render() {
      resize();
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'screen';
      var spacing = width / SETTINGS.density;

      for (var index = 0; index <= SETTINGS.density; index += 1) {
        var x = index * spacing;
        var redAlpha = SETTINGS.opacity * (0.5 + 0.5 * Math.cos(index * 0.5 + time));
        drawBeam(
          x - SETTINGS.aberration,
          time + index * 0.1,
          'rgba(255, 0, 0, ' + redAlpha * 0.5 + ')',
          1.5,
        );

        var blueAlpha = SETTINGS.opacity * (0.5 + 0.5 * Math.sin(index * 0.6 + time * 1.1));
        drawBeam(
          x + SETTINGS.aberration,
          time + index * 0.12 + 10,
          'rgba(0, 50, 255, ' + blueAlpha * 0.5 + ')',
          1.5,
        );

        var coreAlpha = SETTINGS.opacity * (0.6 + 0.4 * Math.sin(index * 0.3 - time));
        drawBeam(
          x,
          time + index * 0.1 + 5,
          'rgba(200, 255, 255, ' + coreAlpha * 0.3 + ')',
          0.8,
        );
      }
      context.globalCompositeOperation = 'source-over';
    }

    function draw(now) {
      var running = onScreen && !document.hidden && !reducedMotion.matches;
      var elapsed = running && last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = running ? now : 0;
      time += elapsed * SETTINGS.speed;
      render();
      frame = running ? window.requestAnimationFrame(draw) : 0;
    }

    function wake() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', wake);
    window.addEventListener('resize', wake, { passive: true });
    if (typeof reducedMotion.addEventListener === 'function') {
      reducedMotion.addEventListener('change', wake);
    }
    if ('ResizeObserver' in window) {
      new ResizeObserver(wake).observe(hero);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var latest = entries[entries.length - 1];
        onScreen = latest ? latest.isIntersecting : onScreen;
        wake();
      }).observe(hero);
    }

    wake();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
