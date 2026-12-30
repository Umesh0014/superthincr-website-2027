(function () {
  'use strict';

  var VERTEX = [
    'attribute vec2 a_position;',
    'void main() {',
    '  gl_Position = vec4(a_position, 0.0, 1.0);',
    '}',
  ].join('\n');

  var FRAGMENT = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform vec3 u_colors[4];',
    'uniform vec4 u_scene;',
    'uniform vec4 u_shape;',
    'uniform vec2 u_finish;',
    '#define u_resolution u_scene.xy',
    '#define u_time u_scene.z',
    '#define u_colorCount u_scene.w',
    '#define u_scale u_shape.x',
    '#define u_intensity u_shape.y',
    '#define u_paramA u_shape.z',
    '#define u_contrast u_shape.w',
    '#define u_seed u_finish.x',
    '#define u_grain u_finish.y',
    'float grainHash(vec2 p) {',
    '  vec3 p3 = fract(vec3(p.xyx) * 0.1031);',
    '  p3 += dot(p3, p3.yzx + 33.33);',
    '  return fract((p3.x + p3.y) * p3.z);',
    '}',
    'vec3 palette(float x) {',
    '  float n = max(u_colorCount - 1.0, 1.0);',
    '  float f = clamp(x, 0.0, 1.0) * n;',
    '  vec3 color = u_colors[0];',
    '  color = mix(color, u_colors[1], smoothstep(0.0, 1.0, clamp(f, 0.0, 1.0)));',
    '  color = mix(color, u_colors[2], smoothstep(0.0, 1.0, clamp(f - 1.0, 0.0, 1.0)));',
    '  color = mix(color, u_colors[3], smoothstep(0.0, 1.0, clamp(f - 2.0, 0.0, 1.0)));',
    '  return color;',
    '}',
    'vec3 shade(vec2 p, float t) {',
    '  vec2 q = p * (1.6 + u_intensity * 2.4);',
    '  float field = 0.0;',
    '  float weight = 0.55;',
    '  for (int i = 0; i < 6; i++) {',
    '    float fi = float(i);',
    '    q += vec2(',
    '      sin(q.y * (1.7 + fi * 0.09) + t * (0.35 + fi * 0.04) + u_seed),',
    '      cos(q.x * (1.5 + fi * 0.11) - t * (0.28 + fi * 0.03))',
    '    ) * (0.22 + u_intensity * 0.14);',
    '    float filaments = abs(sin(q.x + q.y + fi * 0.72));',
    '    field += weight / (0.08 + filaments);',
    '    weight *= 0.62;',
    '    q = q.yx * vec2(-1.08, 1.04);',
    '  }',
    '  float glow = 1.0 - exp(-field * (0.018 + u_paramA * 0.04));',
    '  return palette(sqrt(clamp(glow, 0.0, 1.0)));',
    '}',
    'void main() {',
    '  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy)',
    '    / min(u_resolution.x, u_resolution.y);',
    '  p *= u_scale;',
    '  vec3 color = shade(p, u_time);',
    '  color = (color - 0.5) * u_contrast + 0.5;',
    '  float edge = smoothstep(0.3, 0.5, abs(gl_FragCoord.x / u_resolution.x - 0.5));',
    '  float limit = mix(0.42, 0.78, edge * (1.0 - smoothstep(0.65, 0.9, gl_FragCoord.y / u_resolution.y)));',
    '  color *= min(1.0, limit / max(color.b, 0.001));',
    '  color += (grainHash(gl_FragCoord.xy + vec2(u_seed * 17.0, u_seed * 31.0)) - 0.5) * u_grain;',
    '  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);',
    '}',
  ].join('\n');

  var SETTINGS = {
    // Charcoal shadows and cool silver reflections from the Career Hub laptop.
    colors: [
      7, 7, 10,
      49, 50, 60,
      143, 146, 165,
      218, 220, 232,
    ].map(function (channel) { return channel / 255; }),
    colorCount: 4,
    contrast: 1.005,
    grain: 0.042,
    intensity: 0.35,
    paramA: 0.28,
    scale: 1.26,
    seed: 1,
    timeScale: 0.575,
  };

  function compile(gl, kind, source) {
    var shader = gl.createShader(kind);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createScene(gl) {
    var vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    var fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    var program = gl.createProgram();
    var buffer = gl.createBuffer();
    if (!(vertex && fragment && program && buffer)) return null;

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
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
    var position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    return {
      buffer: buffer,
      program: program,
      uniforms: {
        colors: gl.getUniformLocation(program, 'u_colors'),
        finish: gl.getUniformLocation(program, 'u_finish'),
        scene: gl.getUniformLocation(program, 'u_scene'),
        shape: gl.getUniformLocation(program, 'u_shape'),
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
    var scene = gl && createScene(gl);
    if (!(gl && scene)) {
      canvas.hidden = true;
      return;
    }

    gl.uniform3fv(scene.uniforms.colors, new Float32Array(SETTINGS.colors));
    gl.uniform4f(
      scene.uniforms.shape,
      SETTINGS.scale,
      SETTINGS.intensity,
      SETTINGS.paramA,
      SETTINGS.contrast,
    );
    gl.uniform2f(scene.uniforms.finish, SETTINGS.seed, SETTINGS.grain);

    var frame = 0;
    var started = performance.now();
    var onScreen = true;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function resize() {
      var box = hero.getBoundingClientRect();
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      var rawWidth = Math.max(1, Math.round(box.width * ratio));
      var rawHeight = Math.max(1, Math.round(box.height * ratio));
      var pixelScale = Math.min(1, Math.sqrt(2000000 / Math.max(1, rawWidth * rawHeight)));
      var width = Math.max(1, Math.round(rawWidth * pixelScale));
      var height = Math.max(1, Math.round(rawHeight * pixelScale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    }

    function draw(now) {
      frame = 0;
      if (!onScreen || document.hidden) return;
      resize();
      var elapsed = reducedMotion.matches ? 0 : (now - started) / 1000;
      gl.uniform4f(
        scene.uniforms.scene,
        canvas.width,
        canvas.height,
        elapsed * SETTINGS.timeScale,
        SETTINGS.colorCount,
      );
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reducedMotion.matches) frame = window.requestAnimationFrame(draw);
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
        if (!onScreen && frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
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
