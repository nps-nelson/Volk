/* ==========================================================================
   VOLK — Moteur Hero Hybride 3D & HUD (6 Calques, Mode Globe)
   ========================================================================== */

(() => {
  "use strict";

  const state = {
    rotationSpeed: 1.0,
    theme: "cyan",
    isDragging: false,
    prevPointer: { x: 0, y: 0 },
    targetRot: { x: 0.25, y: 0 },
    currentRot: { x: 0.25, y: 0 },
    pointerNorm: { x: 0, y: 0 },
    fps: 60
  };

  const THEME_COLORS = {
    cyan: { primary: 0x00e5ff, secondary: 0x7c4dff, css: "#00e5ff" },
    amber: { primary: 0xffb300, secondary: 0xff5252, css: "#ffb300" },
    emerald: { primary: 0x00e676, secondary: 0x00b0ff, css: "#00e676" }
  };

  const HUBS = [
    { name: "PARIS", lat: 48.8566, lon: 2.3522 },
    { name: "TOKYO", lat: 35.6762, lon: 139.6503 },
    { name: "NEW YORK", lat: 40.7128, lon: -74.006 },
    { name: "SÃO PAULO", lat: -23.5505, lon: -46.6333 },
    { name: "SINGAPOUR", lat: 1.3521, lon: 103.8198 },
    { name: "NAIROBI", lat: -1.2921, lon: 36.8219 }
  ];

  /* ------------------------------------------------------------------------
     1. CALQUE 1 : Champ d'étoiles Canvas 2D
     ------------------------------------------------------------------------ */
  function initStarfield() {
    const canvas = document.getElementById("starfield-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(160, Math.floor((canvas.width * canvas.height) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.7 + 0.2,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.x = (s.x + s.vx + canvas.width) % canvas.width;
        s.y = (s.y + s.vy + canvas.height) % canvas.height;
        ctx.fillStyle = `rgba(220, 238, 255, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     2. CALQUE 3 : Particules orbitales réactives au pointeur
     ------------------------------------------------------------------------ */
  function initParticles() {
    const canvas = document.getElementById("particles-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = Array.from({ length: 42 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.2 + 0.8,
        speedY: -Math.random() * 0.35 - 0.1,
        alpha: Math.random() * 0.45 + 0.15
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const color = THEME_COLORS[state.theme].css;
      for (const p of particles) {
        p.y += p.speedY;
        p.x += state.pointerNorm.x * 0.35;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     3. CALQUE 2 : Globe 3D (Three.js WebGL + Fallback Canvas 2D)
     ------------------------------------------------------------------------ */
  function latLonToVec3(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  }

  function initGlobe3D() {
    const container = document.getElementById("globe-container");
    if (!container) return;

    // Fallback Canvas 2D si Three.js n'est pas chargé ou WebGL indisponible
    if (typeof THREE === "undefined") {
      initGlobeFallback2D(container);
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      initGlobeFallback2D(container);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 5.4;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const radius = 1.68;

    // Sphère de base sombre
    const coreGeo = new THREE.SphereGeometry(radius * 0.985, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x060d1f,
      transparent: true,
      opacity: 0.92
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // Maillage géodésique wireframe
    const wireGeo = new THREE.IcosahedronGeometry(radius, 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: THEME_COLORS[state.theme].primary,
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // Nuage de points sur la sphère
    const dotCount = 1100;
    const dotPositions = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = radius * 1.006;
      dotPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dotPositions[i * 3 + 1] = r * Math.cos(phi);
      dotPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: THEME_COLORS[state.theme].primary,
      size: 0.024,
      transparent: true,
      opacity: 0.75
    });
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    // Anneaux orbitaux inclinés
    const ringGeo = new THREE.RingGeometry(radius * 1.24, radius * 1.255, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: THEME_COLORS[state.theme].secondary,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.5
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    ring1.rotation.y = 0.35;
    globeGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.scale.setScalar(1.12);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -0.5;
    globeGroup.add(ring2);

    // Hubs & Arcs géodésiques
    const hubMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const hubGeo = new THREE.SphereGeometry(0.038, 12, 12);
    const arcMat = new THREE.LineBasicMaterial({
      color: THEME_COLORS[state.theme].primary,
      transparent: true,
      opacity: 0.65
    });

    const hubVectors = HUBS.map((h) => {
      const vec = latLonToVec3(h.lat, h.lon, radius * 1.015);
      const marker = new THREE.Mesh(hubGeo, hubMat);
      marker.position.copy(vec);
      globeGroup.add(marker);
      return vec;
    });

    for (let i = 0; i < hubVectors.length; i++) {
      const a = hubVectors[i];
      const b = hubVectors[(i + 1) % hubVectors.length];
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.32);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
      globeGroup.add(new THREE.Line(arcGeo, arcMat));
    }

    function updateGlobePlacement() {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      // Décale le globe à droite sur desktop pour laisser place au texte Hero
      globeGroup.position.x = w > 960 ? 1.35 : 0;
      globeGroup.position.y = w > 960 ? 0 : -0.45;
      const scale = w > 960 ? 1 : 0.78;
      globeGroup.scale.setScalar(scale);
    }

    updateGlobePlacement();
    window.addEventListener("resize", updateGlobePlacement);

    // Interactions pointeur (drag & parallax)
    container.addEventListener("pointerdown", (e) => {
      state.isDragging = true;
      state.prevPointer = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("pointerup", () => {
      state.isDragging = false;
    });

    window.addEventListener("pointermove", (e) => {
      state.pointerNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
      state.pointerNorm.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (state.isDragging) {
        const dx = e.clientX - state.prevPointer.x;
        const dy = e.clientY - state.prevPointer.y;
        state.targetRot.y += dx * 0.0065;
        state.targetRot.x = Math.max(-1.1, Math.min(1.1, state.targetRot.x + dy * 0.0065));
        state.prevPointer = { x: e.clientX, y: e.clientY };
      }
    });

    // Mise à jour thème
    window.addEventListener("volk:theme-change", () => {
      const colors = THEME_COLORS[state.theme];
      wireMat.color.setHex(colors.primary);
      dotMat.color.setHex(colors.primary);
      arcMat.color.setHex(colors.primary);
      ringMat.color.setHex(colors.secondary);
    });

    // Boucle de rendu + calcul FPS
    let frames = 0;
    let lastFpsTime = performance.now();

    function animate(now) {
      requestAnimationFrame(animate);

      if (!state.isDragging) {
        state.targetRot.y += 0.0025 * state.rotationSpeed;
      }

      state.currentRot.x += (state.targetRot.x - state.currentRot.x) * 0.08;
      state.currentRot.y += (state.targetRot.y - state.currentRot.y) * 0.08;

      globeGroup.rotation.x = state.currentRot.x + state.pointerNorm.y * 0.06;
      globeGroup.rotation.y = state.currentRot.y;

      ring1.rotation.z += 0.003 * state.rotationSpeed;
      ring2.rotation.z -= 0.002 * state.rotationSpeed;

      renderer.render(scene, camera);

      // Télémétrie HUD en direct
      frames++;
      if (now - lastFpsTime >= 600) {
        state.fps = Math.min(60, Math.round((frames * 1000) / (now - lastFpsTime)));
        frames = 0;
        lastFpsTime = now;
        updateTelemetryHUD();
      }
    }

    requestAnimationFrame(animate);
  }

  /* Fallback Canvas 2D minimaliste si WebGL est absent */
  function initGlobeFallback2D(container) {
    const canvas = document.createElement("canvas");
    container.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    function draw(t) {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      const cx = canvas.width > 960 ? canvas.width * 0.7 : canvas.width * 0.5;
      const cy = canvas.height * 0.5;
      const r = Math.min(canvas.width, canvas.height) * 0.28;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = THEME_COLORS[state.theme].css;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.abs(Math.cos(t * 0.0005 + i * 0.4)) * r, r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     4. TÉLÉMÉTRIE HUD & CONTRÔLES STUDIO (6 CALQUES)
     ------------------------------------------------------------------------ */
  function updateTelemetryHUD() {
    const navFps = document.getElementById("nav-fps");
    const metricFps = document.getElementById("metric-fps");
    const azEl = document.getElementById("hud-azimuth");
    const coordsEl = document.getElementById("hud-coords");

    if (navFps) navFps.textContent = `${state.fps} FPS`;
    if (metricFps) metricFps.textContent = String(state.fps);

    const deg = (((state.currentRot.y * 180) / Math.PI) % 360 + 360) % 360;
    if (azEl) azEl.textContent = `${deg.toFixed(1).padStart(5, "0")}°`;

    if (coordsEl) {
      const lat = (48.85 + Math.sin(state.currentRot.x) * 35).toFixed(4);
      const lon = ((deg - 180) * 0.8).toFixed(4);
      coordsEl.textContent = `LAT ${lat}° N · LON ${lon}° E`;
    }
  }

  function initStudioControls() {
    const dock = document.getElementById("studio-dock");
    const toggleBtn = document.getElementById("toggle-studio-btn");
    const closeBtn = document.getElementById("dock-close-btn");
    const speedSlider = document.getElementById("speed-slider");
    const speedVal = document.getElementById("speed-val");
    const resetBtn = document.getElementById("reset-globe-btn");
    const activeLayersEl = document.getElementById("hud-active-layers");

    function setDockOpen(open) {
      if (!dock) return;
      dock.classList.toggle("is-collapsed", !open);
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(open));
    }

    toggleBtn?.addEventListener("click", () => {
      const isCollapsed = dock?.classList.contains("is-collapsed");
      setDockOpen(Boolean(isCollapsed));
    });

    closeBtn?.addEventListener("click", () => setDockOpen(false));

    // Gestion des 6 calques
    const checkboxes = document.querySelectorAll('#layer-toggles input[type="checkbox"]');
    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        const layerNum = cb.getAttribute("data-target-layer");
        const layerEl = document.querySelector(`.hero-layer[data-layer="${layerNum}"]`);
        if (layerEl) {
          layerEl.classList.toggle("is-hidden", !cb.checked);
        }
        const activeCount = Array.from(checkboxes).filter((c) => c.checked).length;
        if (activeLayersEl) activeLayersEl.textContent = `${activeCount}/6`;
      });
    });

    // Vitesse orbitale
    speedSlider?.addEventListener("input", () => {
      state.rotationSpeed = parseFloat(speedSlider.value);
      if (speedVal) speedVal.textContent = `${state.rotationSpeed.toFixed(1)}x`;
    });

    // Thèmes HUD
    const themeBtns = document.querySelectorAll(".theme-chip");
    themeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const theme = btn.getAttribute("data-set-theme") || "cyan";
        state.theme = theme;
        document.documentElement.setAttribute("data-theme", theme);
        themeBtns.forEach((b) => b.classList.toggle("active", b === btn));
        window.dispatchEvent(new CustomEvent("volk:theme-change", { detail: theme }));
      });
    });

    // Recentrer le globe
    resetBtn?.addEventListener("click", () => {
      state.targetRot = { x: 0.25, y: 0 };
    });

    // Clic sur les cartes de la section "Anatomie des 6 calques"
    document.querySelectorAll(".layer-card[data-focus-layer]").forEach((card) => {
      card.addEventListener("click", () => {
        document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
        setDockOpen(true);
      });
    });
  }

  /* ------------------------------------------------------------------------
     INITIALISATION GLOBALE
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initStarfield();
    initParticles();
    initGlobe3D();
    initStudioControls();
  });
})();
