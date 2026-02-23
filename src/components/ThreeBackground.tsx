"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground({
  intensity = 0.6,
}: {
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const w = el.clientWidth || 800;
    const h = el.clientHeight || 600;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(w, h);
    renderer.outputEncoding = THREE.sRGBEncoding;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
    camera.position.z = 120;

    const ambient = new THREE.AmbientLight(0x330000, 0.5 * intensity);
    scene.add(ambient);
    const pt = new THREE.PointLight(0xff2233, 1.2 * intensity, 400);
    pt.position.set(40, 40, 100);
    scene.add(pt);

    const geom = new THREE.TorusKnotGeometry(28, 6, 120, 24);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x330000,
      emissive: 0xff1122,
      emissiveIntensity: 0.06 * intensity,
      metalness: 0.8,
      roughness: 0.32,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.rotation.x = Math.PI * 0.12;
    scene.add(mesh);

    let raf = 0;
    const onResize = () => {
      const W = el.clientWidth || 800;
      const H = el.clientHeight || 600;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H);
    };
    window.addEventListener("resize", onResize);

    const animate = (t: number) => {
      mesh.rotation.x += 0.002;
      mesh.rotation.y += 0.006;
      mesh.rotation.z += 0.0012;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      scene.clear();
      if (renderer.domElement && renderer.domElement.parentNode)
        renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, [intensity]);

  return (
    <div
      aria-hidden
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        opacity: 0.18,
        pointerEvents: "none",
      }}
    />
  );
}
