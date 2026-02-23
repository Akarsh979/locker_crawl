"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function VaultScene({ open = false, state = 'idle' }: { open?: boolean; state?: 'idle'|'loading'|'alarm'|'open' }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const doorGroupRef = useRef<any>(null);
  const doorTargetRef = useRef<number>(0);

  useEffect(() => {
    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#050505");
    scene.fog = new THREE.Fog("#050505", 8, 25);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );
    camera.position.set(0, 0, 8);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    const canvas = renderer.domElement;
    // make sure canvas sits behind UI and is non-interactive
    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.zIndex = "0";
    canvas.style.pointerEvents = "none";
    mountRef.current!.appendChild(canvas);

    // Lights (cinematic red glow)
    const ambient = new THREE.AmbientLight(0xff0000, 0.3);
    scene.add(ambient);

    const redLight = new THREE.PointLight(0xff0000, 2, 20);
    redLight.position.set(3, 2, 4);
    scene.add(redLight);

    const whiteLight = new THREE.PointLight(0xffffff, 1.5, 20);
    whiteLight.position.set(-3, 3, 5);
    scene.add(whiteLight);

    // Vault Door (layered for depth)
    const doorGroup = new THREE.Group();
    doorGroupRef.current = doorGroup;
    scene.add(doorGroup);

    const baseMat = new THREE.MeshPhysicalMaterial({
      color: 0x111111,
      metalness: 1,
      roughness: 0.28,
      clearcoat: 0.3,
      clearcoatRoughness: 0.1,
    });

    // outer plate
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.05, 0.3, 128), baseMat);
    outer.rotation.x = Math.PI / 2;
    outer.position.z = 0.0;
    doorGroup.add(outer);

    // main door plate (slightly inset)
    const main = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.5, 128), baseMat);
    main.rotation.x = Math.PI / 2;
    main.position.z = -0.02;
    doorGroup.add(main);

    // inner ridged ring
    const ridgedMat = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0x000000, metalness: 1, roughness: 0.25 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.12, 16, 200), ridgedMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.z = 0.02;
    doorGroup.add(ring);

    // Inner Ring
    const innerRingGeometry = new THREE.TorusGeometry(2.2, 0.1, 30, 100);
    const innerRingMaterial = new THREE.MeshStandardMaterial({
      color: "#550000",
      emissive: "#220000",
      metalness: 1,
      roughness: 0.2,
    });
    const innerRing = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
    innerRing.rotation.x = Math.PI / 2;
    scene.add(innerRing);

    // Lock Wheel
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0,0,0.06);
    scene.add(wheelGroup);

    const wheelGeometry = new THREE.TorusGeometry(0.9, 0.08, 20, 100);
    const wheelMaterial = new THREE.MeshStandardMaterial({
      color: "#aaaaaa",
      metalness: 1,
      roughness: 0.3,
    });
    const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    wheel.rotation.x = Math.PI / 2;
    wheelGroup.add(wheel);

    // Wheel handles
    const handleGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1.6);
    const handleMaterial = new THREE.MeshStandardMaterial({ color: "#ddd" });

    for (let i = 0; i < 4; i++) {
      const handle = new THREE.Mesh(handleGeometry, handleMaterial);
      handle.rotation.z = Math.PI / 2;
      handle.rotation.y = (Math.PI / 2) * i;
      wheelGroup.add(handle);
    }

    // bolts around door
    const boltMat = new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 1, roughness: 0.2 });
    const boltGeo = new THREE.CylinderGeometry(0.06,0.06,0.12,12);
    const bolts = new THREE.Group();
    const boltCount = 12;
    for(let i=0;i<boltCount;i++){
      const a = (i/boltCount)*Math.PI*2;
      const bx = Math.cos(a)*2.9;
      const by = Math.sin(a)*2.9;
      const b = new THREE.Mesh(boltGeo, boltMat);
      b.position.set(bx, by, 0.12);
      b.rotation.x = Math.PI/2;
      bolts.add(b);
    }
    doorGroup.add(bolts);

    // Particle stars (dust)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const positions = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 30;
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: "#ff2a2a",
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // initial rotation state for opening animation
    let doorCurrent = 0;

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);


      // slow wheel rotation
      wheelGroup.rotation.z += 0.01;

      // subtle vault breathing
      const breathe = Math.sin(Date.now() * 0.0005) * 0.03;
      doorGroup.rotation.z = breathe;

      // particle movement
      particles.rotation.y += 0.0005;

      // animate opening towards target
      const doorTarget = doorTargetRef.current ?? 0;
      doorCurrent += (doorTarget - doorCurrent) * 0.06;
      // rotate the main door group to simulate opening
      doorGroup.rotation.y = doorCurrent;

      renderer.render(scene, camera);
    };

    animate();

    // Responsive resize
    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    return () => {
      if (mountRef.current && canvas.parentNode === mountRef.current) {
        mountRef.current.removeChild(canvas);
      }
      // dispose renderer resources
      renderer.dispose();
    };
  }, []);

  // react to open/state changes without rebuilding the scene
  useEffect(() => {
    if (open) {
      // target a noticeable open rotation
      doorTargetRef.current = -Math.PI * 0.55;
    } else if (state === 'alarm') {
      // slight tilt when alarmed
      doorTargetRef.current = 0.12;
    } else if (state === 'loading') {
      // small breathing while loading
      doorTargetRef.current = 0.03;
    } else {
      // closed
      doorTargetRef.current = 0;
    }
  }, [open, state]);

  return (
    <div
      ref={mountRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

