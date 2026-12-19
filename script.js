/* ==========================================================================
   EDIT YOUR DETAILS & PHOTOS HERE
   To use your own photos, drop .jpg/.png files into /assets and update `src`.
   ========================================================================== */
const SITE_DATA = {
  portrait: "assets/profile.jpeg",          // Part 1 hero portrait & Insta avatar
  instaProfile: "assets/insta-profile.jpg", // Part 4 Instagram showcase photo
  portraitBack: "assets/profile-back.jpg",  // Part 1 hero card BACK side (shown after flip)
  instaHandle: "Moment_Maker_0_",
  instaUrl: "https://www.instagram.com/_moment_maker_0_?hvrq=dmZtYTZtcnljaWZk",
  email: "Himanshuraj.2580012@gmail.com",
  phone: "+91 85410 31158",
  location: "Bhopal, India ·",

  travel: [
    {
      title: "Assi Ghat, Varanasi",
      desc: "Temple spires glowing softly against a pastel dusk sky.",
      meta: "Travel Series · 01",
      src: "assets/travel-assi-ghat.jpg",
      
    },
    {
      title: "Morning from Varanasi",
      desc: "Quiet contemplation framed in saffron beside drifting boats.",
      meta: "Travel Series · 02",
      src: "assets/travel-sadhu-river.jpg",
    },
    {
      title: "Masan Holi, Varanasi",
      desc: "Raw documentary portrait steeped in devotion and ritual.",
      meta: "Travel Series · 03",
      src: "assets/travel-aghori.jpg",
    },
    {
      title: "Massan Holi, ",
      desc: "Colors, ashes, and unwavering gaze amidst the festival crowd.",
      meta: "Travel Series · 04",
      src: "assets/travel-shiva-holi.jpg",
    },
    {
      title: "Snow-Dusted Ridge, Kashmir",
      desc: "Clouds sweeping gently across quiet pine-lined mountain slopes.",
      meta: "Travel Series · 05",
      src: "assets/travel-himalayan-peak.jpg",
    },
    {
      title: "Kerwa Dam Cottages, Bhopal",
      desc: "Red rooftops nestled inside lush monsoon foliage and fog.",
      meta: "Travel Series · 06",
      src: "assets/travel-hill-cottages.jpg",
    },
    {
      title: "Bee Waterfall, Pachmarhi",
      desc: "Cascading water framed naturally between dark woodland trees.",
      meta: "Travel Series · 07",
      src: "assets/travel-waterfall.jpg",
    },
    {
      title: "Maha Kumbh, Prayagraj",
      desc: "Intense night portrait beneath a raised trishul and glowing haze.",
      meta: "Travel Series · 08",
      src: "assets/travel-naga-sadhu.jpg",
    },
  ],

  events: [
    {
      title: "CM Mohan Yadav — FED Expo 2025",
      desc: "Keynote address at the 2nd Edition of FED Expo, November 2025.",
      meta: "FED Expo 2025 · 01",
      src: "assets/event-cm-mohan-yadav.jpg",
    },
    {
      title: "Lamp Lighting — FED Expo 2025",
      desc: "Ceremonial inauguration with dignitaries on the main stage.",
      meta: "FED Expo 2025 · 02",
      src: "assets/event-fedexpo-lamp.jpg",
    },
    {
      title: "FED Expo 2025 Stage Panel",
      desc: "Leadership and trade representatives during the 2nd Edition.",
      meta: "FED Expo 2025 · 03",
      src: "assets/event-fedexpo-stage.jpg",
    },
    {
      title: "FED Expo 2025 — Guest Arrival",
      desc: "Candid welcome moment amidst delegates and press coverage.",
      meta: "FED Expo 2025 · 04",
      src: "assets/event-fedexpo-arrival.jpg",
    },
    {
      title: "LNCT College Event — Auditorium",
      desc: "Full house of students gathered for the campus seminar.",
      meta: "College Event · 05",
      src: "assets/event-lnct-auditorium.jpg",
    },
    {
      title: "LNCT College Event — Guest Panel",
      desc: "Industry speakers sharing insights on stage at LNCT.",
      meta: "College Event · 06",
      src: "assets/event-lnct-panel.jpg",
    },
  ],
};

/* ==========================================================================
   HELPERS
   ========================================================================== */
const pad = (n) => String(n).padStart(2, "0");
const wrapIndex = (i, len) => ((i % len) + len) % len;
const shortestDelta = (i, active, len) => {
  let d = i - active;
  if (d > len / 2) d -= len;
  if (d < -len / 2) d += len;
  return d;
};
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasThree = typeof window.THREE !== "undefined";
const hasGsap = typeof window.gsap !== "undefined";

/* ==========================================================================
   POPULATE PROFILE, INSTAGRAM GRID & CONTACT
   ========================================================================== */
function hydrateStaticData() {
  document.getElementById("hero-portrait").src = SITE_DATA.portrait;
  document.getElementById("insta-avatar-img").src = SITE_DATA.portrait;
  document.getElementById("insta-profile-img").src = SITE_DATA.instaProfile;
  document.getElementById("insta-handle").textContent = SITE_DATA.instaHandle;
  document.getElementById("insta-link").href = SITE_DATA.instaUrl;

  const emailEl = document.getElementById("contact-email");
  emailEl.textContent = SITE_DATA.email;
  emailEl.href = `mailto:${SITE_DATA.email}`;

  const phoneEl = document.getElementById("contact-phone");
  phoneEl.textContent = SITE_DATA.phone;
  phoneEl.href = `tel:${SITE_DATA.phone.replace(/\s+/g, "")}`;

  document.getElementById("contact-location").textContent = SITE_DATA.location;

  const copyBtn = document.getElementById("copy-insta");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_DATA.instaHandle);
      copyBtn.textContent = "Copied";
    } catch {
      copyBtn.textContent = SITE_DATA.instaHandle;
    }
    setTimeout(() => (copyBtn.textContent = "Copy ID"), 1800);
  });
}

/* ==========================================================================
   AMBIENT THREE.JS DARKROOM BACKGROUND
   ========================================================================== */
function initAmbientScene() {
  if (!hasThree) return;
  const canvas = document.getElementById("bg-canvas");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 11;

  // Floating darkroom dust motes
  const count = 260;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 26;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xe2b47a,
    size: 0.055,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const dust = new THREE.Points(particleGeo, particleMat);
  scene.add(dust);

  // Minimalist optical lens / shutter rings
  const ringGroup = new THREE.Group();
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xe2b47a,
    transparent: true,
    opacity: 0.09,
    wireframe: false,
  });
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.012, 8, 96), ringMat);
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.15, 0.008, 8, 72),
    ringMat.clone()
  );
  innerRing.material.opacity = 0.06;
  innerRing.rotation.x = 0.35;
  ringGroup.add(outerRing, innerRing);
  ringGroup.position.set(0, 0.2, -5.5);
  scene.add(ringGroup);

  const mouse = { x: 0, y: 0 };
  const smooth = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => {
    mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  if (hasGsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(ringGroup.rotation, {
      z: Math.PI * 0.9,
      x: 0.55,
      scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
      },
    });
  }

  const resize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener("resize", resize);

  const clock = new THREE.Clock();
  const render = () => {
    const t = clock.getElapsedTime();
    smooth.x += (mouse.x - smooth.x) * 0.04;
    smooth.y += (mouse.y - smooth.y) * 0.04;

    if (!reducedMotion) {
      dust.rotation.y = t * 0.018 + smooth.x * 0.08;
      dust.rotation.x = Math.sin(t * 0.08) * 0.04 + smooth.y * 0.04;
      ringGroup.rotation.y = smooth.x * 0.14;
      ringGroup.position.y = 0.2 - smooth.y * 0.25 + Math.sin(t * 0.4) * 0.12;
    }

    renderer.render(scene, camera);
    requestAnimationFrame(render);
  };
  render();
}

/* ==========================================================================
   3D TILT CARDS (HERO PORTRAIT & INSTAGRAM BOX)
   ========================================================================== */
function attachTilt(el, maxDeg = 10) {
  if (!el || reducedMotion) return;
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const rx = (-py * maxDeg).toFixed(2);
    const ry = (px * maxDeg).toFixed(2);
    if (hasGsap) {
      gsap.to(el, { rotateX: rx, rotateY: ry, duration: 0.4, ease: "power2.out", transformPerspective: 1000 });
    } else {
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  });
  el.addEventListener("pointerleave", () => {
    if (hasGsap) {
      gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.7, ease: "power3.out" });
    } else {
      el.style.transform = "";
    }
  });
}

/* ==========================================================================
   REUSABLE 3D COVERFLOW CAROUSEL (THREE.JS WEBGL + CSS 3D FALLBACK)
   ========================================================================== */
function createCarousel3D(key, items, openLightbox, options = {}) {
  const landscape = Boolean(options.landscape);
  const stage = document.getElementById(`${key}-stage`);
  if (landscape) stage.classList.add("landscape");
  const counterEl = document.getElementById(`${key}-counter`);
  const titleEl = document.getElementById(`${key}-title`);
  const descEl = document.getElementById(`${key}-desc`);
  const metaEl = document.getElementById(`${key}-meta`);

  const state = { active: 0, visualIndex: 0 };

  function updateCaption(index) {
    const item = items[index];
    counterEl.textContent = `${pad(index + 1)} / ${pad(items.length)}`;
    const swap = () => {
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      metaEl.textContent = item.meta;
    };
    if (hasGsap && !reducedMotion) {
      gsap.fromTo(
        [titleEl, descEl, metaEl],
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: "power2.out", onStart: swap }
      );
    } else {
      swap();
    }
  }

  let layoutFn = () => {};
  const goTo = (nextIndex) => {
    state.active = wrapIndex(nextIndex, items.length);
    updateCaption(state.active);
    if (hasGsap && !reducedMotion) {
      gsap.killTweensOf(state);
      const diff = shortestDelta(state.active, wrapIndex(state.visualIndex, items.length), items.length);
      gsap.to(state, {
        visualIndex: state.visualIndex + diff,
        duration: 0.85,
        ease: "power3.out",
        onUpdate: () => layoutFn(state.visualIndex),
        onComplete: () => {
          state.visualIndex = state.active;
          layoutFn(state.visualIndex);
        },
      });
    } else {
      state.visualIndex = state.active;
      layoutFn(state.visualIndex);
    }
  };

  // Drag / swipe gestures shared by both WebGL and CSS 3D modes
  let dragStartX = 0;
  let dragging = false;
  let moved = false;

  const onDown = (e) => {
    dragging = true;
    moved = false;
    dragStartX = e.clientX;
  };
  const onMove = (e) => {
    if (!dragging) return;
    if (Math.abs(e.clientX - dragStartX) > 10) moved = true;
  };
  const onUp = (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 48) {
      goTo(state.active + (dx < 0 ? 1 : -1));
    }
  };

  stage.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);

  // Use CSS 3D directly on file:// to avoid local texture CORS errors
  const canUseWebGLTextures = hasThree && window.location.protocol !== "file:";

  if (canUseWebGLTextures) {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      renderer = null;
    }

    if (renderer) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(stage.clientWidth, stage.clientHeight);
      stage.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        38,
        stage.clientWidth / Math.max(stage.clientHeight, 1),
        0.1,
        50
      );
      camera.position.set(0, 0.08, 7.2);

      // Warm darkroom gallery lighting
      scene.add(new THREE.AmbientLight(0xf6efe6, 0.82));
      const keyLight = new THREE.DirectionalLight(0xffdca8, 0.65);
      keyLight.position.set(2, 4, 6);
      scene.add(keyLight);

      const cards = [];
      const cardW = landscape ? 3.55 : 2.55;
      const cardH = landscape ? 2.66 : 3.4;
      const loader = new THREE.TextureLoader();

      items.forEach((item, idx) => {
        const group = new THREE.Group();

        // Thin hairline frame behind photo
        const frame = new THREE.Mesh(
          new THREE.PlaneGeometry(cardW + 0.055, cardH + 0.055),
          new THREE.MeshBasicMaterial({ color: 0xe2b47a, transparent: true, opacity: 0.28 })
        );
        frame.position.z = -0.025;
        group.add(frame);

        const mat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.7,
          metalness: 0.08,
          transparent: true,
          opacity: 1,
        });

        // Render SVG/PNG cleanly via canvas texture for crisp WebGL rendering
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = landscape ? 1024 : 768;
          c.height = landscape ? 768 : 1024;
          const ctx = c.getContext("2d");
          // Object-fit: cover with slight upper bias to protect portraits/heads
          const ir = img.width / Math.max(img.height, 1);
          const cr = c.width / c.height;
          let sx = 0, sy = 0, sw = img.width, sh = img.height;
          if (ir > cr) {
            sw = img.height * cr;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / cr;
            sy = (img.height - sh) * 0.2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
          const tex = new THREE.CanvasTexture(c);
          tex.colorSpace = THREE.SRGBColorSpace;
          mat.map = tex;
          mat.needsUpdate = true;
        };
        img.onerror = () => {
          loader.load(item.src, (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            mat.map = tex;
            mat.needsUpdate = true;
          });
        };
        img.src = item.src;

        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(cardW, cardH), mat);
        mesh.userData.index = idx;
        group.add(mesh);

        // Soft floor reflection shadow card
        const reflection = new THREE.Mesh(
          new THREE.PlaneGeometry(cardW, 0.9),
          new THREE.MeshBasicMaterial({
            color: 0xe2b47a,
            transparent: true,
            opacity: 0.05,
            depthWrite: false,
          })
        );
        reflection.position.set(0, -cardH / 2 - 0.62, -0.05);
        group.add(reflection);

        scene.add(group);
        cards.push({ group, mesh, mat, frame });
      });

      const pointer = { x: 0, y: 0 };
      stage.addEventListener("pointermove", (e) => {
        const r = stage.getBoundingClientRect();
        pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      });
      stage.addEventListener("pointerleave", () => {
        pointer.x = 0;
        pointer.y = 0;
      });

      // Click side card to center it, or center card to open full lightbox
      const raycaster = new THREE.Raycaster();
      renderer.domElement.addEventListener("click", (e) => {
        if (moved) return;
        const r = renderer.domElement.getBoundingClientRect();
        const ndc = new THREE.Vector2(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          -((e.clientY - r.top) / r.height) * 2 + 1
        );
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(cards.map((c) => c.mesh));
        if (!hits.length) return;
        const idx = hits[0].object.userData.index;
        if (idx === state.active) openLightbox(key, idx);
        else goTo(idx);
      });

      layoutFn = (visualIdx) => {
        const norm = wrapIndex(visualIdx, items.length);
        const wide = stage.clientWidth > 760;
        const spreadX = landscape ? (wide ? 3.2 : 2.15) : (wide ? 2.55 : 1.75);

        cards.forEach(({ group, mat, frame }, i) => {
          const d = shortestDelta(i, norm, items.length);
          const abs = Math.abs(d);
          const visible = abs <= 2.25;
          group.visible = visible;
          if (!visible) return;

          const sign = d === 0 ? 0 : d > 0 ? 1 : -1;
          group.position.x = d * spreadX - sign * Math.max(0, abs - 1) * 0.45;
          group.position.y = -Math.min(abs, 2) * 0.14;
          group.position.z = 1.05 - abs * 1.45;
          group.rotation.y = Math.max(-0.72, Math.min(0.72, -d * 0.56));
          const scale = Math.max(0.68, 1 - abs * 0.14);
          group.scale.setScalar(scale);
          mat.opacity = Math.max(0.18, 1 - abs * 0.34);
          frame.material.opacity = abs < 0.35 ? 0.5 : 0.16;
          group.renderOrder = Math.round(100 - abs * 20);
        });
      };

      const resize = () => {
        const w = stage.clientWidth;
        const h = Math.max(stage.clientHeight, 1);
        camera.aspect = w / h;
        camera.position.z = w < 640 ? 8.8 : 7.2;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        layoutFn(state.visualIndex);
      };
      window.addEventListener("resize", resize);
      resize();
      updateCaption(0);

      const render = () => {
        if (!reducedMotion) {
          camera.position.x += (pointer.x * 0.32 - camera.position.x) * 0.05;
          camera.position.y += (0.08 - pointer.y * 0.18 - camera.position.y) * 0.05;
          camera.lookAt(0, -0.05, 0);
        }
        renderer.render(scene, camera);
        requestAnimationFrame(render);
      };
      render();

      return { goTo, getActive: () => state.active };
    }
  }

  // Hardware-accelerated CSS 3D Coverflow fallback (e.g. file:// offline view)
  stage.classList.add("css-fallback");
  const cardEls = items.map((item, idx) => {
    const el = document.createElement("div");
    el.className = "css-card";
    el.innerHTML = `<img src="${item.src}" alt="${item.title}" />`;
    el.addEventListener("click", () => {
      if (moved) return;
      if (idx === state.active) openLightbox(key, idx);
      else goTo(idx);
    });
    stage.appendChild(el);
    return el;
  });

  layoutFn = (visualIdx) => {
    const norm = wrapIndex(visualIdx, items.length);
    const spread = landscape
      ? (window.innerWidth < 680 ? 175 : 300)
      : (window.innerWidth < 680 ? 135 : 230);
    cardEls.forEach((el, i) => {
      const d = shortestDelta(i, norm, items.length);
      const abs = Math.abs(d);
      const x = d * spread;
      const z = -abs * 180;
      const ry = Math.max(-46, Math.min(46, -d * 34));
      const scale = Math.max(0.68, 1 - abs * 0.14);
      el.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${ry}deg) scale(${scale})`;
      el.style.opacity = abs > 2.2 ? "0" : String(Math.max(0.24, 1 - abs * 0.34));
      el.style.zIndex = String(Math.round(50 - abs * 10));
    });
  };
  layoutFn(0);
  updateCaption(0);
  window.addEventListener("resize", () => layoutFn(state.visualIndex));

  return { goTo, getActive: () => state.active };
}

/* ==========================================================================
   FULLSCREEN LIGHTBOX
   ========================================================================== */
function initLightbox(carousels) {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const meta = document.getElementById("lightbox-meta");
  let activeKey = "travel";
  let activeIdx = 0;

  const show = () => {
    const item = SITE_DATA[activeKey][activeIdx];
    img.src = item.src;
    img.alt = item.title;
    title.textContent = item.title;
    meta.textContent = `${item.desc} · ${item.meta}`;
  };

  const open = (key, idx) => {
    activeKey = key;
    activeIdx = idx;
    show();
    box.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    box.hidden = true;
    document.body.style.overflow = "";
  };

  const step = (dir) => {
    const len = SITE_DATA[activeKey].length;
    activeIdx = wrapIndex(activeIdx + dir, len);
    show();
    carousels[activeKey]?.goTo(activeIdx);
  };

  document.getElementById("lightbox-close").addEventListener("click", close);
  document.getElementById("lightbox-prev").addEventListener("click", () => step(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => step(1));
  box.addEventListener("click", (e) => {
    if (e.target === box) close();
  });

  window.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  return open;
}

/* ==========================================================================
   CONTACT FORM (CLIENT-SIDE VALIDATION + MAILTO HANDOFF)
   shortcut: opens the user's email client instead of calling a backend API; connect Formspree/EmailJS to send silently.
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const type = String(data.get("type") || "");
    const message = String(data.get("message") || "").trim();

    if (!name || !email.includes("@") || !message) {
      feedback.textContent = "Please fill in your name, a valid email, and a short project note.";
      return;
    }

    const subject = encodeURIComponent(`Photography Inquiry (${type}) — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nShoot: ${type}\n\n${message}`);
    window.location.href = `mailto:${SITE_DATA.email}?subject=${subject}&body=${body}`;
    feedback.textContent = `Opening your mail app to message ${SITE_DATA.email}...`;
    form.reset();
  });
}

/* ==========================================================================
   ENTRANCE CHOREOGRAPHY & NAV STATE
   ========================================================================== */
function initMotion() {
  const header = document.querySelector(".site-header");
  window.addEventListener(
    "scroll",
    () => header.classList.toggle("scrolled", window.scrollY > 36),
    { passive: true }
  );

  if (!hasGsap || reducedMotion) return;

  gsap.from(".hero-anim", {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.1,
    ease: "power3.out",
    clearProps: "transform",
  });

  if (window.ScrollTrigger) {
    gsap.utils.toArray(".gallery-section, .insta-section, .contact-section").forEach((sec) => {
      gsap.from(sec.querySelectorAll(".section-head, .carousel-wrapper, .slide-caption, .insta-card, .contact-inner > *"), {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: sec, start: "top 78%", once: true },
      });
    });
  }
}

/* ==========================================================================
   BOOT
   ========================================================================== */
hydrateStaticData();
initAmbientScene();
attachTilt(document.getElementById("portrait-card"), 11);
attachTilt(document.getElementById("insta-card"), 7);

const carousels = {};
const openLightbox = initLightbox(carousels);
carousels.travel = createCarousel3D("travel", SITE_DATA.travel, openLightbox);
carousels.events = createCarousel3D("events", SITE_DATA.events, openLightbox, { landscape: true });

document.querySelectorAll(".nav-arrow").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.carousel;
    const dir = Number(btn.dataset.dir);
    carousels[key]?.goTo(carousels[key].getActive() + dir);
  });
});

document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.open;
    openLightbox(key, carousels[key].getActive());
  });
});

initContactForm();
initMotion();
