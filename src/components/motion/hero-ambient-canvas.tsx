"use client";

import * as React from "react";
import * as THREE from "three";

/**
 * Subtle architectural Three.js ambient canvas for the Hero section.
 * Renders balanced champagne-gold equilibrium rings and slow-drifting light motes
 * with smooth mouse-parallax response.
 */
export function HeroAmbientCanvas() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.5;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.set(2.3, 0.1, 0);
    scene.add(group);

    // Primary equilibrium ring (outer)
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.012, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xc6a463,
      transparent: true,
      opacity: 0.38,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.34;
    ring1.rotation.y = Math.PI * 0.15;
    group.add(ring1);

    // Secondary equilibrium ring (inner)
    const ringGeo2 = new THREE.TorusGeometry(1.55, 0.01, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xf6f2ea,
      transparent: true,
      opacity: 0.22,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.4;
    group.add(ring2);

    // Architectural wireframe core (subtle geometric clarity)
    const icoGeo = new THREE.IcosahedronGeometry(0.82, 1);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xc6a463,
      transparent: true,
      opacity: 0.18,
    });
    const core = new THREE.LineSegments(wireGeo, wireMat);
    group.add(core);

    // Floating warm gold light motes
    const particleCount = 90;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd7bc87,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetX = nx * 0.35;
      targetY = -ny * 0.25;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      ring1.rotation.z = t * 0.08;
      ring2.rotation.z = -t * 0.11;
      core.rotation.y = t * 0.12;
      core.rotation.x = t * 0.06;

      particles.rotation.y = t * 0.025;
      particles.position.y = Math.sin(t * 0.35) * 0.12;

      group.position.x += (2.3 + targetX - group.position.x) * 0.04;
      group.position.y += (0.1 + targetY - group.position.y) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      icoGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] opacity-80"
    />
  );
}
