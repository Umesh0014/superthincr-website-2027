(function () {
  'use strict';

  var VERTEX = [
    'attribute vec2 position;',
    'void main() { gl_Position = vec4(position, 0.0, 1.0); }',
  ].join('\n');

  var FRAGMENT = [
    'precision highp float;',
    'uniform vec3 base, accent, ink;',
    'uniform vec4 view, field;',
    'vec2 hash(vec2 p) {',
    '  vec3 q = fract(p.xyx * vec3(0.1031, 0.103, 0.0973)); q += dot(q, q.yzx + 33.33);',
    '  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;',
    '}',
    'float noise(vec2 p) {',
    '  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), e = vec2(1, 0);',
    '  return mix(mix(dot(hash(i), f), dot(hash(i + e), f - e), u.x),',
    '    mix(dot(hash(i + e.yx), f - e.yx), dot(hash(i + 1.0), f - 1.0), u.x), u.y);',
    '}',
    'float fbm(vec2 p) {',
    '  float sum = 0.0;',
    '  for (int i = 0; i < 4; i++) {',
    '    sum += 0.5 * pow(0.45, float(i)) * noise(p);',
    '    p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7);',
    '  }',
    '  return sum;',
    '}',
    'void main() {',
    '  vec2 uv = (gl_FragCoord.xy - 0.5 * view.xy) / min(view.x, view.y), d = uv - view.zw;',
    '  float near = field.w * exp(-dot(d, d) * 5.0), t = field.x * 0.04;',
    '  vec2 p = (uv - d * near * 0.5) * 0.85 / field.y;',
    '  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));',
    '  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.6 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.5 * t));',
    '  float v = clamp(0.5 + 1.8 * fbm(p + 2.4 * r), 0.0, 1.0), lift = v + 0.9 * (length(r) - 0.15);',
    '  float light = smoothstep(0.35, 0.7, dot(base, vec3(0.2126, 0.7152, 0.0722)));',
    '  vec3 shade = mix(base * 0.7, mix(base, ink, 0.08), light);',
    '  vec3 color = mix(shade, mix(base, accent, mix(0.12, 0.08, light)), smoothstep(0.2, 0.8, v));',
    '  float halo = pow(smoothstep(0.3, 1.0, lift), 2.0), core = pow(smoothstep(0.7, 1.05, lift), 2.0);',
    '  float glow = (halo + core) * 0.75 * mix(1.0, 0.7, light) + near * 0.3;',
    '  color = mix(color, accent, clamp(glow * field.z, 0.0, 1.0));',
    '  float sheen = exp(-abs(q.x - q.y) * 18.0) * smoothstep(0.3, 0.8, v) * mix(0.1, 0.05, light);',
    '  color = mix(color, ink, core * core * mix(0.4, 0.0, light) * field.z + sheen);',
    '  color = mix(color, shade, smoothstep(0.35, 1.25, length(uv)) * 0.5);',
    '  gl_FragColor = vec4(color + hash(gl_FragCoord.xy + fract(field.x) * 61.0).x / 170.0, 1.0);',
    '}',
  ].join('\n');

  var SETTINGS = {
    accent: [101 / 255, 163 / 255, 13 / 255],
    base: [252 / 255, 254 / 255, 235 / 255],
    ink: [20 / 255, 21 / 255, 21 / 255],
    intensity: 0.85,
    scale: 1,
    speed: 1,
  };

  function shader(gl, kind, source) {
    var item = gl.createShader(kind);
    if (!item) return null;
    gl.shaderSource(item, source);
    gl.compileShader(item);
    if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) {
      gl.deleteShader(item);
      return null;
    }
    return item;
  }

  function scene(gl) {
    var vertex = shader(gl, gl.VERTEX_SHADER, VERTEX);
    var fragment = shader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    var program = gl.createProgram();
    var buffer = gl.createBuffer();
    if (!(vertex && fragment && program && buffer)) return null;

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, 'position');
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
      return null;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    return {
      buffer: buffer,
      program: program,
      uniform: {
        accent: gl.getUniformLocation(program, 'accent'),
        base: gl.getUniformLocation(program, 'base'),
        field: gl.getUniformLocation(program, 'field'),
        ink: gl.getUniformLocation(program, 'ink'),
        view: gl.getUniformLocation(program, 'view'),
      },
    };
  }

  function mount() {
    var hero = document.querySelector('.superthincr-sinta-case .cs_section-hero');
    if (!hero || hero.querySelector('[data-sinta-hero-shader]')) return;

    var canvas = document.createElement('canvas');
    canvas.className = 'sinta-hero-shader-canvas';
    canvas.dataset.sintaHeroShader = '';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.tabIndex = -1;
    hero.insertBefore(canvas, hero.firstChild);

    var gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: 'low-power',
    });
    var current = gl && scene(gl);
    if (!(gl && current)) {
      canvas.hidden = true;
      hero.dataset.shaderRenderer = 'css';
      return;
    }

    hero.dataset.shaderRenderer = 'webgl';
    gl.uniform3fv(current.uniform.base, SETTINGS.base);
    gl.uniform3fv(current.uniform.accent, SETTINGS.accent);
    gl.uniform3fv(current.uniform.ink, SETTINGS.ink);

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var pointer = { over: false, pull: 0, x: 0, y: 0 };
    var frame = 0;
    var last = 0;
    var time = 80;
    var onScreen = true;

    function size() {
      var box = hero.getBoundingClientRect();
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      var area = Math.max(1, box.width * box.height * ratio * ratio);
      var fit = ratio * Math.min(1, Math.sqrt(2000000 / area));
      var width = Math.max(1, Math.floor(box.width * fit));
      var height = Math.max(1, Math.floor(box.height * fit));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      return { height: height, width: width };
    }

    function aim(event) {
      var box = hero.getBoundingClientRect();
      var side = Math.max(1, Math.min(box.width, box.height));
      if (event) {
        pointer.x = (event.clientX - box.left - box.width / 2) / side;
        pointer.y = (box.top + box.height / 2 - event.clientY) / side;
        pointer.over = true;
      } else {
        pointer.over = false;
      }
    }

    function draw(now) {
      var running = onScreen && !document.hidden && !reduced.matches;
      var step = running && last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = running ? now : 0;
      time += step * SETTINGS.speed;
      pointer.pull += ((pointer.over ? 1 : 0) - pointer.pull) * (1 - Math.exp(-step * 3));

      var pixels = size();
      gl.viewport(0, 0, pixels.width, pixels.height);
      gl.uniform4fv(current.uniform.view, [
        pixels.width,
        pixels.height,
        pointer.x,
        pointer.y,
      ]);
      gl.uniform4fv(current.uniform.field, [
        time,
        SETTINGS.scale,
        SETTINGS.intensity,
        pointer.pull,
      ]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = running ? window.requestAnimationFrame(draw) : 0;
    }

    function wake() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    hero.addEventListener('pointermove', aim, { passive: true });
    hero.addEventListener('pointerleave', function () { aim(null); }, { passive: true });
    document.addEventListener('visibilitychange', wake);
    reduced.addEventListener('change', wake);
    window.addEventListener('resize', wake, { passive: true });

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
