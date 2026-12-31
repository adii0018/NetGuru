import "./JellyPetMascot.css";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import { useDevicePerformance } from "@/hooks/useDevicePerformance";

type ExpressionMode = "awake" | "happy" | "sleep";

interface ParticleItem {
  sprite: THREE.Sprite;
  vx: number;
  vy: number;
  age: number;
  life: number;
  baseScale: number;
  spin: number;
}

const POKE_LINES = [
  "Boing!",
  "Again! Again!",
  "Jelly! Poke me, I wobble",
  "Visit Bhawarkua, Indore!",
  "I can do this all day",
] as const;

interface JellyPalette {
  body: string;
  core: string;
  emissive: string;
  coreEmissive: string;
  rim: string;
  zzz: string;
}

const JELLY_PALETTES: Record<string, JellyPalette> = {
  sky: {
    body: "#38bdf8",
    core: "#bae6fd",
    emissive: "#0c4a6e",
    coreEmissive: "#0284c7",
    rim: "#7dd3fc",
    zzz: "#38bdf8",
  },
  ember: {
    body: "#f1601f",
    core: "#ffb88e",
    emissive: "#7c2408",
    coreEmissive: "#d9500f",
    rim: "#ffb169",
    zzz: "#ff8f57",
  },
  rose: {
    body: "#ff5f98",
    core: "#ff99be",
    emissive: "#520928",
    coreEmissive: "#ff4283",
    rim: "#ffb3d1",
    zzz: "#ff7eb3",
  },
  jade: {
    body: "#10b981",
    core: "#6ee7b7",
    emissive: "#064e3b",
    coreEmissive: "#059669",
    rim: "#a7f3d0",
    zzz: "#34d399",
  },
  graphite: {
    body: "#a1a1aa",
    core: "#e4e4e7",
    emissive: "#27272a",
    coreEmissive: "#71717a",
    rim: "#f4f4f5",
    zzz: "#d4d4d8",
  },
};

function readActivePalette(): JellyPalette {
  const key =
    typeof document !== "undefined"
      ? document.documentElement.getAttribute("data-accent") ?? "sky"
      : "sky";
  if (key in JELLY_PALETTES) {
    return JELLY_PALETTES[key];
  }
  if (typeof document !== "undefined") {
    const accentVar = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent")
      .trim();
    if (accentVar) {
      return {
        body: accentVar,
        core: accentVar,
        emissive: "#1b1b1f",
        coreEmissive: accentVar,
        rim: accentVar,
        zzz: accentVar,
      };
    }
  }
  return JELLY_PALETTES.sky;
}

const IDLE_MS = 14000;

function createStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.translate(64, 64);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 52 : 23;
      const angle = (i * Math.PI) / 5 - Math.PI / 2;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    const grad = ctx.createRadialGradient(0, -10, 4, 0, 0, 52);
    grad.addColorStop(0, "#fff5b8");
    grad.addColorStop(0.5, "#ffd447");
    grad.addColorStop(1, "#ff9f1c");
    ctx.fillStyle = grad;
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHeartTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.translate(64, 68);
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.bezierCurveTo(-54, -2, -52, -46, -24, -46);
    ctx.bezierCurveTo(-8, -46, 0, -32, 0, -24);
    ctx.bezierCurveTo(0, -32, 8, -46, 24, -46);
    ctx.bezierCurveTo(52, -46, 54, -2, 0, 34);
    ctx.closePath();
    const grad = ctx.createRadialGradient(-8, -18, 4, 0, 0, 52);
    grad.addColorStop(0, "#ffc2d9");
    grad.addColorStop(1, "#ff4785");
    ctx.fillStyle = grad;
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createZzzTexture(color = "#38bdf8"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.font = "800 78px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.fillText("Z", 64, 66);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    grad.addColorStop(0, "rgba(20, 14, 26, 0.34)");
    grad.addColorStop(0.55, "rgba(20, 14, 26, 0.14)");
    grad.addColorStop(1, "rgba(20, 14, 26, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

export function JellyPetMascot() {
  const { prefersReducedMotion: prefersReduced, isLowEnd } =
    useDevicePerformance();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitBtnRef = useRef<HTMLButtonElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  const [speech, setSpeech] = useState<string>("Poke me — I bounce!");
  const [speechVisible, setSpeechVisible] = useState(false);

  const hoveredRef = useRef(false);
  const pokeSeqRef = useRef(0);
  const clickTriggerRef = useRef<(() => void) | null>(null);
  const speechTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isLowEnd,
        powerPreference: isLowEnd ? "low-power" : "default",
      });
    } catch {
      return;
    }

    let stageRect = stage.getBoundingClientRect();
    let rectDirty = false;
    const readCachedRect = () => {
      if (rectDirty) {
        stageRect = stage.getBoundingClientRect();
        rectDirty = false;
      }
      return stageRect;
    };

    const targetDpr = isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const PX_PER_WORLD_UNIT = 72;
    const FOV_DEG = 34;
    const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(FOV_DEG / 2));

    let width = Math.max(220, stageRect.width || window.innerWidth);
    let height = Math.max(150, stageRect.height || 220);
    renderer.setPixelRatio(targetDpr);
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV_DEG, width / height, 0.1, 100);
    camera.position.set(0, 0, Math.max(4, height / (2 * TAN_HALF_FOV * PX_PER_WORLD_UNIT)));

    const initialPalette = readActivePalette();
    const targetColors = {
      body: new THREE.Color(initialPalette.body),
      core: new THREE.Color(initialPalette.core),
      emissive: new THREE.Color(initialPalette.emissive),
      coreEmissive: new THREE.Color(initialPalette.coreEmissive),
      rim: new THREE.Color(initialPalette.rim),
    };

    // Lean 3-light rig for glossy clearcoat gel look
    const hemiLight = new THREE.HemisphereLight(0xfff5fa, targetColors.emissive.clone(), 1.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(-4.5, 6.5, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(targetColors.rim.clone(), 1.45);
    rimLight.position.set(5, 3, -5);
    scene.add(rimLight);

    // Mascot Hierarchy
    const petRoot = new THREE.Group();
    scene.add(petRoot);

    const petDeform = new THREE.Group();
    petRoot.add(petDeform);

    // Glossy Translucent Rounded Cube Body synced to active site accent
    const bodyGeo = new RoundedBoxGeometry(1.42, 1.34, 1.42, 3, 0.34);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: targetColors.body.clone(),
      emissive: targetColors.emissive.clone(),
      emissiveIntensity: 0.22,
      roughness: 0.1,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.9,
      ior: 1.42,
      transparent: true,
      opacity: 0.92,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    petDeform.add(bodyMesh);

    const coreGeo = new RoundedBoxGeometry(0.92, 0.86, 0.92, 4, 0.25);
    const coreMat = new THREE.MeshStandardMaterial({
      color: targetColors.core.clone(),
      emissive: targetColors.coreEmissive.clone(),
      emissiveIntensity: 0.35,
      roughness: 0.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    petDeform.add(coreMesh);

    // Contact shadow
    const shadowTex = createShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(1.9, 1.9);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2.2;
    scene.add(shadowMesh);

    // Face Features
    const faceGroup = new THREE.Group();
    faceGroup.position.set(0, -0.02, 0.725);
    petDeform.add(faceGroup);

    const darkMat = new THREE.MeshBasicMaterial({ color: 0x17121b });
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const blushMat = new THREE.MeshBasicMaterial({
      color: 0xff9ec4,
      transparent: true,
      opacity: 0.85,
    });

    const cheekGeo = new THREE.CircleGeometry(0.11, 20);
    const leftCheek = new THREE.Mesh(cheekGeo, blushMat);
    leftCheek.scale.set(1.35, 0.78, 1);
    leftCheek.position.set(-0.34, -0.13, 0.01);
    const rightCheek = leftCheek.clone();
    rightCheek.position.set(0.34, -0.13, 0.01);
    faceGroup.add(leftCheek, rightCheek);

    const awakeEyes = new THREE.Group();
    const eyeBallGeo = new THREE.SphereGeometry(0.088, 20, 20);
    const catchBigGeo = new THREE.CircleGeometry(0.03, 14);
    const catchSmallGeo = new THREE.CircleGeometry(0.015, 12);

    [-0.25, 0.25].forEach((ex) => {
      const eyeHolder = new THREE.Group();
      eyeHolder.position.set(ex, 0.09, 0.01);
      const pupil = new THREE.Mesh(eyeBallGeo, darkMat);
      pupil.scale.set(0.95, 1.18, 0.65);

      const dot1 = new THREE.Mesh(catchBigGeo, whiteMat);
      dot1.position.set(-0.026, 0.036, 0.062);

      const dot2 = new THREE.Mesh(catchSmallGeo, whiteMat);
      dot2.position.set(0.026, -0.024, 0.062);

      eyeHolder.add(pupil, dot1, dot2);
      awakeEyes.add(eyeHolder);
    });
    faceGroup.add(awakeEyes);

    const happyEyes = new THREE.Group();
    const happyArcGeo = new THREE.TorusGeometry(0.075, 0.02, 10, 22, Math.PI);
    [-0.25, 0.25].forEach((ex) => {
      const arc = new THREE.Mesh(happyArcGeo, darkMat);
      arc.position.set(ex, 0.06, 0.03);
      happyEyes.add(arc);
    });
    happyEyes.visible = false;
    faceGroup.add(happyEyes);

    const sleepEyes = new THREE.Group();
    const sleepLineGeo = new THREE.CapsuleGeometry(0.018, 0.11, 6, 12);
    [-0.25, 0.25].forEach((ex) => {
      const slit = new THREE.Mesh(sleepLineGeo, darkMat);
      slit.rotation.z = Math.PI / 2;
      slit.position.set(ex, 0.07, 0.03);
      sleepEyes.add(slit);
    });
    sleepEyes.visible = false;
    faceGroup.add(sleepEyes);

    const mouthGeo = new THREE.TorusGeometry(0.072, 0.018, 10, 20, Math.PI);
    const mouthMesh = new THREE.Mesh(mouthGeo, darkMat);
    mouthMesh.rotation.z = Math.PI;
    mouthMesh.position.set(0, -0.05, 0.025);
    faceGroup.add(mouthMesh);

    // Particles
    const starTex = createStarTexture();
    const heartTex = createHeartTexture();
    let zzzTex = createZzzTexture(initialPalette.zzz);
    let currentZzzHex = initialPalette.zzz;
    const particles: ParticleItem[] = [];

    const syncAccentPalette = () => {
      const next = readActivePalette();
      targetColors.body.set(next.body);
      targetColors.core.set(next.core);
      targetColors.emissive.set(next.emissive);
      targetColors.coreEmissive.set(next.coreEmissive);
      targetColors.rim.set(next.rim);
      if (next.zzz !== currentZzzHex) {
        currentZzzHex = next.zzz;
        zzzTex.dispose();
        zzzTex = createZzzTexture(next.zzz);
      }
    };

    const spawnParticle = (kind: "star" | "heart" | "zzz") => {
      if (particles.length >= 24) {
        const oldest = particles.shift();
        if (oldest) {
          scene.remove(oldest.sprite);
          oldest.sprite.material.dispose();
        }
      }
      const map = kind === "star" ? starTex : kind === "heart" ? heartTex : zzzTex;
      const mat = new THREE.SpriteMaterial({
        map,
        transparent: true,
        opacity: 1,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const basePos = petRoot.position.clone();
      const angle = Math.random() * Math.PI * 2;
      const speed = kind === "star" ? 2.4 + Math.random() * 1.8 : 0.7 + Math.random() * 0.5;
      sprite.position.set(
        basePos.x + (Math.random() - 0.5) * 0.42,
        basePos.y + (kind === "zzz" ? 0.52 : 0.14),
        basePos.z + 0.4
      );
      const baseScale = kind === "zzz" ? 0.34 : 0.28 + Math.random() * 0.14;
      sprite.scale.set(baseScale, baseScale, 1);
      scene.add(sprite);
      particles.push({
        sprite,
        vx: kind === "zzz" ? 0.32 : Math.cos(angle) * speed,
        vy: kind === "zzz" ? 0.85 : kind === "heart" ? 1.55 : Math.sin(angle) * speed + 1.35,
        age: 0,
        life: kind === "zzz" ? 1.7 : 0.9,
        baseScale,
        spin: (Math.random() - 0.5) * 4,
      });
    };

    const showBubbleMessage = (text: string, durationMs = 2400) => {
      setSpeech(text);
      setSpeechVisible(true);
      if (speechTimeoutRef.current !== null) {
        window.clearTimeout(speechTimeoutRef.current);
      }
      speechTimeoutRef.current = window.setTimeout(() => {
        setSpeechVisible(false);
      }, durationMs);
    };

    // Anchored cleanly inside the Footer watermark stage
    const getAnchor = (w: number, h: number) => ({
      x: Math.max(66, w - (w < 420 ? 58 : w < 640 ? 84 : 118)),
      y: Math.max(54, Math.min(h - 46, h * 0.6)),
    });

    const pos = getAnchor(width, height);
    const target = { ...pos };
    const pointerLocal = { x: pos.x, y: pos.y, insideFooter: false };

    let lastActivity = performance.now();
    let sleeping = false;
    let hopOffsetPx = 0;
    let hopCycle = 0;
    let hopping = false;
    let scaleY = 1;
    let scaleYVel = 0;
    let jiggleAmp = 0;
    let jigglePhase = 0;
    let spinVel = 0;
    let spinRotY = 0;
    let pokeJumpVel = 0;
    let pokeJumpY = 0;
    let heartCooldown = 0;
    let zzzCooldown = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let isVisible = true;
    let rafId = 0;
    let tabHidden = document.hidden;

    const startLoop = () => {
      if (rafId || !isVisible || tabHidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const updateSize = () => {
      stageRect = stage.getBoundingClientRect();
      rectDirty = false;
      width = Math.max(220, stageRect.width || window.innerWidth);
      height = Math.max(150, stageRect.height || 220);
      camera.aspect = width / height;
      camera.position.z = Math.max(4, height / (2 * TAN_HALF_FOV * PX_PER_WORLD_UNIT));
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      const anchor = getAnchor(width, height);
      pos.x = THREE.MathUtils.clamp(pos.x, 56, width - 56);
      pos.y = THREE.MathUtils.clamp(pos.y, 48, height - 42);
      if (!pointerLocal.insideFooter) {
        target.x = anchor.x;
        target.y = anchor.y;
      }
    };

    const markRectDirty = () => {
      rectDirty = true;
    };

    const setExpression = (expr: ExpressionMode) => {
      awakeEyes.visible = expr === "awake";
      happyEyes.visible = expr === "happy";
      sleepEyes.visible = expr === "sleep";
      mouthMesh.visible = expr !== "sleep";
    };

    const wakeUp = () => {
      lastActivity = performance.now();
      if (sleeping) {
        sleeping = false;
        setExpression("awake");
        scaleYVel += 7.5;
        jiggleAmp = 0.14;
        jigglePhase = 0;
        showBubbleMessage("Ooh, you visited the footer!", 2100);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!isVisible || tabHidden) return;
      const rect = readCachedRect();
      const lx = event.clientX - rect.left;
      const ly = event.clientY - rect.top;
      pointerLocal.x = lx;
      pointerLocal.y = ly;

      const inFooter = lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;
      pointerLocal.insideFooter = inFooter;

      if (!inFooter || prefersReduced) {
        const anchor = getAnchor(width, height);
        target.x = anchor.x;
        target.y = anchor.y;
        return;
      }

      wakeUp();

      // Gentle bounded roaming strictly inside the watermark stage
      const minX = width < 420 ? 54 : width < 640 ? 72 : 102;
      const maxX = width - minX;
      const minY = Math.min(height * 0.45, 58);
      const maxY = Math.max(minY + 12, height - 42);

      const dx = pos.x - lx;
      const dy = pos.y - ly;
      const dist = Math.hypot(dx, dy) || 1;
      const politeDist = width < 640 ? 112 : 148;

      if (dist < politeDist - 12) {
        const push = politeDist + 22;
        target.x = THREE.MathUtils.clamp(lx + (dx / dist) * push, minX, maxX);
        target.y = THREE.MathUtils.clamp(ly + (dy / dist) * push, minY, maxY);
      } else if (dist > politeDist + 130) {
        target.x = THREE.MathUtils.clamp(lx + (dx / dist) * politeDist, minX, maxX);
        target.y = THREE.MathUtils.clamp(ly + (dy / dist) * politeDist, minY, maxY);
      }
    };

    clickTriggerRef.current = () => {
      wakeUp();
      pokeJumpVel = 285;
      spinVel = Math.PI * 3.8;
      scaleYVel = -9.5;
      jiggleAmp = 0.24;
      jigglePhase = 0;

      for (let i = 0; i < 8; i++) {
        spawnParticle("star");
      }

      const line = POKE_LINES[pokeSeqRef.current % POKE_LINES.length];
      pokeSeqRef.current += 1;
      showBubbleMessage(line, 2400);
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(stage);

    const visibilityObserver = new IntersectionObserver((entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      rectDirty = true;
      if (isVisible && !tabHidden) {
        startLoop();
      } else {
        stopLoop();
      }
    });
    visibilityObserver.observe(stage);

    const onVisibilityChange = () => {
      tabHidden = document.hidden;
      if (tabHidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };

    const accentObserver = new MutationObserver(syncAccentPalette);
    accentObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-accent"],
    });

    window.addEventListener("netguru:theme-changed", syncAccentPalette);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", markRectDirty, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    let lastRenderAt = 0;

    function tick(now: number) {
      rafId = 0;
      if (!isVisible || tabHidden) return;
      rafId = requestAnimationFrame(tick);

      // Pace WebGL redraws to ~30fps on low-end GPUs while advancing physics smoothly
      if (isLowEnd && now - lastRenderAt < 30) {
        return;
      }
      lastRenderAt = now;

      const dt = Math.min(0.045, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Smoothly blend material & lighting colors toward active site accent
      const colorMix = 1 - Math.exp(-8 * dt);
      bodyMat.color.lerp(targetColors.body, colorMix);
      bodyMat.emissive.lerp(targetColors.emissive, colorMix);
      coreMat.color.lerp(targetColors.core, colorMix);
      coreMat.emissive.lerp(targetColors.coreEmissive, colorMix);
      rimLight.color.lerp(targetColors.rim, colorMix);
      hemiLight.groundColor.lerp(targetColors.emissive, colorMix);

      if (!sleeping && !hoveredRef.current && now - lastActivity > IDLE_MS) {
        sleeping = true;
        setExpression("sleep");
        showBubbleMessage("zzz… wiggle near me to wake", 4000);
      }

      if (sleeping) {
        zzzCooldown -= dt;
        if (zzzCooldown <= 0) {
          spawnParticle("zzz");
          zzzCooldown = 1.2;
        }
      }

      if (hoveredRef.current && !sleeping) {
        setExpression("happy");
        heartCooldown -= dt;
        if (heartCooldown <= 0) {
          spawnParticle("heart");
          heartCooldown = 0.42;
        }
      } else if (!sleeping && pokeJumpY <= 2) {
        setExpression("awake");
      } else if (pokeJumpY > 2) {
        setExpression("happy");
      }

      // Bounded bouncy hop inside footer
      const dxTarget = target.x - pos.x;
      const dyTarget = target.y - pos.y;
      const distTarget = Math.hypot(dxTarget, dyTarget);

      if (!prefersReduced && !sleeping) {
        if (distTarget > 8 || hopping) {
          hopping = true;
          hopCycle += dt * 4.4;
          const moveMix = 1 - Math.exp(-5.4 * dt);
          pos.x += dxTarget * moveMix;
          pos.y += dyTarget * moveMix;

          if (hopCycle >= Math.PI) {
            hopCycle = 0;
            hopping = distTarget > 18;
            hopOffsetPx = 0;
            scaleYVel -= 10.5;
            jiggleAmp = Math.max(jiggleAmp, 0.14);
            jigglePhase = 0;
          } else {
            hopOffsetPx = Math.sin(hopCycle) * 36;
          }
        } else {
          hopOffsetPx = Math.sin(elapsed * 2.6) * 4;
        }
      } else {
        hopOffsetPx = 0;
      }

      if (pokeJumpY > 0 || pokeJumpVel !== 0) {
        pokeJumpY += pokeJumpVel * dt;
        pokeJumpVel -= 820 * dt;
        if (pokeJumpY <= 0) {
          pokeJumpY = 0;
          pokeJumpVel = 0;
          scaleYVel -= 13;
          jiggleAmp = 0.22;
          jigglePhase = 0;
        }
      }

      if (Math.abs(spinVel) > 0.02) {
        spinRotY += spinVel * dt;
        spinVel *= Math.exp(-5.2 * dt);
      } else {
        spinRotY = THREE.MathUtils.lerp(spinRotY, 0, 1 - Math.exp(-7 * dt));
      }

      const targetScaleY = sleeping ? 0.84 : hoveredRef.current ? 0.94 : 1.0;
      scaleYVel += (175 * (targetScaleY - scaleY) - 9.5 * scaleYVel) * dt;
      scaleY += scaleYVel * dt;

      let wobbleOffset = 0;
      if (jiggleAmp > 0.002) {
        jigglePhase += dt * 22;
        jiggleAmp *= Math.exp(-3.6 * dt);
        wobbleOffset = Math.sin(jigglePhase) * jiggleAmp;
      }

      const finalScaleY = THREE.MathUtils.clamp(scaleY + wobbleOffset, 0.65, 1.38);
      const volumeFactor = 1 / Math.sqrt(finalScaleY);
      const responsiveSize = width < 420 ? 0.66 : width < 640 ? 0.78 : 0.96;

      petDeform.scale.set(
        volumeFactor * responsiveSize,
        finalScaleY * responsiveSize,
        volumeFactor * responsiveSize
      );

      const tiltTargetY = pointerLocal.insideFooter
        ? THREE.MathUtils.clamp((pointerLocal.x - pos.x) * 0.0014, -0.32, 0.32)
        : 0;
      const tiltTargetX = pointerLocal.insideFooter
        ? THREE.MathUtils.clamp((pointerLocal.y - pos.y) * 0.001, -0.22, 0.22)
        : 0;

      petDeform.rotation.y =
        THREE.MathUtils.lerp(petDeform.rotation.y, tiltTargetY, 1 - Math.exp(-7 * dt)) +
        spinRotY;
      petDeform.rotation.x = THREE.MathUtils.lerp(
        petDeform.rotation.x,
        tiltTargetX,
        1 - Math.exp(-7 * dt)
      );
      petDeform.rotation.z = THREE.MathUtils.clamp(-dxTarget * 0.0018, -0.2, 0.2);

      const dist = camera.position.z;
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist;
      const halfW = halfH * (width / Math.max(1, height));

      const visualY = pos.y - hopOffsetPx - pokeJumpY;
      const worldX = ((pos.x / Math.max(1, width)) * 2 - 1) * halfW;
      const worldY = (1 - (visualY / Math.max(1, height)) * 2) * halfH;
      const groundWorldY = (1 - (pos.y / Math.max(1, height)) * 2) * halfH;

      petRoot.position.set(worldX, worldY, 0);

      const heightRatio = THREE.MathUtils.clamp((hopOffsetPx + pokeJumpY) / 140, 0, 1);
      const shadowScale = (1 - heightRatio * 0.35) * responsiveSize;
      shadowMesh.position.set(worldX, groundWorldY - 0.72 * responsiveSize, -0.15);
      shadowMesh.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = 0.85 * (1 - heightRatio * 0.55);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) {
          scene.remove(p.sprite);
          p.sprite.material.dispose();
          particles.splice(i, 1);
          continue;
        }
        p.sprite.position.x += p.vx * dt;
        p.sprite.position.y += p.vy * dt;
        p.vy -= 1.8 * dt;
        const t = p.age / p.life;
        p.sprite.material.opacity = 1 - t * t;
        p.sprite.material.rotation += p.spin * dt;
        const s = p.baseScale * (1 - 0.3 * t);
        p.sprite.scale.set(s, s, 1);
      }

      if (hitBtnRef.current) {
        hitBtnRef.current.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${visualY.toFixed(1)}px, 0)`;
      }
      if (bubbleRef.current) {
        const bubbleW = width < 640 ? 186 : 220;
        const bx = THREE.MathUtils.clamp(
          pos.x - bubbleW + 18,
          10,
          Math.max(10, width - bubbleW - 10)
        );
        const by = THREE.MathUtils.clamp(
          visualY - (width < 640 ? 94 : 116),
          8,
          Math.max(8, height - 56)
        );
        bubbleRef.current.style.setProperty("--jb-x", `${bx.toFixed(1)}px`);
        bubbleRef.current.style.setProperty("--jb-y", `${by.toFixed(1)}px`);
      }

      renderer.render(scene, camera);
    };

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      accentObserver.disconnect();
      window.removeEventListener("netguru:theme-changed", syncAccentPalette);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", markRectDirty);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      particles.forEach((p) => {
        scene.remove(p.sprite);
        p.sprite.material.dispose();
      });

      bodyGeo.dispose();
      bodyMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      cheekGeo.dispose();
      eyeBallGeo.dispose();
      catchBigGeo.dispose();
      catchSmallGeo.dispose();
      happyArcGeo.dispose();
      sleepLineGeo.dispose();
      mouthGeo.dispose();
      darkMat.dispose();
      whiteMat.dispose();
      blushMat.dispose();
      starTex.dispose();
      heartTex.dispose();
      zzzTex.dispose();
      renderer.dispose();
    };
  }, [prefersReduced, isLowEnd]);

  return (
    <div ref={stageRef} className="jelly-stage" aria-hidden="false">
      <canvas ref={canvasRef} className="jelly-canvas" aria-hidden="true" />
      <button
        ref={hitBtnRef}
        type="button"
        aria-label="Interact with Jelly mascot"
        className="jelly-hit-btn"
        onPointerEnter={() => {
          hoveredRef.current = true;
          setSpeech("Hehe, that tickles!");
          setSpeechVisible(true);
        }}
        onPointerLeave={() => {
          hoveredRef.current = false;
          if (speechTimeoutRef.current !== null) {
            window.clearTimeout(speechTimeoutRef.current);
          }
          speechTimeoutRef.current = window.setTimeout(() => {
            setSpeechVisible(false);
          }, 1200);
        }}
        onClick={() => clickTriggerRef.current?.()}
      />
      <div
        ref={bubbleRef}
        role="status"
        aria-live="polite"
        data-visible={speechVisible}
        className="jelly-bubble"
      >
        {speech}
        <span className="jelly-bubble-tail" aria-hidden="true" />
      </div>
    </div>
  );
}
