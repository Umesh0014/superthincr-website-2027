const count = 54464;
const dot = `#version 300 es
precision highp float;
in vec3 light;
out vec4 pixel;
void main(){
  vec2 d=gl_PointCoord-.5;
  pixel=vec4(light*exp(-17.*dot(d,d)),1.);
}`;
const quad = `#version 300 es
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0,1);
}`;
const composite = `#version 300 es
precision highp float;
uniform bool hasArt;
uniform vec2 boundaries;
uniform float height;
uniform float wave;
uniform bool reverseWave;
uniform sampler2D field;
in vec2 uv;
out vec4 pixel;
float sq(float x){return x*x;}
float ease(float x){return smoothstep(0.,1.,x);}
vec3 palette(float f){
  vec3 a=vec3(2,2,5);
  a=mix(a,vec3(16,32,84),clamp(f,0.,1.));
  a=mix(a,vec3(87,134,247),clamp(f-1.,0.,1.));
  a=mix(a,vec3(177,163,251),clamp(f-2.,0.,1.));
  a=mix(a,vec3(255,153,120),clamp(f-3.,0.,1.));
  a=mix(a,vec3(255,214,198),clamp(f-4.,0.,1.));
  return mix(a,vec3(249,249,251),clamp(f-5.,0.,1.));
}
void main(){
  float y=(1.-uv.y)*height;
  float arch=64.*(exp(-sq((uv.x-.50)/.29))-.5);
  float lum=smoothstep(-88.,88.,y-boundaries.x+arch)
           *(1.-smoothstep(-88.,88.,y-boundaries.y+arch));
  if(wave>=0.){
    float edge=1.40*pow(ease(wave),1.35)+.6*(1.-sq(1.-ease(wave*2.)))*exp(-sq((uv.x-.50)/.29));
    float amount=ease((edge-uv.y)/.38);
    lum=reverseWave?1.-amount:amount;
  }
  vec3 bg=palette(lum*6.);
  if(hasArt){
    vec3 s=(textureLod(field,uv,0.).rgb*2.48+textureLod(field,uv,3.).rgb*.54+textureLod(field,uv,5.).rgb*.36)/.36;
    float e=max(s.r,max(s.g,s.b));
    float u=smoothstep(.13,.89,s.r/(s.r+s.b+.00001));
    vec3 tint=mix(mix(vec3(31,78,229),vec3(126,63,220),min(1.,2.*u)),vec3(234,71,35),max(0.,2.*u-1.));
    bg+=285.*s/(1.+.96*s)*(1.-ease(lum*2.));
    float density=1.2;
    bg=mix(bg,tint,(1.-exp(-e*density))*ease(2.*lum-1.));
  }
  pixel=vec4(bg/255.,1.);
}`;

function program(gl, vertex, fragment) {
  const result = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(result, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(result);
  if (!gl.getProgramParameter(result, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(result));
  const uniforms = {};
  for (let i = 0; i < gl.getProgramParameter(result, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(result, i);
    uniforms[name] = gl.getUniformLocation(result, name);
  }
  return { result, ...uniforms };
}

function gpu(canvas, gl, clouds, seeds, source) {
  const points = program(gl, source, dot),
    screen = program(gl, quad, composite);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, clouds, gl.STATIC_DRAW);
  const frames = Array.from({ length: 12 }, (_, n) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    for (let j = 0; j < 2; j++) {
      const base = Math.min(n + j, 11) * count * 10;
      gl.vertexAttribPointer(j * 3, 2, gl.UNSIGNED_SHORT, false, 10, base);
      gl.vertexAttribPointer(j * 3 + 1, 4, gl.UNSIGNED_BYTE, true, 10, base + 4);
      gl.vertexAttribPointer(j * 3 + 2, 1, gl.UNSIGNED_SHORT, false, 10, base + 8);
      for (let a = 0; a < 3; a++) gl.enableVertexAttribArray(j * 3 + a);
    }
    return vao;
  });
  gl.bindVertexArray(null);
  const seedMap = gl.createTexture(),
    field = gl.createTexture(),
    target = gl.createFramebuffer();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, seedMap);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 736, 148, 0, gl.RGBA, gl.FLOAT, new Float32Array(seeds));
  for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D, f, gl.NEAREST);
  gl.useProgram(points.result);
  gl.uniform1i(points.seeds, 1);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, field);
  for (const f of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, field, 0);
  gl.blendFunc(gl.ONE, gl.ONE);
  let width = 0,
    height = 0;
  return function draw({ time, entry, still, layout }) {
    const { w, h, mobile, maps, layers, cubes, boundaries } = layout;
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(2900000 / (w * h)));
    if (width !== Math.round(w * ratio) || height !== Math.round(h * ratio)) {
      width = canvas.width = Math.round(w * ratio);
      height = canvas.height = Math.round(h * ratio);
      gl.viewport(0, 0, width, height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.generateMipmap(gl.TEXTURE_2D);
    }
    if (layers.length) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(points.result);
      gl.enable(gl.BLEND);
      gl.uniform4fv(points['cubes[0]'], cubes.flat());
      for (const { k, f, alpha } of layers) {
        gl.uniform1f(points.opacity, alpha);
        gl.bindVertexArray(frames[k]);
        gl.uniform1i(points.scene, k);
        gl.uniform1i(points.mobile, mobile);
        gl.uniform1i(points.still, still);
        gl.uniform2f(points.viewport, w, h);
        gl.uniform1f(points.progress, f);
        gl.uniform1f(points.time, time);
        gl.uniform1f(points.assemble, entry);
        gl.uniform4fv(points.mapA, maps[k]);
        gl.uniform4fv(points.mapB, maps[Math.min(k + 1, 11)]);
        const size = (m) => Math.sqrt(m[2] * m[3]);
        gl.uniform1f(
          points.sizeFactor,
          ratio * (mobile ? 1.07 : 1) * ((1 - f) * size(maps[k]) + f * size(maps[Math.min(k + 1, 11)])),
        );
        gl.drawArrays(gl.POINTS, 0, count);
      }
      gl.bindVertexArray(null);
      gl.disable(gl.BLEND);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (layers.length) gl.generateMipmap(gl.TEXTURE_2D);
    gl.useProgram(screen.result);
    gl.uniform1i(screen.hasArt, layers.length > 0);
    gl.uniform2fv(screen.boundaries, boundaries);
    gl.uniform1f(screen.height, h);
    gl.uniform1f(screen.wave, layout.wave ?? -1);
    gl.uniform1i(screen.reverseWave, Boolean(layout.reverse));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
// Retain matched positions on browsers without WebGL2.
function fallback(canvas, clouds) {
  const ctx = canvas.getContext('2d'),
    bytes = new Uint8Array(clouds),
    words = new Uint16Array(clouds);
  const palette = ['#020205', '#102054', '#5786f7', '#b1a3fb', '#ff9978', '#ffd6c6', '#f9f9fb'];
  return ({ layout, time, entry, still }) => {
    const { w, h, maps, layers, boundaries, cubes } = layout;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    const [light, dark] = boundaries;
    const from = Math.min(0, light - 88),
      to = Math.max(h, dark + 88);
    const background = ctx.createLinearGradient(0, from, 0, to);
    boundaries.forEach((top, n) =>
      palette.forEach((c, i) => {
        const offset = (top + 176 * (i / 6 - 0.5) - from) / (to - from);
        if (offset >= 0 && offset <= 1) background.addColorStop(offset, palette[n ? 6 - i : i]);
      }),
    );
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w, h);
    for (const { k, f, alpha } of layers) {
      const paper = k + f >= 4.5,
        a = maps[k],
        b = maps[Math.min(k + 1, 11)];
      ctx.globalCompositeOperation = paper ? 'source-over' : 'lighter';
      function point(scene, i, map) {
        const j = (scene * count + i) * 10;
        let x = words[j / 2] / 12 - 2048,
          y = words[j / 2 + 1] / 12 - 2048;
        if (scene === 11) map = cubes[words[j / 2 + 4] % 4];
        if (scene === 0 && !still) {
          const d = 1 - smooth(entry * 0.55);
          x += d * 460 * Math.sin(i * 2.4) + 9 * Math.sin(time * 2 + y * 0.021);
          y += d * 380 * Math.cos(i * 8.1) + 9 * Math.cos(time * 2 + x * 0.016);
        }
        const fade =
          scene === 0
            ? smooth((Math.hypot((x - 720) / 415, (y - 471) / 301) - 1) * 4)
            : scene === 10
              ? 1 - smooth((y - 800) / 160)
              : 1;
        return [map[0] + x * map[2], map[1] + y * map[3], bytes[j + 4], bytes[j + 6], map[2], fade];
      }
      for (let i = 0; i < count; i += 3) {
        const t = smooth((f - 0.465 * ((i * 0.618034) % 1)) / 0.535);
        const p = point(k, i, a),
          q = k === 11 ? p : point(k + 1, i, b);
        const mix = (n) => p[n] + t * (q[n] - p[n]);
        const r = mix(2),
          blue = mix(3),
          size = Math.max(0.65, mix(4) * 1.65);
        ctx.fillStyle = paper
          ? r > blue
            ? '#e94b24'
            : '#334fee'
          : r > blue
            ? '#ff8866'
            : r > 0.65 * blue
              ? '#c5b2ff'
              : '#7396ff';
        ctx.globalAlpha =
          alpha * mix(5) * Math.min(0.94, (r * r + blue * blue) / 17000) * (k === 11 ? 1 - t : 1);
        ctx.fillRect(mix(0), mix(1) + 2 * Math.sin(time + i), size, size);
      }
    }
  };
}
export async function renderer(canvas) {
  const [data, seeds, shader] = await Promise.all([
    fetch('./assets/clouds.bin').then((r) => r.arrayBuffer()),
    fetch('./assets/seeds.bin').then((r) => r.arrayBuffer()),
    fetch('./particles.vert').then((r) => r.text()),
  ]);
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
  if (gl) {
    try {
      let draw = gpu(canvas, gl, data, seeds, shader);
      canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
      canvas.addEventListener('webglcontextrestored', () => {
        draw = gpu(canvas, gl, data, seeds, shader);
        dispatchEvent(new Event('resize'));
      });
      return (state) => draw(state);
    } catch (error) {
      console.error(error);
      const alt = canvas.cloneNode();
      canvas.replaceWith(alt);
      canvas = alt;
    }
  }
  return fallback(canvas, data);
}
