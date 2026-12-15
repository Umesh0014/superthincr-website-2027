(function () {
  'use strict';

  var VERTEX = [
    '#version 300 es',
    'in vec4 a_position;',
    'void main() { gl_Position = a_position; }',
  ].join('\n');

  var FRAGMENT = [
    '#version 300 es',
    'precision highp float;',
    'uniform float u_time;',
    'uniform float u_pixelRatio;',
    'uniform vec2 u_resolution;',
    'uniform float u_scale;',
    'uniform float u_rotation;',
    'uniform vec4 u_color1;',
    'uniform vec4 u_color2;',
    'uniform vec4 u_color3;',
    'uniform float u_proportion;',
    'uniform float u_softness;',
    'uniform float u_shape;',
    'uniform float u_shapeScale;',
    'uniform float u_distortion;',
    'uniform float u_swirl;',
    'uniform float u_swirlIterations;',
    'out vec4 fragColor;',
    '#define TWO_PI 6.28318530718',
    '#define PI 3.14159265358979323846',
    'vec2 rotateUv(vec2 uv, float th) {',
    '  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;',
    '}',
    'float randomValue(vec2 st) {',
    '  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);',
    '}',
    'float valueNoise(vec2 st) {',
    '  vec2 i = floor(st);',
    '  vec2 f = fract(st);',
    '  float a = randomValue(i);',
    '  float b = randomValue(i + vec2(1.0, 0.0));',
    '  float c = randomValue(i + vec2(0.0, 1.0));',
    '  float d = randomValue(i + vec2(1.0, 1.0));',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);',
    '}',
    'vec4 blendColors(vec4 c1, vec4 c2, vec4 c3, float mixer, float edgesWidth, float edgeBlur) {',
    '  vec3 color1 = c1.rgb * c1.a;',
    '  vec3 color2 = c2.rgb * c2.a;',
    '  vec3 color3 = c3.rgb * c3.a;',
    '  float r1 = smoothstep(0.0 + 0.35 * edgesWidth, 0.7 - 0.35 * edgesWidth + 0.5 * edgeBlur, mixer);',
    '  float r2 = smoothstep(0.3 + 0.35 * edgesWidth, 1.0 - 0.35 * edgesWidth + edgeBlur, mixer);',
    '  vec3 blendedColor2 = mix(color1, color2, r1);',
    '  float blendedOpacity2 = mix(c1.a, c2.a, r1);',
    '  vec3 color = mix(blendedColor2, color3, r2);',
    '  float opacity = mix(blendedOpacity2, c3.a, r2);',
    '  return vec4(color, opacity);',
    '}',
    'void main() {',
    '  vec2 uv = gl_FragCoord.xy / u_resolution.xy;',
    '  float t = 0.5 * u_time;',
    '  float noiseScale = 0.0005 + 0.006 * u_scale;',
    '  uv -= 0.5;',
    '  uv *= noiseScale * u_resolution;',
    '  uv = rotateUv(uv, u_rotation * 0.5 * PI);',
    '  uv /= u_pixelRatio;',
    '  uv += 0.5;',
    '  float n1 = valueNoise(uv + t);',
    '  float n2 = valueNoise(uv * 2.0 - t);',
    '  float angle = n1 * TWO_PI;',
    '  uv.x += 4.0 * u_distortion * n2 * cos(angle);',
    '  uv.y += 4.0 * u_distortion * n2 * sin(angle);',
    '  for (int i = 1; i <= 30; i++) {',
    '    if (float(i) > ceil(clamp(u_swirlIterations, 1.0, 30.0))) break;',
    '    uv.x += clamp(u_swirl, 0.0, 2.0) / float(i) * cos(t + float(i) * 1.5 * uv.y);',
    '    uv.y += clamp(u_swirl, 0.0, 2.0) / float(i) * cos(t + float(i) * uv.x);',
    '  }',
    '  float proportion = clamp(u_proportion, 0.0, 1.0);',
    '  vec2 checksUv = uv * (0.5 + 3.5 * u_shapeScale);',
    '  float shape = 0.5 + 0.5 * sin(checksUv.x) * cos(checksUv.y);',
    '  float mixer = shape + 0.48 * sign(proportion - 0.5) * pow(abs(proportion - 0.5), 0.5);',
    '  vec4 colorMix = blendColors(u_color1, u_color2, u_color3, mixer, 1.0 - clamp(u_softness, 0.0, 1.0), 0.01 + 0.01 * u_scale);',
    '  fragColor = vec4(colorMix.rgb, colorMix.a);',
    '}',
  ].join('\n');

  var SETTINGS = {
    color1: [5 / 255, 5 / 255, 5 / 255, 1],
    color2: [102 / 255, 179 / 255, 1, 1],
    color3: [1, 1, 1, 1],
    distortion: 0,
    offset: -299,
    proportion: 0.01,
    rotation: (-50 * Math.PI) / 180,
    scale: 0.01,
    shape: 0,
    shapeScale: 0.45,
    softness: 0.47,
    speed: (30 / 100) * 5,
    swirl: 0.5,
    swirlIterations: 16,
  };

  function compile(gl, kind, source) {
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
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    var position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    return {
      buffer: buffer,
      program: program,
      uniform: {
        color1: gl.getUniformLocation(program, 'u_color1'),
        color2: gl.getUniformLocation(program, 'u_color2'),
        color3: gl.getUniformLocation(program, 'u_color3'),
        distortion: gl.getUniformLocation(program, 'u_distortion'),
        pixelRatio: gl.getUniformLocation(program, 'u_pixelRatio'),
        proportion: gl.getUniformLocation(program, 'u_proportion'),
        resolution: gl.getUniformLocation(program, 'u_resolution'),
        rotation: gl.getUniformLocation(program, 'u_rotation'),
        scale: gl.getUniformLocation(program, 'u_scale'),
        shape: gl.getUniformLocation(program, 'u_shape'),
        shapeScale: gl.getUniformLocation(program, 'u_shapeScale'),
        softness: gl.getUniformLocation(program, 'u_softness'),
        swirl: gl.getUniformLocation(program, 'u_swirl'),
        swirlIterations: gl.getUniformLocation(program, 'u_swirlIterations'),
        time: gl.getUniformLocation(program, 'u_time'),
      },
    };
  }

  function mount() {
    var hero = document.querySelector('.superthincr-gradwork-case .cs_section-hero');
    if (!hero) return;

    var heroContainer = hero.querySelector('.cs-container-l');
    var mockup = document.querySelector(
      '.superthincr-gradwork-case .cs_section-subhero .cs_subhero-banner',
    );
    if (heroContainer && mockup) {
      mockup.classList.add('gradwork-hero-mockup');
      heroContainer.appendChild(mockup);
    }

    if (hero.querySelector('[data-gradwork-hero-gradient]')) return;

    var canvas = document.createElement('canvas');
    canvas.className = 'gradwork-hero-gradient-canvas';
    canvas.dataset.gradworkHeroGradient = '';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.tabIndex = -1;
    hero.insertBefore(canvas, hero.firstChild);

    var gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: true,
      depth: false,
      powerPreference: 'low-power',
      premultipliedAlpha: true,
    });
    var current = gl && createScene(gl);
    if (!(gl && current)) {
      canvas.hidden = true;
      hero.dataset.gradientRenderer = 'css';
      hero.style.background = 'linear-gradient(135deg, #050505 0%, #25496f 52%, #ffffff 100%)';
      return;
    }

    hero.dataset.gradientRenderer = 'webgl';
    gl.uniform4fv(current.uniform.color1, SETTINGS.color1);
    gl.uniform4fv(current.uniform.color2, SETTINGS.color2);
    gl.uniform4fv(current.uniform.color3, SETTINGS.color3);
    gl.uniform1f(current.uniform.distortion, SETTINGS.distortion);
    gl.uniform1f(current.uniform.proportion, SETTINGS.proportion);
    gl.uniform1f(current.uniform.rotation, SETTINGS.rotation);
    gl.uniform1f(current.uniform.scale, SETTINGS.scale);
    gl.uniform1f(current.uniform.shape, SETTINGS.shape);
    gl.uniform1f(current.uniform.shapeScale, SETTINGS.shapeScale);
    gl.uniform1f(current.uniform.softness, SETTINGS.softness);
    gl.uniform1f(current.uniform.swirl, SETTINGS.swirl);
    gl.uniform1f(current.uniform.swirlIterations, SETTINGS.swirlIterations);

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var frame = 0;
    var last = 0;
    var time = SETTINGS.offset * 0.01;
    var onScreen = true;

    function size() {
      var box = hero.getBoundingClientRect();
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      var width = Math.max(1, Math.floor(box.width * ratio));
      var height = Math.max(1, Math.floor(box.height * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      return { height: height, ratio: ratio, width: width };
    }

    function draw(now) {
      var running = onScreen && !document.hidden && !reduced.matches;
      var step = running && last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = running ? now : 0;
      time += step * SETTINGS.speed;

      var pixels = size();
      gl.viewport(0, 0, pixels.width, pixels.height);
      gl.uniform1f(current.uniform.time, time);
      gl.uniform2f(current.uniform.resolution, pixels.width, pixels.height);
      gl.uniform1f(current.uniform.pixelRatio, pixels.ratio);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frame = running ? window.requestAnimationFrame(draw) : 0;
    }

    function wake() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', wake);
    reduced.addEventListener('change', wake);
    window.addEventListener('resize', wake, { passive: true });

    if ('ResizeObserver' in window) new ResizeObserver(wake).observe(hero);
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
