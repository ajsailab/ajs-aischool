/* =====================================================================
   MAIN — builds the page from js/content.js and runs all animation.
   You normally don't need to edit this file; edit js/content.js.
   ===================================================================== */
(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- icons ---------- */
  const ICON = {
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
    whats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.6 20.4l1.3-4.1a8.6 8.6 0 1 1 3.1 3.2z"/><path d="M9.2 7.6c-.6 0-1.2.7-1.2 1.6 0 2.9 3.4 6.6 6.8 6.6.9 0 1.6-.6 1.6-1.2l-.2-.9-2-.9-.9.9c-1.2-.4-2.6-1.8-3-3l.9-.9-.9-2z" fill="currentColor" stroke="none"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 5.8 8-5.8"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6.6 3.5h2.9l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v2.9a2 2 0 0 1-2.1 2A16 16 0 0 1 4.5 5.6a2 2 0 0 1 2.1-2.1z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  };
  const C = S.contact;
  const wa = (msg) => 'https://wa.me/' + C.whatsappNumber + '?text=' + encodeURIComponent(msg || C.whatsappDefaultMessage);

  /* =================== BUILD PAGE FROM CONTENT =================== */
  $('#navLogo').src = S.brand.logo;
  $('#footLogo').src = S.brand.logo;
  $('#preloaderMark').src = S.brand.mark;
  $('#navInsta').href = C.instagramUrl; $('#navInsta').innerHTML = ICON.insta;
  $('#navWhats').href = wa();
  $('#floatInsta').href = C.instagramUrl; $('#floatInsta').innerHTML = ICON.insta;
  $('#floatWhats').href = wa(); $('#floatWhats').innerHTML = ICON.whats;

  // hero
  const heroVideo = $('#heroVideo');
  heroVideo.src = S.hero.video; heroVideo.poster = S.hero.poster;
  $('#heroLabel').textContent = S.hero.label;
  $('#heroLine').textContent = S.hero.line;

  // services
  $('#svcWords').innerHTML = S.services.words.map((w, i) => `<li data-i="${i}">${esc(w.word)}<small>0${i + 1}</small></li>`).join('');
  $('#svcArt').insertAdjacentHTML('beforeend', S.services.words.map((w, i) => `<img src="${w.image}" alt="" data-i="${i}" ${i ? 'loading="lazy"' : ''}>`).join(''));
  $('#svcChips').innerHTML = S.services.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join('');

  // works
  const works = S.works.items;
  $('#workTitle').textContent = S.works.title;
  $('#filters').innerHTML = '<span class="filters__glider"></span>' + S.works.filters.map((f, i) => `<button role="tab" data-f="${esc(f)}" class="${i ? '' : 'is-active'}">${esc(f)}</button>`).join('');
  $('#workGrid').innerHTML = works.map((w, i) => {
    const still = w.type === 'video' ? w.poster : w.src;
    const shape = w.shape === 'wide' ? 'card--wide' : '';
    return `<article class="card glass ${shape}" data-i="${i}" data-cat="${esc(w.category)}" data-cursor="${w.type === 'video' ? 'PLAY' : 'VIEW'}" tabindex="0" aria-label="${esc(w.title)} — ${esc(w.client)}">
      <div class="card__inner">
        <img src="${still}" alt="${esc(w.title)}" loading="lazy" decoding="async">
        ${w.type === 'video' ? `<video muted loop playsinline preload="none" data-src="${w.preview || w.src}"></video>` : ''}
        <div class="card__sweep"></div>
        <div class="card__meta"><div class="card__chip"><b>${esc(w.title)}</b><span>${esc(w.client)} · ${esc(w.category)}</span></div>${w.type === 'video' ? `<span class="card__play">${ICON.play}</span>` : ''}</div>
      </div></article>`;
  }).join('');

  // film strip (stills of every project, repeated)
  $('#stripLabel').textContent = S.process.label;
  const stills = works.map((w) => (w.type === 'video' ? w.poster : w.src));
  const stripList = stills.concat(stills.slice(0, 6));
  $('#stripFilm').innerHTML = stripList.map((s) => `<div class="strip__frame"><img src="${s}" alt="" loading="lazy"></div>`).join('');

  // academy
  const A = S.academy;
  $('#academyTitle').textContent = A.title; $('#academySub').textContent = A.subtitle;
  $('#academyStatue').src = A.backdrop;
  $('#courses').innerHTML = A.courses.map((c, i) => `
    <article class="course glass ${c.seats ? 'course--live' : ''}" data-i="${i}">
      <span class="course__tag">${esc(c.tag)}</span>
      <h3 class="course__title">${esc(c.title)}</h3>
      <div class="course__chips">${c.chips.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>
      <p class="course__price">${esc(c.price)}</p>
      <p class="course__badge">${esc(c.badge)}</p>
      ${c.seats ? `<div class="course__seats" aria-label="${c.seats} seats">${'<i></i>'.repeat(c.seats)}</div>` : ''}
      <a class="pill pill--lime course__cta magnetic" href="${wa(c.whatsappMessage)}" target="_blank" rel="noopener" data-cursor="ENROLL">${esc(c.cta)} →</a>
    </article>`).join('');
  $('#followStrip').href = C.instagramUrl;
  $('#followStrip').innerHTML = ICON.insta + `<span>${esc(A.follow)}</span>`;

  // about
  $('#aboutPortrait').src = S.about.portrait;
  $('#aboutName').textContent = S.about.name; $('#aboutLine').textContent = S.about.line;

  // contact
  $('#contactTitle').textContent = S.contactSection.title;
  $('#blobCta').href = wa();
  const cards = [
    { k: 'Email', v: C.email, href: 'mailto:' + C.email, icon: ICON.mail, cur: 'EMAIL' },
    { k: 'WhatsApp', v: C.phoneDisplay, href: wa(), icon: ICON.whats, cur: 'WHATSAPP', ext: true },
    { k: 'Call', v: C.phoneDisplay, href: 'tel:' + C.phoneTel, icon: ICON.phone, cur: 'CALL' },
    { k: 'Instagram', v: C.instagramHandle, href: C.instagramUrl, icon: ICON.insta, cur: 'INSTAGRAM', ext: true },
  ];
  $('#contactCards').innerHTML = `<p class="contact__name" style="grid-column:1/-1">${esc(S.brand.name)}</p>` + cards.map((c) => `<a class="ccard glass" href="${c.href}" ${c.ext ? 'target="_blank" rel="noopener"' : ''} data-cursor="${c.cur}">${c.icon}<small>${c.k}</small><b>${esc(c.v)}</b></a>`).join('');
  $('#footCopy').textContent = S.footer.copyright;
  $('#footIcons').innerHTML = `<a class="icon-btn" href="${C.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.insta}</a><a class="icon-btn" href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.whats}</a><a class="icon-btn" href="mailto:${C.email}" aria-label="Email">${ICON.mail}</a>`;

  // progress dots
  const secEls = $$('[data-section]');
  $('#progressDots').innerHTML = secEls.map((s) => `<a href="#${s.id}" aria-label="${s.dataset.section}"><span>${s.dataset.section}</span></a>`).join('');

  /* =================== SMOOTH SCROLL =================== */
  const lenis = new Lenis({ lerp: reduce ? 1 : 0.085, smoothWheel: !reduce, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); const el = id.length > 1 && $(id);
    if (!el) return; e.preventDefault(); closeMenu();
    lenis.scrollTo(id === '#home' ? 0 : el, { duration: 1.6 });
  }));

  // velocity skew on project cards
  const grid = $('#workGrid'); let skew = 0;
  lenis.on('scroll', ({ velocity }) => { skew += (Math.max(-3.5, Math.min(3.5, velocity * 0.12)) - skew) * 0.25; grid.style.setProperty('--skew', skew.toFixed(2) + 'deg'); });
  gsap.ticker.add(() => { if (Math.abs(skew) > 0.01) { skew *= 0.9; grid.style.setProperty('--skew', skew.toFixed(2) + 'deg'); } });

  /* =================== PRELOADER + HERO INTRO =================== */
  const pre = $('#preloader'), count = $('#preloaderCount');
  let loaded = false, shown = 0;
  const markReady = () => { loaded = true; };
  heroVideo.addEventListener('canplaythrough', markReady, { once: true });
  heroVideo.addEventListener('loadeddata', () => setTimeout(markReady, 600), { once: true });
  setTimeout(markReady, 4500);
  heroVideo.load();
  const start = performance.now();
  (function tick() {
    const minT = Math.min(1, (performance.now() - start) / 1500);
    const target = loaded ? 100 : Math.min(90, minT * 90);
    shown += (target - shown) * 0.12;
    count.textContent = Math.round(shown);
    if (loaded && minT >= 1 && shown > 99) { count.textContent = '100'; return finishLoading(); }
    requestAnimationFrame(tick);
  })();

  function finishLoading() {
    gsap.to(pre, { opacity: 0, duration: 0.6, ease: 'power2.out', onComplete: () => pre.remove() });
    document.body.classList.remove('is-loading');
    introHero();
  }

  const hero = $('#home'), frame = $('#heroFrame'), ring = $('#heroRing');
  function introHero() {
    heroVideo.currentTime = 0;
    const p = heroVideo.play(); if (p && p.catch) p.catch(() => {});
    const o = { r: 0 };
    const diag = () => Math.hypot(window.innerWidth, window.innerHeight);
    gsap.set(ring, { opacity: 1 });
    gsap.to(o, {
      r: 80, duration: reduce ? 0.01 : 1.5, ease: 'expo.inOut',
      onUpdate: () => {
        frame.style.clipPath = `circle(${o.r}% at 50% 50%)`;
        const px = (o.r / 100) * diag() / Math.SQRT2 * 2;
        ring.style.width = ring.style.height = px + 'px'; ring.style.margin = `${-px / 2}px 0 0 ${-px / 2}px`;
      },
      onComplete: () => { frame.style.clipPath = 'none'; gsap.to(ring, { opacity: 0, duration: 0.5 }); lenis.start(); setupHeroScroll(); },
    });
    let textShown = false, uiShown = false;
    const showText = () => {
      if (textShown) return; textShown = true;
      hero.classList.add('is-text');
      $('#nav').classList.add('is-in');
      gsap.fromTo(['#heroLabel', '#heroLine'], { opacity: 0, y: 40, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, stagger: 0.12, ease: 'expo.out' });
    };
    const showUI = () => {
      if (uiShown) return; uiShown = true;
      $('#soundBtn').classList.add('is-in'); $('#scrollCue').classList.add('is-in');
    };
    heroVideo.addEventListener('timeupdate', () => {
      if (heroVideo.currentTime >= S.hero.textDelay) showText();
      if (heroVideo.currentTime >= 6) showUI();
    });
    heroVideo.addEventListener('ended', () => { showText(); showUI(); floatIn(); });
    // fallbacks if autoplay is blocked
    setTimeout(showText, (S.hero.textDelay + 0.6) * 1000);
    setTimeout(showUI, 6500);
    setTimeout(floatIn, 8500);
  }
  let floated = false;
  function floatIn() {
    if (floated) return; floated = true;
    const f = $('#floatBtns'); f.classList.add('is-in', 'is-pulse');
  }

  // sound toggle
  const soundBtn = $('#soundBtn');
  soundBtn.addEventListener('click', () => {
    if (heroVideo.muted || heroVideo.ended) {
      heroVideo.muted = false;
      if (heroVideo.ended) heroVideo.currentTime = 0;
      heroVideo.play().catch(() => {});
      soundBtn.classList.add('is-on'); soundBtn.setAttribute('aria-label', 'Turn sound off');
    } else {
      heroVideo.muted = true; soundBtn.classList.remove('is-on'); soundBtn.setAttribute('aria-label', 'Turn sound on');
    }
  });
  heroVideo.addEventListener('ended', () => soundBtn.classList.remove('is-on'));

  function setupHeroScroll() {
    if (reduce) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
    tl.to(frame, { scale: () => (window.innerWidth < 860 ? 0.82 : 0.6), borderRadius: 32, boxShadow: '0 0 0 1px rgba(242,251,18,.45), 0 0 80px rgba(242,251,18,.25)', ease: 'none' }, 0)
      .to('#heroText', { opacity: 0, y: -60, ease: 'none' }, 0)
      .to(['#scrollCue', '#soundBtn'], { opacity: 0, ease: 'none', duration: 0.3 }, 0)
      .to(frame, { opacity: 0.15, y: -80, ease: 'none', duration: 0.35 }, 0.65);
    ScrollTrigger.create({ trigger: hero, start: 'bottom 80%', onEnter: () => { $('.progress').classList.add('is-in'); floatIn(); }, onLeaveBack: () => $('.progress').classList.remove('is-in') });
    ScrollTrigger.create({ trigger: hero, start: 'bottom top', onEnter: () => heroVideo.pause() });
    ScrollTrigger.refresh();
  }

  /* =================== NAV / MENU / PROGRESS =================== */
  const nav = $('#nav'); let lastY = 0;
  lenis.on('scroll', ({ scroll }) => {
    const heroEnd = hero.offsetHeight * 0.6;
    if (scroll > heroEnd && scroll > lastY + 4) nav.classList.add('is-hidden');
    else if (scroll < lastY - 4 || scroll < heroEnd) nav.classList.remove('is-hidden');
    lastY = scroll;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $('#progressBar').style.height = (Math.min(1, scroll / max) * 100) + '%';
  });
  const burger = $('#burger'), menu = $('#menu');
  function closeMenu() { menu.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true'); }
  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-hidden', String(!open));
  });
  const dots = $$('#progressDots a'), navLinks = $$('.nav__links a');
  secEls.forEach((s, i) => ScrollTrigger.create({
    trigger: s, start: 'top 55%', end: 'bottom 55%',
    onToggle: (self) => {
      if (!self.isActive) return;
      dots.forEach((d, j) => d.classList.toggle('is-active', j === i));
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + s.id));
    },
  }));
  $('#toTop').addEventListener('click', () => lenis.scrollTo(0, { duration: 2 }));

  /* =================== TEXT REVEALS =================== */
  $$('[data-reveal]').forEach((el) => {
    el.innerHTML = `<span class="reveal-line"><span>${el.innerHTML}</span></span>`;
    gsap.from(el.querySelector('.reveal-line > span'), { yPercent: 110, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  /* =================== SERVICES =================== */
  const words = $$('#svcWords li'), arts = $$('#svcArt img');
  let svcIndex = -1, take = 1;
  const clapper = $('#clapper');
  function setSvc(i) {
    if (i === svcIndex) return; svcIndex = i;
    words.forEach((w, j) => w.classList.toggle('is-active', j === i));
    arts.forEach((a, j) => a.classList.toggle('is-active', j === i));
    $('#clapShot').textContent = String(i + 1).padStart(2, '0');
    $('#clapTake').textContent = String(take++).padStart(2, '0');
    clapper.classList.add('is-clap'); setTimeout(() => clapper.classList.remove('is-clap'), 220);
  }
  setSvc(0);
  ScrollTrigger.create({
    trigger: '#services', start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => setSvc(Math.min(words.length - 1, Math.floor(self.progress * words.length * 0.999))),
  });
  gsap.fromTo('#svcArt', { rotateY: -12 }, { rotateY: 12, ease: 'none', scrollTrigger: { trigger: '#services', start: 'top top', end: 'bottom bottom', scrub: 1 } });
  gsap.from('#svcChips .chip', { y: 30, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '#services', start: 'top 40%' } });

  // ribbon divider draws itself
  $$('.ribbon-path').forEach((p) => {
    const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
    gsap.to(p, { strokeDashoffset: -len * 0.25, ease: 'none', scrollTrigger: { trigger: p.closest('.divider'), start: 'top bottom', end: 'bottom top', scrub: 1 } });
  });

  /* =================== WORKS: fly-in, filters, previews =================== */
  const cardEls = $$('.card');
  if (!reduce) {
    cardEls.forEach((card, i) => {
      const r = (a, b) => a + Math.random() * (b - a);
      const side = i % 2 ? 1 : -1;
      gsap.fromTo(card,
        { x: side * r(160, 520), y: r(180, 420), z: r(-900, 200), rotationX: r(-35, 35), rotationY: side * r(20, 60), rotationZ: r(-18, 18), opacity: 0, filter: 'blur(14px)' },
        { x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, rotationZ: 0, opacity: 1, filter: 'blur(0px)', ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top bottom+=15%', end: 'top 62%', scrub: 1.1 } });
    });
  }
  // hover tilt on inner layer
  cardEls.forEach((card) => {
    const inner = card.querySelector('.card__inner');
    card.addEventListener('pointermove', (e) => {
      if (!finePointer) return;
      const b = card.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      inner.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) skewY(var(--skew,0deg))`;
    });
    card.addEventListener('pointerleave', () => { inner.style.transform = ''; });
  });
  // play previews while visible
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    const v = en.target.querySelector('video'); if (!v) return;
    if (en.isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    } else v.pause();
  }), { rootMargin: '150px 0px' });
  cardEls.forEach((c) => {
    const v = c.querySelector('video'); if (!v) return;
    v.addEventListener('playing', () => c.classList.add('is-playing'));
    io.observe(c);
  });
  // filters
  const glider = $('.filters__glider');
  function moveGlider(btn) { glider.style.left = btn.offsetLeft + 'px'; glider.style.width = btn.offsetWidth + 'px'; }
  const filterBtns = $$('#filters button');
  requestAnimationFrame(() => moveGlider(filterBtns[0]));
  window.addEventListener('resize', () => moveGlider($('#filters button.is-active')));
  filterBtns.forEach((b) => b.addEventListener('click', () => {
    filterBtns.forEach((x) => x.classList.toggle('is-active', x === b)); moveGlider(b);
    const f = b.dataset.f;
    gsap.to(grid, { opacity: 0, y: 30, duration: 0.25, ease: 'power2.in', onComplete: () => {
      cardEls.forEach((c) => c.classList.toggle('is-hidden', f !== S.works.filters[0] && c.dataset.cat !== f));
      ScrollTrigger.refresh(); if (window.AJS_SCENE) window.AJS_SCENE.measure();
      gsap.to(grid, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' });
    } });
  }));

  /* =================== LIGHTBOX =================== */
  const lb = $('#lightbox'), lbMedia = $('#lbMedia');
  let lbList = [], lbPos = 0;
  function openLB(i) {
    lbList = cardEls.filter((c) => !c.classList.contains('is-hidden')).map((c) => +c.dataset.i);
    lbPos = Math.max(0, lbList.indexOf(i)); renderLB();
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); lenis.stop();
  }
  function renderLB() {
    const w = works[lbList[lbPos]];
    lbMedia.innerHTML = w.type === 'video'
      ? `<video src="${w.src}" poster="${w.poster}" controls autoplay playsinline></video>`
      : `<img src="${w.src}" alt="${esc(w.title)}">`;
    $('#lbTitle').textContent = w.title; $('#lbClient').textContent = w.client; $('#lbCat').textContent = w.category;
    gsap.fromTo(lbMedia.firstElementChild, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' });
  }
  function closeLB() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); lbMedia.innerHTML = ''; lenis.start(); }
  const step = (d) => { lbPos = (lbPos + d + lbList.length) % lbList.length; renderLB(); };
  cardEls.forEach((c) => {
    c.addEventListener('click', () => openLB(+c.dataset.i));
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(+c.dataset.i); } });
  });
  $('#lbClose').addEventListener('click', closeLB);
  $('#lbPrev').addEventListener('click', () => step(-1));
  $('#lbNext').addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target === lbMedia) closeLB(); });
  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1);
  });

  /* =================== FILM STRIP =================== */
  const film = $('#stripFilm');
  gsap.set(film, { rotationY: -16, rotationX: 8, rotationZ: -4 });
  gsap.fromTo(film, { x: () => window.innerWidth * 0.35 }, {
    x: () => -(film.scrollWidth - window.innerWidth * 0.65), ease: 'none',
    scrollTrigger: { trigger: '#process', start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true },
  });
  gsap.from('#stripLabel', { opacity: 0, letterSpacing: '1em', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '#process', start: 'top 60%' } });

  /* =================== ACADEMY =================== */
  gsap.fromTo('#academyStatue', { y: 120, scale: 1.08 }, { y: -80, scale: 1, ease: 'none', scrollTrigger: { trigger: '#academy', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  gsap.to('.halo--academy', { rotation: 360, duration: 40, repeat: -1, ease: 'none' });
  $$('.crt').forEach((c, i) => gsap.to(c, { y: i % 2 ? 24 : -24, duration: 3 + i, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  const courseEls = $$('.course');
  courseEls.forEach((c, i) => {
    gsap.from(c, { y: 160, rotationX: 28, opacity: 0, duration: 1.3, delay: i * 0.12, ease: 'expo.out', scrollTrigger: { trigger: '#courses', start: 'top 85%', once: true } });
    if (finePointer) {
      const rx = gsap.quickTo(c, 'rotationX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: 0.6, ease: 'power3' });
      c.addEventListener('pointermove', (e) => { const b = c.getBoundingClientRect(); rx(-((e.clientY - b.top) / b.height - 0.5) * 8); ry(((e.clientX - b.left) / b.width - 0.5) * 10); });
      c.addEventListener('pointerleave', () => { rx(0); ry(0); });
    }
  });
  gsap.from('#followStrip', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#followStrip', start: 'top 95%' } });

  /* =================== ABOUT =================== */
  gsap.to('#aboutRing', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top 80%', end: 'center 45%', scrub: 1 } });
  gsap.fromTo('#aboutPortrait', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  gsap.from('.about__portrait', { clipPath: 'inset(20% 20% 20% 20% round 28px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '#about', start: 'top 70%' } });

  /* =================== CONTACT BLOB =================== */
  const blobWrap = $('#blobWrap'), b1 = $('#b1'), b2 = $('#b2'), b3 = $('#b3');
  const bm = { x: 300, y: 300, tx: 300, ty: 300, hover: 0, th: 0 };
  blobWrap.addEventListener('pointermove', (e) => {
    const r = blobWrap.getBoundingClientRect();
    bm.tx = ((e.clientX - r.left) / r.width) * 600; bm.ty = ((e.clientY - r.top) / r.height) * 600; bm.th = 1;
  });
  blobWrap.addEventListener('pointerleave', () => { bm.tx = 300; bm.ty = 300; bm.th = 0; });
  gsap.ticker.add(() => {
    const t = performance.now() / 1000;
    bm.x += (bm.tx - bm.x) * 0.08; bm.y += (bm.ty - bm.y) * 0.08; bm.hover += (bm.th - bm.hover) * 0.06;
    b1.setAttribute('cx', 300 + Math.sin(t * 0.8) * 14); b1.setAttribute('cy', 300 + Math.cos(t * 0.6) * 12);
    b1.setAttribute('r', 150 + Math.sin(t * 1.3) * 6 + bm.hover * 10);
    const dx = (bm.x - 300) * 0.55, dy = (bm.y - 300) * 0.55;
    b2.setAttribute('cx', 300 + dx + Math.sin(t * 1.1) * 40); b2.setAttribute('cy', 300 + dy + Math.cos(t * 0.9) * 50);
    b3.setAttribute('cx', 300 + dx * 1.25 + Math.cos(t * 0.7) * 120); b3.setAttribute('cy', 300 + dy * 1.25 + Math.sin(t * 0.8) * 110);
    b3.setAttribute('r', 62 + Math.sin(t * 1.7) * 8);
  });
  gsap.from('#blobWrap', { scale: 0.4, opacity: 0, duration: 1.6, ease: 'elastic.out(1, .55)', scrollTrigger: { trigger: '#contact', start: 'top 70%' } });
  gsap.from('.ccard', { y: 60, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#contactCards', start: 'top 92%' } });

  /* =================== MAGNETIC BUTTONS =================== */
  if (finePointer) $$('.magnetic').forEach((m) => {
    const mx = gsap.quickTo(m, 'x', { duration: 0.5, ease: 'power3' }), my = gsap.quickTo(m, 'y', { duration: 0.5, ease: 'power3' });
    m.addEventListener('pointermove', (e) => { const b = m.getBoundingClientRect(); mx((e.clientX - b.left - b.width / 2) * 0.3); my((e.clientY - b.top - b.height / 2) * 0.3); });
    m.addEventListener('pointerleave', () => { mx(0); my(0); });
  });

  /* =================== CURSOR =================== */
  if (finePointer) {
    const cur = $('#cursor'), dot = cur.querySelector('.cursor__dot'), ringEl = cur.querySelector('.cursor__ring'), label = $('#cursorLabel');
    const p = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2 };
    window.addEventListener('pointermove', (e) => { p.x = e.clientX; p.y = e.clientY; dot.style.transform = `translate(${p.x}px,${p.y}px)`; }, { passive: true });
    gsap.ticker.add(() => { p.rx += (p.x - p.rx) * 0.16; p.ry += (p.y - p.ry) * 0.16; ringEl.style.transform = `translate(${p.rx}px,${p.ry}px)`; });
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cursor], a, button');
      if (!t) { cur.classList.remove('is-label', 'is-link'); return; }
      if (t.dataset.cursor) { label.textContent = t.dataset.cursor; cur.classList.add('is-label'); cur.classList.remove('is-link'); }
      else { cur.classList.add('is-link'); cur.classList.remove('is-label'); }
    });
    document.addEventListener('pointerleave', () => cur.style.opacity = 0);
    document.addEventListener('pointerenter', () => cur.style.opacity = 1);
  }

  window.addEventListener('load', () => { ScrollTrigger.refresh(); if (window.AJS_SCENE) window.AJS_SCENE.measure(); });
})();
