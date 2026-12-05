/* =====================================================================
   3D WORLD — liquid lime blobs, halo rings, glass ribbon, particles.
   One fixed canvas behind the page; objects glide to new positions as
   you scroll from section to section (see STATES below).
   ===================================================================== */
(function () {
  const canvas = document.getElementById('webgl');
  if (!window.THREE || !canvas) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 860px)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { canvas.style.display = 'none'; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.3 : 1.6));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 12);

  const LIME = new THREE.Color('#F2FB12');

  /* ---------- studio reflections (makes the blobs look like liquid glass) ---------- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  env.background = new THREE.Color('#050505');
  const panel = (w, h, color, intensity, pos, rot) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }));
    m.position.set(...pos); if (rot) m.rotation.set(...rot); env.add(m);
  };
  panel(10, 4, '#ffffff', 3.0, [0, 6, 2], [Math.PI / 2, 0, 0]);
  panel(3, 8, '#ffffff', 2.2, [-7, 0, 3], [0, Math.PI / 2, 0]);
  panel(2, 8, '#F2FB12', 2.5, [7, 0, 0], [0, -Math.PI / 2, 0]);
  panel(8, 2, '#C8E600', 1.2, [0, -6, 2], [-Math.PI / 2, 0, 0]);
  panel(4, 4, '#ffffff', 1.5, [0, 0, -8]);
  scene.environment = pmrem.fromScene(env, 0.035).texture;

  /* ---------- liquid material with animated surface ---------- */
  const uniforms = { uTime: { value: 0 } };
  function liquidMaterial(amp, freq) {
    const m = new THREE.MeshPhysicalMaterial({
      color: LIME, roughness: 0.1, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.04,
      emissive: new THREE.Color('#7f8a00'), emissiveIntensity: 0.45, envMapIntensity: 1.6,
    });
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime;
      shader.uniforms.uAmp = { value: amp };
      shader.uniforms.uFreq = { value: freq };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          uniform float uTime; uniform float uAmp; uniform float uFreq;
          vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
          vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
          vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
          vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
          float snoise(vec3 v){const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
            vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;
            vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
            i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
            float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
            vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
            vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
            vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
            vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
            vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
            return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
          vec3 displace(vec3 p){ vec3 n=normalize(p); float d=snoise(p*uFreq+vec3(uTime*0.35,uTime*0.22,-uTime*0.18)); return p+n*d*uAmp; }`)
        .replace('#include <beginnormal_vertex>', `
          vec3 tg = normalize(cross(normal, vec3(0.0,1.0,0.001)));
          vec3 bt = normalize(cross(normal, tg));
          float e = 0.01;
          vec3 pA = displace(position); vec3 pB = displace(position + tg*e); vec3 pC = displace(position + bt*e);
          vec3 objectNormal = normalize(cross(pB - pA, pC - pA));
          if (dot(objectNormal, normal) < 0.0) objectNormal = -objectNormal;
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3( tangent.xyz );
          #endif`)
        .replace('#include <begin_vertex>', 'vec3 transformed = displace(position);');
    };
    return m;
  }

  const detail = isMobile ? 36 : 56;
  const world = new THREE.Group();
  scene.add(world);

  // long blob (like the logo's peanut shape) + the logo's round dot
  const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1, detail), liquidMaterial(0.075, 0.85));
  blob.scale.set(1, 1.75, 1);
  const blobPivot = new THREE.Group(); blobPivot.add(blob); blobPivot.rotation.z = -0.6; world.add(blobPivot);
  const dot = new THREE.Mesh(new THREE.IcosahedronGeometry(1, detail - 16), liquidMaterial(0.035, 1.2));
  world.add(dot);
  const dot2 = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 32), liquidMaterial(0.02, 1.2));
  world.add(dot2);

  // soft glow sprites (fake bloom)
  const gc = document.createElement('canvas'); gc.width = gc.height = 128;
  const gx = gc.getContext('2d'); const gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(242,251,18,0.55)'); gr.addColorStop(0.4, 'rgba(242,251,18,0.16)'); gr.addColorStop(1, 'rgba(242,251,18,0)');
  gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(gc);
  const glowMat = () => new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.9 });
  const blobGlow = new THREE.Sprite(glowMat()); blobGlow.scale.set(7, 7, 1); blobGlow.position.z = -1.2; blobPivot.add(blobGlow);
  const dotGlow = new THREE.Sprite(glowMat()); dotGlow.scale.set(3.4, 3.4, 1); dotGlow.position.z = -0.6; dot.add(dotGlow);

  // halo rings
  const ringGroup = new THREE.Group(); world.add(ringGroup);
  function ring(r, tube, opacity) {
    const core = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 16, 200), new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity }));
    const glow = new THREE.Mesh(new THREE.TorusGeometry(r, tube * 7, 16, 200), new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: opacity * 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
    core.add(glow); return core;
  }
  const ringA = ring(2.6, 0.018, 1); const ringB = ring(3.3, 0.008, 0.6); const ringC = ring(1.9, 0.006, 0.45);
  ringB.rotation.x = 0.5; ringC.rotation.y = 0.7;
  ringGroup.add(ringA, ringB, ringC);

  // translucent twisted ribbon
  function ribbonGeometry() {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-9, -2, -2), new THREE.Vector3(-4, 1.5, 0), new THREE.Vector3(0, -1, 1.5),
      new THREE.Vector3(4, 1.8, 0), new THREE.Vector3(9, -0.5, -2)]);
    const seg = 260, width = 0.75; const pos = [], idx = [], uv = [];
    const up = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i <= seg; i++) {
      const t = i / seg; const p = curve.getPointAt(t); const tan = curve.getTangentAt(t);
      const side = new THREE.Vector3().crossVectors(tan, up).normalize();
      const twist = t * Math.PI * 3.2;
      side.applyAxisAngle(tan, twist);
      const w = width * (0.55 + 0.45 * Math.sin(t * Math.PI));
      pos.push(p.x + side.x * w, p.y + side.y * w, p.z + side.z * w, p.x - side.x * w, p.y - side.y * w, p.z - side.z * w);
      uv.push(t, 0, t, 1);
      if (i < seg) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const ribbon = new THREE.Mesh(ribbonGeometry(), new THREE.MeshPhysicalMaterial({
    color: LIME, emissive: new THREE.Color('#9aaa00'), emissiveIntensity: 0.5, roughness: 0.05, metalness: 0,
    clearcoat: 1, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 2,
  }));
  world.add(ribbon);

  // particles
  const pCount = isMobile ? 260 : 600; const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) { pPos[i * 3] = (Math.random() - 0.5) * 30; pPos[i * 3 + 1] = (Math.random() - 0.5) * 18; pPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2; }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: LIME, size: 0.035, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
  world.add(particles);

  /* ---------- per-section layouts (x,y in screen fractions: -0.5 left .. 0.5 right) ---------- */
  const STATES = {
    home:     { blob: [0.36, -0.28, 0.95, 0], dot: [-0.38, 0.28, 0.55], dot2: [0.1, 0.42, 0.18], rings: [0.0, 0.0, 1.1, 0.0], ribbon: [0, -0.1, 0.0], parts: 0.4 },
    services: { blob: [-0.5, -0.5, 0.6, 1], dot: [0.02, 0.36, 0.28], dot2: [0.44, -0.36, 0.16], rings: [0.2, 0.0, 1.15, 0.9], ribbon: [0, -0.05, 0.9], parts: 0.7 },
    work:     { blob: [0.56, 0.4, 0.7, 0.6], dot: [-0.56, -0.3, 0.38], dot2: [0.46, -0.42, 0.14], rings: [0.5, 0.36, 0.9, 0.25], ribbon: [0, -0.4, 0.15], parts: 0.45 },
    process:  { blob: [-0.36, 0.3, 0.62, 1], dot: [0.38, -0.34, 0.4], dot2: [0.3, 0.36, 0.18], rings: [0.0, 0.0, 1.5, 1], ribbon: [0, 0.3, 0.6], parts: 1 },
    academy:  { blob: [-0.56, -0.42, 0.6, 0.9], dot: [-0.3, 0.42, 0.26], dot2: [0.45, 0.42, 0.14], rings: [0.24, 0.06, 1.25, 0.75], ribbon: [0, -0.35, 0.35], parts: 0.6 },
    about:    { blob: [0.54, -0.36, 0.6, 0.9], dot: [0.42, 0.38, 0.24], dot2: [-0.45, 0.36, 0.14], rings: [-0.14, 0.0, 1.05, 0.35], ribbon: [0, 0.38, 0.25], parts: 0.5 },
    contact:  { blob: [-0.54, 0.28, 0.5, 0.9], dot: [0.48, -0.3, 0.32], dot2: [0.36, 0.4, 0.14], rings: [0.0, 0.08, 1.45, 0.7], ribbon: [0, -0.45, 0.2], parts: 0.8 },
  };
  const ORDER = ['home', 'services', 'work', 'process', 'academy', 'about', 'contact'];

  let sections = [];
  function measure() {
    sections = ORDER.map((id) => { const el = document.getElementById(id); return el ? { id, top: el.getBoundingClientRect().top + window.scrollY, h: el.offsetHeight } : null; }).filter(Boolean);
  }
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);
  function lerpState(a, b, t) {
    const o = {};
    for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => lerp(v, b[k][i], t)) : lerp(a[k], b[k], t);
    return o;
  }
  function targetState() {
    if (!sections.length) return STATES.home;
    const y = window.scrollY + window.innerHeight * 0.5;
    let i = 0;
    for (let k = 0; k < sections.length; k++) if (y >= sections[k].top) i = k;
    const cur = sections[i], next = sections[i + 1];
    if (!next) return STATES[cur.id];
    const t = (y - cur.top) / Math.max(1, next.top - cur.top);
    return lerpState(STATES[cur.id], STATES[next.id], smooth(Math.min(1, Math.max(0, (t - 0.55) / 0.45))));
  }

  // smoothed current values
  let cur = JSON.parse(JSON.stringify(STATES.home));
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  window.addEventListener('pointermove', (e) => { mouse.x = e.clientX / window.innerWidth - 0.5; mouse.y = e.clientY / window.innerHeight - 0.5; }, { passive: true });

  function viewSize() {
    const h = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    return { w: h * camera.aspect, h };
  }

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); measure();
  }
  window.addEventListener('resize', resize);
  window.addEventListener('load', measure);
  setTimeout(measure, 1500);
  window.AJS_SCENE = { measure };

  const clock = new THREE.Clock();
  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    uniforms.uTime.value = reduce ? 0 : t;
    const target = targetState();
    const k = 1 - Math.pow(0.002, dt);  // easing toward target
    cur = lerpState(cur, target, k);
    mouse.sx += (mouse.x - mouse.sx) * 0.05; mouse.sy += (mouse.y - mouse.sy) * 0.05;

    const v = viewSize(); const ms = Math.min(1, v.w / v.h); // shrink on narrow screens
    const place = (obj, s, z, base) => {
      obj.position.set(s[0] * v.w + mouse.sx * z, s[1] * v.h - mouse.sy * z, 0);
      const sc = s[2] * base * (0.55 + 0.45 * ms); obj.scale.setScalar(sc);
    };
    place(blobPivot, cur.blob, 0.8, 1.3);
    blobPivot.rotation.z = -0.6 + Math.sin(t * 0.3) * 0.12 + mouse.sx * 0.3;
    blobPivot.rotation.y = t * 0.15;
    place(dot, cur.dot, 1.4, 1.2);
    dot.position.y += Math.sin(t * 0.9) * 0.15;
    place(dot2, cur.dot2, 2.2, 1.2);
    dot2.position.y += Math.cos(t * 1.1) * 0.12;

    ringGroup.position.set(cur.rings[0] * v.w + mouse.sx * 0.5, cur.rings[1] * v.h - mouse.sy * 0.5, -1);
    ringGroup.scale.setScalar(cur.rings[2] * (0.6 + 0.4 * ms));
    ringA.rotation.x = 0.15 + mouse.sy * 0.4; ringA.rotation.y = mouse.sx * 0.5;
    ringB.rotation.z = t * 0.12; ringB.rotation.x = 0.6 + Math.sin(t * 0.2) * 0.2;
    ringC.rotation.y = 0.7 + t * 0.2;
    ringGroup.traverse((o) => { if (o.material && o.material.userData.base === undefined) o.material.userData.base = o.material.opacity; if (o.material) o.material.opacity = o.material.userData.base * cur.rings[3]; });

    ribbon.position.set(mouse.sx * 0.6, cur.ribbon[1] * v.h, -1.5);
    ribbon.rotation.x = Math.sin(t * 0.25) * 0.15; ribbon.rotation.y = Math.sin(t * 0.18) * 0.2;
    ribbon.material.opacity = 0.42 * cur.ribbon[2];
    ribbon.visible = cur.ribbon[2] > 0.02;

    particles.rotation.y = t * 0.02 + mouse.sx * 0.1; particles.position.y = (window.scrollY * 0.0012) % 6;
    particles.material.opacity = 0.7 * cur.parts;

    renderer.render(scene, camera);
  }
  measure();
  frame();
})();
