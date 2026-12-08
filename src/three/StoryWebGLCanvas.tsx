import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { ShaderGrade } from '../i18n/types';

interface StoryWebGLCanvasProps {
  image: string;
  previewImage?: string;
  grade: ShaderGrade;
  previewGrade?: ShaderGrade;
  /** Signed scrub ratio in [-1, 1]; positive = pulling toward next beat, negative = previous */
  scrub: number;
  /** Normalized pointer offset [-1, 1] */
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  /** Subtle extra red atmospheric reveal for opening scene [0..1] */
  reveal?: number;
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform vec2 uResA;
  uniform vec2 uResB;
  uniform vec2 uViewport;
  uniform float uHasA;
  uniform float uHasB;
  uniform float uMix;
  uniform float uTime;
  uniform float uDrag;
  uniform vec2 uPointer;
  uniform float uReveal;
  uniform float uReduced;

  uniform vec3 uTint;
  uniform float uBrightness;
  uniform float uContrast;
  uniform float uSepia;
  uniform float uVignette;
  uniform float uWaterRipple;
  uniform float uRedGlow;
  uniform float uZoom;
  uniform vec2 uPan;

  // Compact value noise for painterly ink-wash transition & analog grain
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  vec2 coverUv(vec2 uv, vec2 imgRes, vec2 vpRes, float zoom, vec2 offset) {
    float vpAspect = vpRes.x / max(1.0, vpRes.y);
    float imgAspect = imgRes.x / max(1.0, imgRes.y);
    vec2 scale = vec2(1.0);
    if (vpAspect > imgAspect) {
      scale.y = imgAspect / vpAspect;
    } else {
      scale.x = vpAspect / imgAspect;
    }
    vec2 centered = (uv - 0.5) * scale / max(0.5, zoom) + 0.5 + offset;
    return clamp(centered, vec2(0.002), vec2(0.998));
  }

  vec3 applySepia(vec3 c, float amount) {
    vec3 s = vec3(
      dot(c, vec3(0.393, 0.769, 0.189)),
      dot(c, vec3(0.349, 0.686, 0.168)),
      dot(c, vec3(0.272, 0.534, 0.131))
    );
    return mix(c, s, amount);
  }

  void main() {
    float motion = 1.0 - uReduced;
    float t = uTime * motion;

    // Gentle living water shimmer in the lower half of river scenes
    vec2 uvBase = vUv;
    if (uWaterRipple > 0.01 && motion > 0.5) {
      float waterMask = smoothstep(0.47, 0.16, uvBase.y);
      float w1 = sin(uvBase.y * 58.0 - t * 1.45 + uvBase.x * 7.0);
      float w2 = cos(uvBase.y * 34.0 + t * 0.95 - uvBase.x * 11.0);
      uvBase.x += (w1 * 0.0014 + w2 * 0.0009) * waterMask * uWaterRipple;
      uvBase.y += (w2 * 0.0006) * waterMask * uWaterRipple;
    }

    // Slow Ken Burns drift + smooth parallax + drag camera push
    float absDrag = abs(uDrag);
    float driftZoom = 1.0 + sin(t * 0.11) * 0.014 * motion;
    float zoomA = uZoom * driftZoom + absDrag * 0.11 + uMix * 0.07;
    float zoomB = (uZoom + 0.05) - uMix * 0.05 - absDrag * 0.04;

    vec2 parallax = uPointer * vec2(0.022, 0.014) * motion;
    vec2 dragShift = vec2(0.0, uDrag * 0.028);

    // Organic painterly ink-wash warp during transition / scrub
    float warpStrength = (sin(uMix * 3.14159265) * 0.032 + absDrag * 0.018) * motion;
    float n = fbm(vUv * 4.2 + vec2(t * 0.08, uMix * 1.4));
    vec2 inkOffset = vec2(n - 0.5, fbm(vUv * 4.2 + 5.1) - 0.5) * warpStrength;

    vec2 uvA = coverUv(uvBase + inkOffset, uResA, uViewport, zoomA, uPan + parallax + dragShift);
    vec2 uvB = coverUv(uvBase - inkOffset * 0.7, uResB, uViewport, zoomB, uPan * 0.6 + parallax * 0.85);

    vec3 colA = uHasA > 0.5 ? texture2D(uTexA, uvA).rgb : vec3(0.05, 0.055, 0.05);
    vec3 colB = uHasB > 0.5 ? texture2D(uTexB, uvB).rgb : colA;

    // Soft organic ink-dissolve mask
    float softEdge = 0.34;
    float maskVal = smoothstep(
      clamp(uMix * (1.0 + softEdge) - softEdge, 0.0, 1.0),
      clamp(uMix * (1.0 + softEdge), 0.0001, 1.0),
      1.0 - (n * 0.55 + (1.0 - vUv.y) * 0.45)
    );
    float blend = mix(uMix, maskVal, 0.55 * motion);
    vec3 col = mix(colA, colB, blend);

    // Subtle warm painterly bloom peak during transition
    float bloomPeak = sin(uMix * 3.14159265) * 0.12 + absDrag * 0.05;
    col += vec3(0.95, 0.88, 0.78) * bloomPeak * 0.25;

    // Color grade (sepia, tint, contrast, brightness)
    col = applySepia(col, uSepia);
    col *= uTint;
    col = (col - 0.5) * uContrast + 0.5 + uBrightness;

    // Restrained horizon crimson glow (Bangladesh dawn / tension motif)
    if (uRedGlow > 0.001) {
      float dSun = length((vUv - vec2(0.5, 0.44)) * vec2(1.15, 1.85));
      float glow = exp(-dSun * dSun * 3.2) * uRedGlow;
      col += vec3(0.957, 0.165, 0.255) * glow * 0.36;
    }

    // Painterly radial vignette (dark on moody chapters, ultra-light on bright watercolor)
    float dist = length((vUv - 0.5) * vec2(1.22, 1.15));
    float vig = smoothstep(0.28, 0.96, dist);
    col *= mix(1.0, 1.0 - uVignette * 0.72, vig);

    // Subtle analog grain directly in WebGL
    float g = (hash(vUv * uViewport * 0.5 + fract(t * 7.3)) - 0.5) * 0.028 * motion;
    col += g;

    // Cinematic opening reveal from obsidian + faint crimson mist
    if (uReveal < 0.999) {
      float dOpen = length((vUv - vec2(0.5, 0.48)) * vec2(1.1, 1.5));
      vec3 openingMist = vec3(0.032, 0.035, 0.035) + vec3(0.45, 0.07, 0.11) * exp(-dOpen * dOpen * 3.5) * smoothstep(0.0, 0.5, uReveal) * (1.0 - smoothstep(0.45, 1.0, uReveal));
      col = mix(openingMist, col, smoothstep(0.18, 1.0, uReveal));
    }

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export const StoryWebGLCanvas: React.FC<StoryWebGLCanvasProps> = ({
  image,
  previewImage,
  grade,
  previewGrade,
  scrub,
  pointerRef,
  reducedMotion,
  reveal = 1,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({
    image,
    previewImage,
    grade,
    previewGrade,
    scrub,
    reducedMotion,
    reveal,
  });
  stateRef.current = { image, previewImage, grade, previewGrade, scrub, reducedMotion, reveal };

  const glRef = useRef<{
    renderer: THREE.WebGLRenderer;
    material: THREE.ShaderMaterial;
    texCache: Map<string, { tex: THREE.Texture; w: number; h: number }>;
    loader: THREE.TextureLoader;
    activeUrl: string;
    targetUrl: string;
    transitioning: boolean;
    transitionStart: number;
    mixStart: number;
    mixVal: number;
    loadTexture: (url: string, cb: (entry: { tex: THREE.Texture; w: number; h: number }) => void) => void;
  } | null>(null);

  // Initialize Three.js renderer once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
        depth: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const emptyTex = new THREE.DataTexture(new Uint8Array([12, 13, 12, 255]), 1, 1, THREE.RGBAFormat);
    emptyTex.needsUpdate = true;

    const g0 = stateRef.current.grade;
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTexA: { value: emptyTex },
        uTexB: { value: emptyTex },
        uResA: { value: new THREE.Vector2(16, 9) },
        uResB: { value: new THREE.Vector2(16, 9) },
        uViewport: { value: new THREE.Vector2(container.clientWidth || 1440, container.clientHeight || 900) },
        uHasA: { value: 0 },
        uHasB: { value: 0 },
        uMix: { value: 0 },
        uTime: { value: 0 },
        uDrag: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uReveal: { value: stateRef.current.reveal },
        uReduced: { value: stateRef.current.reducedMotion ? 1 : 0 },
        uTint: { value: new THREE.Vector3(g0.tint[0], g0.tint[1], g0.tint[2]) },
        uBrightness: { value: g0.brightness },
        uContrast: { value: g0.contrast },
        uSepia: { value: g0.sepia },
        uVignette: { value: g0.vignette },
        uWaterRipple: { value: g0.waterRipple },
        uRedGlow: { value: g0.redGlow },
        uZoom: { value: g0.zoomStart },
        uPan: { value: new THREE.Vector2(g0.panX, g0.panY) },
      },
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const texCache = new Map<string, { tex: THREE.Texture; w: number; h: number }>();
    const pending = new Map<string, Array<(e: { tex: THREE.Texture; w: number; h: number }) => void>>();
    const loader = new THREE.TextureLoader();

    const loadTexture = (
      url: string,
      cb: (entry: { tex: THREE.Texture; w: number; h: number }) => void
    ) => {
      const cached = texCache.get(url);
      if (cached) {
        cb(cached);
        return;
      }
      const list = pending.get(url);
      if (list) {
        list.push(cb);
        return;
      }
      pending.set(url, [cb]);
      loader.load(
        url,
        (tex) => {
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          tex.colorSpace = THREE.NoColorSpace;
          const img = tex.image as HTMLImageElement;
          const entry = {
            tex,
            w: img?.naturalWidth || img?.width || 1600,
            h: img?.naturalHeight || img?.height || 900,
          };
          texCache.set(url, entry);
          const callbacks = pending.get(url) || [];
          pending.delete(url);
          callbacks.forEach((fn) => fn(entry));
        },
        undefined,
        () => {
          pending.delete(url);
        }
      );
    };

    const api = {
      renderer,
      material,
      texCache,
      loader,
      activeUrl: '',
      targetUrl: '',
      transitioning: false,
      transitionStart: 0,
      mixStart: 0,
      mixVal: 0,
      loadTexture,
    };
    glRef.current = api;

    // Immediately load initial image
    const initUrl = stateRef.current.image;
    api.activeUrl = initUrl;
    loadTexture(initUrl, (entry) => {
      if (api.activeUrl === initUrl && !api.transitioning) {
        material.uniforms.uTexA.value = entry.tex;
        material.uniforms.uResA.value.set(entry.w, entry.h);
        material.uniforms.uHasA.value = 1;
      }
    });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      material.uniforms.uViewport.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    let rafId = 0;
    let lastTime = performance.now();
    const smoothPtr = { x: 0, y: 0 };
    let smoothDrag = 0;
    let smoothReveal = stateRef.current.reveal;
    const targetTint = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const realDt = Math.min(0.5, Math.max(0.001, (now - lastTime) / 1000));
      const dt = Math.min(0.05, realDt);
      lastTime = now;

      const s = stateRef.current;
      const u = material.uniforms;

      u.uTime.value += dt;
      u.uReduced.value = s.reducedMotion ? 1 : 0;

      // Damped pointer parallax
      const ptr = pointerRef.current;
      const ptrK = 1 - Math.exp(-realDt * 5.0);
      smoothPtr.x += (ptr.x - smoothPtr.x) * ptrK;
      smoothPtr.y += (ptr.y - smoothPtr.y) * ptrK;
      u.uPointer.value.set(smoothPtr.x, smoothPtr.y);

      // Damped scrub
      const scrubK = 1 - Math.exp(-realDt * 11.0);
      smoothDrag += (s.scrub - smoothDrag) * scrubK;
      u.uDrag.value = smoothDrag;

      // Damped reveal (wall-clock responsive)
      const revK = 1 - Math.exp(-realDt * 8.0);
      smoothReveal += (s.reveal - smoothReveal) * revK;
      u.uReveal.value = smoothReveal;

      // Wall-clock ink-wash transition so it always completes cleanly in ~680ms at any framerate
      const absScrub = Math.abs(smoothDrag);
      if (api.transitioning) {
        const durationMs = s.reducedMotion ? 80 : 680 * (1 - api.mixStart * 0.65);
        const elapsed = Math.max(0, now - api.transitionStart);
        const tNorm = Math.min(1, elapsed / Math.max(40, durationMs));
        api.mixVal = api.mixStart + (1 - api.mixStart) * tNorm;
        u.uMix.value = api.mixVal * api.mixVal * (3 - 2 * api.mixVal); // smoothstep
        if (tNorm >= 1) {
          const doneEntry = texCache.get(api.targetUrl);
          if (doneEntry) {
            u.uTexA.value = doneEntry.tex;
            u.uResA.value.set(doneEntry.w, doneEntry.h);
            u.uHasA.value = 1;
          }
          api.activeUrl = api.targetUrl;
          api.transitioning = false;
          api.mixVal = 0;
          api.mixStart = 0;
          u.uMix.value = 0;
        }
      } else if (absScrub > 0.015 && s.previewImage && s.previewImage !== api.activeUrl) {
        const pEntry = texCache.get(s.previewImage);
        if (pEntry) {
          u.uTexB.value = pEntry.tex;
          u.uResB.value.set(pEntry.w, pEntry.h);
          u.uHasB.value = 1;
          u.uMix.value = Math.min(0.62, absScrub * 0.62);
        }
      } else {
        u.uMix.value += (0 - u.uMix.value) * (1 - Math.exp(-realDt * 10));
      }

      // Smoothly lerp shader grade (wall-clock exponential smoothing)
      const g = s.grade;
      const pg = s.previewGrade && absScrub > 0.02 ? s.previewGrade : g;
      const gMix = Math.min(0.6, absScrub * 0.6);
      const lerpK = s.reducedMotion ? 1 : 1 - Math.exp(-realDt * 6.5);

      targetTint.set(
        g.tint[0] + (pg.tint[0] - g.tint[0]) * gMix,
        g.tint[1] + (pg.tint[1] - g.tint[1]) * gMix,
        g.tint[2] + (pg.tint[2] - g.tint[2]) * gMix
      );
      u.uTint.value.lerp(targetTint, lerpK);
      u.uBrightness.value += ((g.brightness + (pg.brightness - g.brightness) * gMix) - u.uBrightness.value) * lerpK;
      u.uContrast.value += ((g.contrast + (pg.contrast - g.contrast) * gMix) - u.uContrast.value) * lerpK;
      u.uSepia.value += ((g.sepia + (pg.sepia - g.sepia) * gMix) - u.uSepia.value) * lerpK;
      u.uVignette.value += ((g.vignette + (pg.vignette - g.vignette) * gMix) - u.uVignette.value) * lerpK;
      u.uWaterRipple.value += ((g.waterRipple + (pg.waterRipple - g.waterRipple) * gMix) - u.uWaterRipple.value) * lerpK;
      u.uRedGlow.value += ((g.redGlow + (pg.redGlow - g.redGlow) * gMix) - u.uRedGlow.value) * lerpK;
      u.uZoom.value += (g.zoomStart - u.uZoom.value) * lerpK;
      u.uPan.value.x += (g.panX - u.uPan.value.x) * lerpK;
      u.uPan.value.y += (g.panY - u.uPan.value.y) * lerpK;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      texCache.forEach((v) => v.tex.dispose());
      emptyTex.dispose();
      material.dispose();
      mesh.geometry.dispose();
      renderer.dispose();
      glRef.current = null;
    };
  }, [pointerRef]);

  // Trigger organic ink-wash transition whenever `image` changes
  useEffect(() => {
    const api = glRef.current;
    if (!api || !image) return;
    if (image === api.activeUrl && !api.transitioning) return;

    // If interrupting an existing transition, snap A to current target if already loaded
    if (api.transitioning && api.targetUrl && api.texCache.has(api.targetUrl) && api.mixVal > 0.45) {
      const mid = api.texCache.get(api.targetUrl)!;
      api.material.uniforms.uTexA.value = mid.tex;
      api.material.uniforms.uResA.value.set(mid.w, mid.h);
      api.material.uniforms.uHasA.value = 1;
      api.activeUrl = api.targetUrl;
    }

    api.targetUrl = image;
    api.loadTexture(image, (entry) => {
      if (api.targetUrl !== image) return;
      api.material.uniforms.uTexB.value = entry.tex;
      api.material.uniforms.uResB.value.set(entry.w, entry.h);
      api.material.uniforms.uHasB.value = 1;
      // Preserve live scrub overlap so release feels continuous!
      const currentMix = api.material.uniforms.uMix.value as number;
      api.mixStart = Math.max(0.0, Math.min(0.62, currentMix));
      api.mixVal = api.mixStart;
      api.transitionStart = performance.now();
      api.transitioning = true;
    });
  }, [image]);

  // Preload preview neighbor texture silently
  useEffect(() => {
    const api = glRef.current;
    if (!api || !previewImage) return;
    api.loadTexture(previewImage, () => {});
  }, [previewImage]);

  if (webglFailed) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#0a0b0a]">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover transition-all duration-700"
          style={{
            transform: `scale(${1.04 + Math.abs(scrub) * 0.08})`,
            filter: `sepia(${grade.sepia * 100}%) contrast(${grade.contrast}) brightness(${1 + grade.brightness})`,
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full select-none bg-[#0b0c0b]"
      aria-hidden="true"
    />
  );
};
