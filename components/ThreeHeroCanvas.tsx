"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Custom 3D Elliptical Orbit Curve that wraps cleanly around the tile
// Front-bottom arc passes at z = +0.62 (in front of tile & mark)
// Back-top arc passes at z = -0.62 (behind the tile)
// Left/right crossings at z = 0 occur at radius = 2.55 (well outside the 1.65 tile half-width)
class OrbitalEllipseCurve extends THREE.Curve<THREE.Vector3> {
  private rx: number;
  private ry: number;
  private rz: number;
  private tiltZ: number;

  constructor(rx = 2.52, ry = 0.82, rz = 0.65, tiltZ = -0.36) {
    super();
    this.rx = rx;
    this.ry = ry;
    this.rz = rz;
    this.tiltZ = tiltZ;
  }

  getPoint(t: number, optionalTarget = new THREE.Vector3()): THREE.Vector3 {
    const angle = t * Math.PI * 2;
    const lx = Math.cos(angle) * this.rx;
    const ly = Math.sin(angle) * this.ry;
    // When sin(angle) < 0 (bottom arc), z is positive (in front of tile)
    // When sin(angle) > 0 (top arc), z is negative (behind tile)
    const lz = -Math.sin(angle) * this.rz;

    const cosT = Math.cos(this.tiltZ);
    const sinT = Math.sin(this.tiltZ);
    const x = lx * cosT - ly * sinT;
    const y = lx * sinT + ly * cosT;

    return optionalTarget.set(x, y, lz);
  }
}

export default function ThreeHeroCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();

    const width = mount.clientWidth || 460;
    const height = mount.clientHeight || 460;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // ==========================================
    // 1. STUDIO LIGHTING RIG
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0x1e5c45, 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(-5, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60fd60, 2.0);
    rimLight.position.set(6, -5, 4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x38b884, 1.4);
    fillLight.position.set(2, 5, 4);
    scene.add(fillLight);

    // ==========================================
    // 2. BACKGROUND AMBIENT EMERALD SPHERE
    // ==========================================
    // Rendered in background layer (renderOrder = -2, depthWrite = false)
    // so the 3D tile and orbital ring NEVER clip or intersect into the sphere
    const sphereGeo = new THREE.SphereGeometry(1.48, 64, 64);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x134c38),
      emissive: new THREE.Color(0x062319),
      emissiveIntensity: 0.65,
      roughness: 0.46,
      metalness: 0.14,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.renderOrder = -2;
    sphereMesh.position.set(1.35, 0.0, -1.5);
    masterGroup.add(sphereMesh);

    // Soft radial drop-shadow plane behind the tile (renderOrder = -1)
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext("2d");
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 20, 128, 128, 120);
      grad.addColorStop(0, "rgba(4, 18, 13, 0.55)");
      grad.addColorStop(0.55, "rgba(4, 18, 13, 0.22)");
      grad.addColorStop(1, "rgba(4, 18, 13, 0)");
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(4.8, 4.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.renderOrder = -1;
    shadowMesh.position.set(-0.25, -0.35, -0.8);
    masterGroup.add(shadowMesh);

    // ==========================================
    // 3. 3D METALLIC SQUIRCLE TILE
    // ==========================================
    const tileGroup = new THREE.Group();
    masterGroup.add(tileGroup);

    const tileSize = 3.15;
    const tileRadius = 0.62;
    const tileShape = new THREE.Shape();
    const half = tileSize / 2;

    tileShape.moveTo(-half + tileRadius, -half);
    tileShape.lineTo(half - tileRadius, -half);
    tileShape.quadraticCurveTo(half, -half, half, -half + tileRadius);
    tileShape.lineTo(half, half - tileRadius);
    tileShape.quadraticCurveTo(half, half, half - tileRadius, half);
    tileShape.lineTo(-half + tileRadius, half);
    tileShape.quadraticCurveTo(-half, half, -half, half - tileRadius);
    tileShape.lineTo(-half, -half + tileRadius);
    tileShape.quadraticCurveTo(-half, -half, -half + tileRadius, -half);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.36,
      bevelEnabled: true,
      bevelSegments: 16,
      bevelSize: 0.14,
      bevelThickness: 0.14,
      curveSegments: 32,
    };

    const tileGeo = new THREE.ExtrudeGeometry(tileShape, extrudeSettings);
    tileGeo.center();

    // Front/back face material vs beveled rim material for rich contrast
    const tileFaceMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x08261d),
      emissive: new THREE.Color(0x041711),
      emissiveIntensity: 0.5,
      roughness: 0.28,
      metalness: 0.72,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    });

    const tileBevelMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x144736),
      emissive: new THREE.Color(0x07241a),
      emissiveIntensity: 0.4,
      roughness: 0.18,
      metalness: 0.85,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });

    const tileMesh = new THREE.Mesh(tileGeo, [tileFaceMat, tileBevelMat]);
    tileGroup.add(tileMesh);

    // Smooth anti-aliased 3D inner border tube on the tile face
    const rimHalf = half - 0.12;
    const rimRadius = 0.50;
    const rimShape = new THREE.Shape();
    rimShape.moveTo(-rimHalf + rimRadius, -rimHalf);
    rimShape.lineTo(rimHalf - rimRadius, -rimHalf);
    rimShape.quadraticCurveTo(rimHalf, -rimHalf, rimHalf, -rimHalf + rimRadius);
    rimShape.lineTo(rimHalf, rimHalf - rimRadius);
    rimShape.quadraticCurveTo(rimHalf, rimHalf, rimHalf - rimRadius, rimHalf);
    rimShape.lineTo(-rimHalf + rimRadius, rimHalf);
    rimShape.quadraticCurveTo(-rimHalf, rimHalf, -rimHalf, rimHalf - rimRadius);
    rimShape.lineTo(-rimHalf, -rimHalf + rimRadius);
    rimShape.quadraticCurveTo(-rimHalf, -rimHalf, -rimHalf + rimRadius, -rimHalf);

    const rimPts2D = rimShape.getPoints(80);
    const rimPts3D = rimPts2D.map((p) => new THREE.Vector3(p.x, p.y, 0));
    const rimCurve = new THREE.CatmullRomCurve3(rimPts3D, true);
    const rimTubeGeo = new THREE.TubeGeometry(rimCurve, 120, 0.012, 8, true);
    const rimTubeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x1c6348),
      transparent: true,
      opacity: 0.35,
    });
    const rimTubeMesh = new THREE.Mesh(rimTubeGeo, rimTubeMat);
    rimTubeMesh.position.z = 0.36 / 2 + 0.14 + 0.004;
    tileGroup.add(rimTubeMesh);

    // ==========================================
    // 4. EMBOSSED 3D SPIRAL LAB MARK
    // ==========================================
    // Exact mathematical contour traced from Spiral Lab's mark (/icon.png)
    const s = 0.0064;
    const markShape = new THREE.Shape();

    markShape.moveTo(29.5 * s, 183 * s);
    markShape.lineTo(-56.5 * s, 34 * s);
    markShape.splineThru([
      new THREE.Vector2(-38.5 * s, 19 * s),
      new THREE.Vector2(-24.5 * s, 3 * s),
      new THREE.Vector2(-12.5 * s, -21 * s),
      new THREE.Vector2(-6.5 * s, -45 * s),
      new THREE.Vector2(-3.5 * s, -69 * s),
      new THREE.Vector2(-3.5 * s, -93 * s),
      new THREE.Vector2(-6.5 * s, -117 * s),
      new THREE.Vector2(-15.5 * s, -149 * s),
      new THREE.Vector2(-29.5 * s, -183 * s),
    ]);
    markShape.lineTo(56.5 * s, -34 * s);
    markShape.splineThru([
      new THREE.Vector2(38.5 * s, -19 * s),
      new THREE.Vector2(24.5 * s, -3 * s),
      new THREE.Vector2(12.5 * s, 21 * s),
      new THREE.Vector2(6.5 * s, 45 * s),
      new THREE.Vector2(3.5 * s, 69 * s),
      new THREE.Vector2(3.5 * s, 93 * s),
      new THREE.Vector2(6.5 * s, 117 * s),
      new THREE.Vector2(15.5 * s, 149 * s),
      new THREE.Vector2(29.5 * s, 183 * s),
    ]);
    markShape.closePath();

    const boltExtrude: THREE.ExtrudeGeometryOptions = {
      depth: 0.055,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.003,
      bevelThickness: 0.006,
      curveSegments: 64,
    };

    const boltGeo = new THREE.ExtrudeGeometry(markShape, boltExtrude);
    boltGeo.center();

    const boltFrontMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x60fd60),
      toneMapped: false,
    });

    const boltSideMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x28a745),
      emissive: new THREE.Color(0x145224),
      emissiveIntensity: 0.5,
      roughness: 0.25,
      metalness: 0.6,
    });

    const boltMesh = new THREE.Mesh(boltGeo, [boltFrontMat, boltSideMat]);
    // Tile front surface is at z = 0.36/2 + 0.14 = 0.32
    // Place mark so its back sits flush on the tile face (z = 0.32 to 0.38)
    boltMesh.position.z = 0.32 + 0.03;
    tileGroup.add(boltMesh);

    // ==========================================
    // 5. NON-INTERSECTING 3D ORBITAL RING
    // ==========================================
    // Uses OrbitalEllipseCurve so:
    // - Front arc sits at z = +0.65 (cleanly in front of mark at z = +0.38)
    // - Back arc sits at z = -0.65 (cleanly behind tile back face at z = -0.32)
    // - Outer tips are at r = 2.52 (cleanly outside tile half-width = 1.575)
    const orbitCurve = new OrbitalEllipseCurve(2.52, 0.82, 0.65, -0.36);
    const torusGeo = new THREE.TubeGeometry(orbitCurve, 160, 0.042, 20, true);

    const torusMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0xb8ffb8),
      toneMapped: false,
    });

    // Subtle outer neon glow sheath around the orbital ring
    const torusGlowGeo = new THREE.TubeGeometry(orbitCurve, 160, 0.075, 20, true);
    const torusGlowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x60fd60),
      transparent: true,
      opacity: 0.32,
      toneMapped: false,
      depthWrite: false,
    });

    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    const torusGlowMesh = new THREE.Mesh(torusGlowGeo, torusGlowMat);
    tileGroup.add(torusMesh);
    tileGroup.add(torusGlowMesh);

    // ==========================================
    // 6. RAZOR-SHARP 4-POINT SPARKLE STARS
    // ==========================================
    function createStarMesh() {
      const starShape = new THREE.Shape();
      const outer = 0.28;
      const inner = 0.065;
      const points = 4;
      for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / points - Math.PI / 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (i === 0) starShape.moveTo(x, y);
        else starShape.lineTo(x, y);
      }
      starShape.closePath();

      const starGeo = new THREE.ExtrudeGeometry(starShape, {
        depth: 0.02,
        bevelEnabled: false,
      });
      starGeo.center();

      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x050b09),
        toneMapped: false,
      });
      return new THREE.Mesh(starGeo, mat);
    }

    const star1 = createStarMesh();
    star1.position.set(-2.05, -1.45, 0.8);
    masterGroup.add(star1);

    const star2 = createStarMesh();
    star2.position.set(2.15, 1.65, 0.6);
    star2.scale.setScalar(0.9);
    masterGroup.add(star2);

    // Base studio orientation for tileGroup
    const baseRotX = 0.28; // ~16 deg
    const baseRotY = -0.32; // ~-18 deg
    const baseRotZ = 0.14; // ~8 deg

    tileGroup.rotation.set(baseRotX, baseRotY, baseRotZ);

    // ==========================================
    // 7. CLAMPED, SMOOTH INERTIAL MOUSE TILT
    // ==========================================
    let targetRotX = baseRotX;
    let targetRotY = baseRotY;
    let currentRotX = baseRotX;
    let currentRotY = baseRotY;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalized across viewport and strictly clamped to [-1, 1]
      const nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));

      // Responsive studio tilt bounds (±10 deg) without extreme geometry clipping
      targetRotX = baseRotX - ny * 0.16;
      targetRotY = baseRotY + nx * 0.20;
    };

    const handleMouseLeave = () => {
      targetRotX = baseRotX;
      targetRotY = baseRotY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    let animId: number;
    const startTime = performance.now();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const elapsedTime = (performance.now() - startTime) * 0.001;

      // Snappier inertial mouse tracking
      currentRotX += (targetRotX - currentRotX) * 0.10;
      currentRotY += (targetRotY - currentRotY) * 0.10;

      // Lively 3.4s studio levitation + multi-axis breathing tilt
      const idleFloat = Math.sin(elapsedTime * 1.85) * 0.085;
      const idleTiltX = Math.cos(elapsedTime * 1.45) * 0.035;
      const idleTiltY = Math.sin(elapsedTime * 1.15) * 0.045;

      tileGroup.rotation.x = currentRotX + idleTiltX;
      tileGroup.rotation.y = currentRotY + idleTiltY;
      tileGroup.position.y = idleFloat;

      // Subtle independent orbital ring precession
      const ringWave = Math.sin(elapsedTime * 2.1) * 0.045;
      torusMesh.rotation.z = ringWave;
      torusGlowMesh.rotation.z = ringWave;

      // Counter-parallax on background sphere right behind the midpoint of the square
      sphereMesh.position.y = 0.0 - idleFloat * 0.65;
      sphereMesh.position.x = 1.35 + (currentRotY - baseRotY) * 0.42;

      // Crisp 3.6-second alternating sparkle pulse on stars
      const star1Cycle = (elapsedTime % 3.6) / 3.6;
      if (star1Cycle > 0.72 && star1Cycle < 0.96) {
        const peak = Math.sin(((star1Cycle - 0.72) / 0.24) * Math.PI);
        star1.scale.setScalar(1.0 + peak * 0.34);
        star1.rotation.z = peak * 0.15;
      } else {
        star1.scale.setScalar(1.0);
        star1.rotation.z = 0;
      }

      const star2Cycle = ((elapsedTime + 1.8) % 3.6) / 3.6;
      if (star2Cycle > 0.72 && star2Cycle < 0.96) {
        const peak = Math.sin(((star2Cycle - 0.72) / 0.24) * Math.PI);
        star2.scale.setScalar(0.9 + peak * 0.34);
        star2.rotation.z = -peak * 0.15;
      } else {
        star2.scale.setScalar(0.9);
        star2.rotation.z = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);

      tileGeo.dispose();
      tileFaceMat.dispose();
      tileBevelMat.dispose();
      rimTubeGeo.dispose();
      rimTubeMat.dispose();
      boltGeo.dispose();
      boltFrontMat.dispose();
      boltSideMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      torusGlowGeo.dispose();
      torusGlowMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative w-[440px] h-[440px] xl:w-[500px] xl:h-[500px] pointer-events-none select-none ${className}`}
      style={{ touchAction: "none" }}
    />
  );
}
