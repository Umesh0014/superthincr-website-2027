// Adapted from Kokonutd's Beams Background for the static TA case study.
(() => {
  const canvas = document.querySelector('.ta-beams');
  const context = canvas?.getContext('2d');
  if (!context) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let frame;
  let last = 0;
  let beams = [];

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    // A soft glow only needs a low-resolution drawing surface.
    canvas.width = Math.ceil(width / 3);
    canvas.height = Math.ceil(height / 3);
    context.setTransform(1 / 3, 0, 0, 1 / 3, 0, 0);
    const length = height * 2.5;
    beams = Array.from({ length: 30 }, (_, index) => {
      const angle = (-35 + Math.random() * 10) * Math.PI / 180;
      const gradient = context.createLinearGradient(0, 0, 0, length);
      const hue = 190 + index * 70 / 30;
      for (const [stop, alpha] of [[0, 0], [.1, .5], [.4, 1], [.6, 1], [.9, .5], [1, 0]]) {
        gradient.addColorStop(stop, `hsla(${hue}, 85%, 65%, ${alpha})`);
      }
      return {
        x: (index + Math.random()) * width / 30,
        y: height * (1.1 - Math.random() * 3.4),
        angle, gradient, length,
        width: Math.min(width * .22, 100 + Math.random() * 100),
        speed: 30 + Math.random() * 24,
        opacity: .2 + Math.random() * .1,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 1.2 + Math.random() * 1.8,
      };
    });
    draw(0);
  }

  function draw(dt) {
    const height = canvas.clientHeight;
    context.clearRect(0, 0, canvas.width * 3, canvas.height * 3);
    for (const beam of beams) {
      beam.y -= beam.speed * dt;
      if (beam.y < -beam.length - 40) beam.y = height + 40;
      beam.pulse += beam.pulseSpeed * dt;
      context.save();
      context.translate(beam.x + beam.y * Math.tan(beam.angle), beam.y);
      context.rotate(beam.angle);
      context.globalAlpha = beam.opacity * (.8 + .2 * Math.sin(beam.pulse));
      context.fillStyle = beam.gradient;
      context.fillRect(-beam.width / 2, 0, beam.width, beam.length);
      context.restore();
    }
  }

  function animate(now) {
    if (now - last >= 32) {
      draw(Math.min((now - last) / 1000, .1));
      last = now;
    }
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(animate);
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
})();
