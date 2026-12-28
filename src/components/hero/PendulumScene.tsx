import type { HeroFeature } from '@/config/heroFeatures';
import { pendulumFontOptions } from '@/config/theme';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { shiftLightness } from '@/lib/color';

export type PendulumSceneProps = {
  feature: HeroFeature;
  bg: string;
  bg2: string;
  tileColor: string;
  paperColor: string;
  code: string;
  wipe: boolean;
  speed: number;
  tileScale: number;
  paused: boolean;
  questionLayerRef: React.RefObject<HTMLDivElement | null>;
  answerLayerRef: React.RefObject<HTMLDivElement | null>;
  questionTextRef: React.RefObject<HTMLSpanElement | null>;
  answerTextRef: React.RefObject<HTMLSpanElement | null>;
  wipeLayerRef: React.RefObject<HTMLDivElement | null>;
  shadowRef: React.RefObject<HTMLDivElement | null>;
  grabRef: React.RefObject<HTMLButtonElement | null>;
  cordLineRef: React.RefObject<SVGLineElement | null>;
  cordKnotRef: React.RefObject<SVGCircleElement | null>;
  svgRef: React.RefObject<SVGSVGElement | null>;
  onQuestionAdvance: () => void;
  onSideChange: (isAnswerSide: boolean) => void;
  onWebGLFail: () => void;
};

function createRoundedSquareShape(): THREE.Shape {
  const s = 0.5;
  const r = 0.24;
  const shape = new THREE.Shape();
  shape.moveTo(-s + r, -s);
  shape.lineTo(s - r, -s);
  shape.quadraticCurveTo(s, -s, s, -s + r);
  shape.lineTo(s, s - r);
  shape.quadraticCurveTo(s, s, s - r, s);
  shape.lineTo(-s + r, s);
  shape.quadraticCurveTo(-s, s, -s, s - r);
  shape.lineTo(-s, -s + r);
  shape.quadraticCurveTo(-s, -s, -s + r, -s);
  return shape;
}

function drawTileCanvas(
  canvas: HTMLCanvasElement,
  opts: {
    code: string;
    bg: string;
    paper: string;
    fontFamily: string;
  }
): void {
  const size = 512;
  if (canvas.width !== size) canvas.width = size;
  if (canvas.height !== size) canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, size, size);

  ctx.save();
  ctx.strokeStyle = opts.paper;
  ctx.globalAlpha = 0.18;
  ctx.lineWidth = 8;
  const pad = 42;
  const rad = 74;
  ctx.beginPath();
  ctx.moveTo(pad + rad, pad);
  ctx.lineTo(size - pad - rad, pad);
  ctx.quadraticCurveTo(size - pad, pad, size - pad, pad + rad);
  ctx.lineTo(size - pad, size - pad - rad);
  ctx.quadraticCurveTo(size - pad, size - pad, size - pad - rad, size - pad);
  ctx.lineTo(pad + rad, size - pad);
  ctx.quadraticCurveTo(pad, size - pad, pad, size - pad - rad);
  ctx.lineTo(pad, pad + rad);
  ctx.quadraticCurveTo(pad, pad, pad + rad, pad);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = opts.bg;
  ctx.beginPath();
  ctx.arc(size - 92, 92, 18, 0, Math.PI * 2);
  ctx.fill();

  const text = (opts.code || 'DM').toUpperCase().slice(0, 2);
  const fontSize = text.length === 1 ? 280 : 214;
  ctx.fillStyle = opts.paper;
  ctx.font = `900 ${fontSize}px "${opts.fontFamily}", "Archivo", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, size / 2, size / 2 + 12);
}

/**
 * Exact half-plane polygon in full-hero pixel coordinates `(0..W, 0..H)`.
 * Because `.pd-clip-layer` and `.pd-wipe` both have `position: absolute; inset: 0`,
 * their CSS reference box matches `(0..W, 0..H)` 1:1 with the SVG cord!
 */
function buildHalfPlanePolygon(
  W: number,
  H: number,
  px: number,
  py: number,
  dx: number,
  dy: number,
  side: 'left' | 'right'
): string {
  // dx = sin(angle), dy = cos(angle) pointing down from pivot to bob.
  // At angle = 0: dx = 0, dy = 1 -> nx = -1, ny = 0 (points LEFT).
  const nx = -dy;
  const ny = dx;
  const dist = Math.max(W, H) * 5;
  const ax = px - dx * dist;
  const ay = py - dy * dist;
  const bx = px + dx * dist;
  const by = py + dy * dist;
  const sign = side === 'left' ? 1 : -1;
  const cx = bx + nx * sign * dist;
  const cy = by + ny * sign * dist;
  const ex = ax + nx * sign * dist;
  const ey = ay + ny * sign * dist;

  return `polygon(${ax.toFixed(1)}px ${ay.toFixed(1)}px, ${bx.toFixed(1)}px ${by.toFixed(1)}px, ${cx.toFixed(1)}px ${cy.toFixed(1)}px, ${ex.toFixed(1)}px ${ey.toFixed(1)}px)`;
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer, bgHex: string): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  const baseColor = new THREE.Color(bgHex);

  const roomMat = new THREE.MeshBasicMaterial({
    color: baseColor.clone().multiplyScalar(0.38),
    side: THREE.BackSide,
  });
  const room = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), roomMat);
  envScene.add(room);

  const addSoftbox = (
    w: number,
    h: number,
    pos: [number, number, number],
    color: THREE.Color,
    intensity: number
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: color.clone().multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    plane.position.set(pos[0], pos[1], pos[2]);
    plane.lookAt(0, 0, 0);
    envScene.add(plane);
  };

  addSoftbox(32, 10, [-10, 22, 16], new THREE.Color(0xffffff), 4.8);
  addSoftbox(6, 30, [24, 0, 10], new THREE.Color(0xffffff), 2.1);
  addSoftbox(42, 14, [0, -20, 10], baseColor.clone().multiplyScalar(1.15), 1.1);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  room.geometry.dispose();
  roomMat.dispose();
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh && obj !== room) {
      obj.geometry.dispose();
      if (obj.material instanceof THREE.Material) obj.material.dispose();
    }
  });
  return envRT.texture;
}

export default function PendulumScene(props: PendulumSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;

  const sceneHandlesRef = useRef<{
    tileMat: THREE.MeshPhysicalMaterial;
    eyeletMat: THREE.MeshPhysicalMaterial;
    recomputeSweep: () => void;
    setEnvBg: (bg: string) => void;
    redrawFace: () => void;
  } | null>(null);

  useEffect(() => {
    const handles = sceneHandlesRef.current;
    if (!handles) return;
    const cordColor = shiftLightness(props.tileColor, -0.2);
    handles.tileMat.color.set(props.tileColor);
    handles.eyeletMat.color.set(cordColor);
    handles.setEnvBg(props.bg);
    handles.redrawFace();
    handles.recomputeSweep();
  }, [props.bg, props.tileColor, props.paperColor, props.code, props.feature.fontId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      propsRef.current.onWebGLFail();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, window.innerWidth, 0, -window.innerHeight, -2000, 2000);
    camera.position.z = 500;

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.25);
    dirLight.position.set(-1, 2, 3);
    scene.add(dirLight);

    const tileGroup = new THREE.Group();
    scene.add(tileGroup);

    const tileGeo = new THREE.ExtrudeGeometry(createRoundedSquareShape(), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.07,
      bevelSegments: 8,
      curveSegments: 24,
    });
    tileGeo.translate(0, 0, -0.08);

    const initialCordColor = shiftLightness(propsRef.current.tileColor, -0.2);
    const tileMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(propsRef.current.tileColor),
      roughness: 0.24,
      clearcoat: 1,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.35,
    });
    const tileMesh = new THREE.Mesh(tileGeo, tileMat);
    tileGroup.add(tileMesh);

    const faceCanvas = document.createElement('canvas');
    const faceTex = new THREE.CanvasTexture(faceCanvas);
    faceTex.colorSpace = THREE.SRGBColorSpace;
    faceTex.anisotropy = 8;

    const faceGeo = new THREE.PlaneGeometry(0.88, 0.88);
    const faceMat = new THREE.MeshPhysicalMaterial({
      map: faceTex,
      transparent: true,
      roughness: 0.34,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: faceTex,
      emissiveIntensity: 0.22,
    });
    const faceMesh = new THREE.Mesh(faceGeo, faceMat);
    faceMesh.position.z = 0.155;
    tileGroup.add(faceMesh);

    const eyeletGeo = new THREE.TorusGeometry(0.07, 0.022, 12, 32);
    const eyeletMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initialCordColor),
      roughness: 0.28,
      metalness: 0.65,
    });
    const eyeletMesh = new THREE.Mesh(eyeletGeo, eyeletMat);
    eyeletMesh.position.set(0, 0.59, 0);
    tileGroup.add(eyeletMesh);

    const localAnchor = new THREE.Vector3(0, 0.66, 0);
    const worldAnchor = new THREE.Vector3();

    let currentEnvBg = propsRef.current.bg;
    let envTex: THREE.Texture | null = buildStudioEnvironment(renderer, currentEnvBg);
    scene.environment = envTex;

    const redrawFace = () => {
      const p = propsRef.current;
      const fontMeta =
        pendulumFontOptions.find((f) => f.id === p.feature.fontId) ?? pendulumFontOptions[0];
      drawTileCanvas(faceCanvas, {
        code: p.code,
        bg: p.bg,
        paper: p.paperColor,
        fontFamily: fontMeta.family,
      });
      faceTex.needsUpdate = true;
    };
    redrawFace();

    const setEnvBg = (bg: string) => {
      if (bg === currentEnvBg) return;
      currentEnvBg = bg;
      const nextEnv = buildStudioEnvironment(renderer, bg);
      scene.environment = nextEnv;
      if (envTex) envTex.dispose();
      envTex = nextEnv;
    };

    const hostEl = canvas.parentElement;
    let W = hostEl?.clientWidth || window.innerWidth;
    let H = hostEl?.clientHeight || window.innerHeight;
    let Kx = W / 2;
    let Ky = -H * 0.78;
    let L = 0;
    let tileSize = 96;
    let maxSwing = 0.36;

    const recomputeSweep = () => {
      if (!hostEl) return;
      const isMobile = W < 700;
      const baseTile = isMobile
        ? Math.min(0.16 * W, 68)
        : Math.min(Math.max(0.072 * W, 84), 124);
      tileSize = Math.min(baseTile, 0.145 * H) * propsRef.current.tileScale;

      // Measure actual shrink-wrapped text spans inside the full-viewport clip layers
      const hostRect = hostEl.getBoundingClientRect();
      const qSpan = propsRef.current.questionTextRef.current;
      const aSpan = propsRef.current.answerTextRef.current;
      const qRect = qSpan?.getBoundingClientRect();
      const aRect = aSpan?.getBoundingClientRect();

      let halfTextWidth = W * 0.32;
      let textBottomY = H * 0.56;
      if (qRect && aRect && (qRect.width > 0 || aRect.width > 0)) {
        const leftEdge = Math.min(qRect.left, aRect.left) - hostRect.left;
        const rightEdge = Math.max(qRect.right, aRect.right) - hostRect.left;
        halfTextWidth = Math.max(Math.abs(leftEdge - Kx), Math.abs(rightEdge - Kx));
        // Use the TOP edge of the text (closest to pivot Ky!) because the cord has its SMALLEST
        // horizontal X displacement at the top of the letters — clearing the top edge guarantees
        // 100% of every character from top to bottom is completely uncovered at each peak!
        const topEdge = Math.min(qRect.top, aRect.top) - hostRect.top;
        textBottomY = Math.max(80, topEdge);
      }

      Ky = -(isMobile ? H * 1.1 : H * 0.82);
      const bobRestY = isMobile ? H * 0.69 : H * 0.72;
      L = bobRestY - Ky;

      const distPivotToTextTop = Math.max(140, textBottomY - Ky);
      const clearMargin = isMobile ? 32 : 54;
      const angleToClearAllLetters = Math.atan((halfTextWidth + clearMargin) / distPivotToTextTop);

      const maxBobX = Math.max(100, W * 0.5 - tileSize * 0.72);
      const maxBobAngle = Math.asin(Math.min(0.94, maxBobX / Math.max(L, 1)));

      maxSwing = Math.min(Math.max(angleToClearAllLetters, 0.26), maxBobAngle);
    };

    const computeLayout = () => {
      W = hostEl?.clientWidth || window.innerWidth;
      H = hostEl?.clientHeight || window.innerHeight;
      Kx = W / 2;
      renderer.setSize(W, H, false);
      camera.left = 0;
      camera.right = W;
      camera.top = 0;
      camera.bottom = -H;
      camera.updateProjectionMatrix();

      if (propsRef.current.svgRef.current) {
        propsRef.current.svgRef.current.setAttribute('viewBox', `0 0 ${W} ${H}`);
      }
      recomputeSweep();
    };
    computeLayout();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (sceneHandlesRef.current) {
          redrawFace();
          recomputeSweep();
        }
      });
    }

    const ro = new ResizeObserver(() => computeLayout());
    if (hostEl) ro.observe(hostEl);

    sceneHandlesRef.current = {
      tileMat,
      eyeletMat,
      recomputeSweep,
      setEnvBg,
      redrawFace,
    };

    // Start swinging smoothly from right peak toward left so visitor immediately sees the wipe in action!
    let phase = Math.PI / 2;
    let offset = 0;
    let vel = 0;
    let angle = maxSwing;
    let prevAngle = angle;
    let armedForNextQuestion = false;
    let lastSideIsAnswer = true;
    let metricTick = 0;

    let dragging = false;
    let dragAngle = 0;
    let samples: { t: number; a: number }[] = [];

    const onPointerDown = (e: PointerEvent) => {
      const grabEl = propsRef.current.grabRef.current;
      if (!grabEl) return;
      dragging = true;
      grabEl.setPointerCapture(e.pointerId);
      const rect = hostEl?.getBoundingClientRect();
      const px = e.clientX - (rect?.left ?? 0);
      const py = e.clientY - (rect?.top ?? 0);
      dragAngle = Math.max(-1.05, Math.min(1.05, Math.atan2(px - Kx, py - Ky)));
      samples = [{ t: performance.now(), a: dragAngle }];
      vel = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const rect = hostEl?.getBoundingClientRect();
      const px = e.clientX - (rect?.left ?? 0);
      const py = e.clientY - (rect?.top ?? 0);
      dragAngle = Math.max(-1.05, Math.min(1.05, Math.atan2(px - Kx, py - Ky)));
      const now = performance.now();
      samples.push({ t: now, a: dragAngle });
      if (samples.length > 6) samples.shift();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      try {
        propsRef.current.grabRef.current?.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture already released
      }
      const baseAngle = maxSwing * Math.sin(phase);
      offset = dragAngle - baseAngle;
      if (samples.length >= 2) {
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dtSec = Math.max(0.016, (last.t - first.t) / 1000);
        const throwVel = (last.a - first.a) / dtSec;
        vel = Math.max(-5.5, Math.min(5.5, throwVel));
      }
      samples = [];
    };

    const grabElInit = propsRef.current.grabRef.current;
    grabElInit?.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    let lastTime = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      const p = propsRef.current;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      metricTick++;
      if (metricTick % 25 === 0) {
        recomputeSweep();
      }

      if (p.paused && !dragging) {
        angle = maxSwing;
      } else if (dragging) {
        angle = dragAngle;
      } else {
        // Pure, silky harmonic swing (3.6s period) matching smartduke.studio/demo/pendulum
        phase += (2 * Math.PI * dt) / (3.6 / Math.max(0.4, p.speed));
        const baseAngle = maxSwing * Math.sin(phase);
        vel += (-7.5 * offset - 1.25 * vel) * dt;
        offset += vel * dt;
        angle = Math.max(-1.12, Math.min(1.12, baseAngle + offset));
      }

      const angVel = (angle - prevAngle) / dt;
      prevAngle = angle;

      // Advance to next question ONLY while the pendulum is at the far RIGHT peak
      // (where Question text is 100% hidden off-right, so swapping Question text is completely invisible!)
      if (!dragging && !p.paused) {
        if (angle < -0.55 * maxSwing) {
          // Visitor just saw the current Question completely revealed on the left swing
          armedForNextQuestion = true;
        }
        if (armedForNextQuestion && angle > 0.9 * maxSwing) {
          // Now 100% of Answer ("WE GOT YOU.") is revealed on the right peak -> swap next Question cleanly!
          armedForNextQuestion = false;
          p.onQuestionAdvance();
        }
      }

      const isAnswerSide = angle >= 0;
      if (isAnswerSide !== lastSideIsAnswer) {
        lastSideIsAnswer = isAnswerSide;
        p.onSideChange(isAnswerSide);
      }

      const dx = Math.sin(angle);
      const dy = Math.cos(angle);
      const bobX = Kx + L * dx;
      const bobY = Ky + L * dy;

      tileGroup.position.set(bobX, -bobY, 0);
      tileGroup.scale.set(tileSize, tileSize, tileSize);
      const clampedVel = Math.max(-2.5, Math.min(2.5, angVel));
      tileGroup.rotation.set(0.09 + 0.025 * clampedVel, -0.4 * angle + 0.06 * clampedVel, angle);
      tileGroup.updateMatrixWorld(true);

      worldAnchor.copy(localAnchor).applyMatrix4(tileGroup.matrixWorld);
      const ax = worldAnchor.x;
      const ay = -worldAnchor.y;

      if (p.cordLineRef.current) {
        p.cordLineRef.current.setAttribute('x1', Kx.toFixed(1));
        p.cordLineRef.current.setAttribute('y1', Ky.toFixed(1));
        p.cordLineRef.current.setAttribute('x2', ax.toFixed(1));
        p.cordLineRef.current.setAttribute('y2', ay.toFixed(1));
      }
      if (p.cordKnotRef.current) {
        p.cordKnotRef.current.setAttribute('cx', ax.toFixed(1));
        p.cordKnotRef.current.setAttribute('cy', ay.toFixed(1));
      }

      if (p.shadowRef.current) {
        const sh = p.shadowRef.current;
        const shSize = tileSize * 1.08;
        sh.style.width = `${shSize.toFixed(1)}px`;
        sh.style.height = `${shSize.toFixed(1)}px`;
        sh.style.transform = `translate(${(bobX - shSize / 2 + tileSize * 0.24).toFixed(1)}px, ${(bobY - shSize / 2 + tileSize * 0.26).toFixed(1)}px) rotate(${(-angle).toFixed(4)}rad)`;
      }

      if (p.grabRef.current) {
        const gSize = tileSize * 1.32;
        p.grabRef.current.style.width = `${gSize.toFixed(1)}px`;
        p.grabRef.current.style.height = `${gSize.toFixed(1)}px`;
        p.grabRef.current.style.transform = `translate(${(bobX - gSize / 2).toFixed(1)}px, ${(bobY - gSize / 2).toFixed(1)}px)`;
      }

      // Full-hero coordinate clip-path applied to inset-0 layers:
      // - Swinging RIGHT -> leftPoly expands left-to-right until 100% of Answer ("WE GOT YOU.") is revealed!
      // - Swinging LEFT  -> rightPoly expands right-to-left until 100% of Question ("NEED GMAIL?", etc.) is revealed!
      const leftPoly = buildHalfPlanePolygon(W, H, Kx, Ky, dx, dy, 'left');
      const rightPoly = buildHalfPlanePolygon(W, H, Kx, Ky, dx, dy, 'right');

      if (p.answerLayerRef.current) {
        p.answerLayerRef.current.style.clipPath = leftPoly;
      }
      if (p.questionLayerRef.current) {
        p.questionLayerRef.current.style.clipPath = rightPoly;
      }
      if (p.wipeLayerRef.current) {
        p.wipeLayerRef.current.style.clipPath = p.wipe ? rightPoly : 'none';
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      grabElInit?.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      sceneHandlesRef.current = null;
      tileGeo.dispose();
      tileMat.dispose();
      faceGeo.dispose();
      faceMat.dispose();
      faceTex.dispose();
      eyeletGeo.dispose();
      eyeletMat.dispose();
      if (envTex) envTex.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="pd-gl" aria-hidden="true" />;
}
