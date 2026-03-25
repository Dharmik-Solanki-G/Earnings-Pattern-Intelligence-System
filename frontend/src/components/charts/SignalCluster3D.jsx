import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SignalCluster3D = ({ signals = {} }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !Object.keys(signals).length) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00f5ff, 1.5);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const group = new THREE.Group();
    scene.add(group);

    const nodes = [];
    const signalKeys = Object.keys(signals);
    const colors = {
      sentiment: 0xff6600,
      revision: 0x00f5ff,
      insider: 0x00ff00,
      momentum: 0xffcc00
    };

    signalKeys.forEach((key, i) => {
      const angle = (i / signalKeys.length) * Math.PI * 2;
      const radius = 2.5;
      const val = signals[key]; // -1 to 1 or 0 to 1
      const size = 0.5 + (Math.abs(val) * 0.5);

      const geo = new THREE.IcosahedronBufferGeometry(size, 1);
      const mat = new THREE.MeshPhongMaterial({ 
        color: colors[key] || 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.8
      });
      const mesh = new THREE.Mesh(geo, mat);
      
      const coreGeo = new THREE.SphereBufferGeometry(size * 0.4, 16, 16);
      const coreMat = new THREE.MeshPhongMaterial({ color: colors[key] || 0xffffff, emissive: colors[key] || 0x000000, emissiveIntensity: 0.5 });
      const core = new THREE.Mesh(coreGeo, coreMat);
      mesh.add(core);

      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      group.add(mesh);
      nodes.push({ mesh, key, angle, radius });
    });

    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      group.rotation.y = elapsed * 0.2;
      group.rotation.z = elapsed * 0.1;

      nodes.forEach((node, i) => {
        const pulse = 1 + Math.sin(elapsed * 2 + i) * 0.1;
        node.mesh.scale.set(pulse, pulse, pulse);
        node.mesh.rotation.x += 0.01;
        node.mesh.rotation.y += 0.01;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && mountRef.current.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, [signals]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      <div style={{ 
        position: 'absolute', 
        top: '10px', 
        right: '10px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '4px',
        background: 'rgba(0,0,0,0.6)',
        padding: '8px',
        border: '1px solid #333'
      }}>
        {Object.entries(signals).map(([key, val]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', fontFamily: 'var(--font-terminal)' }}>
            <span style={{ color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{key}:</span>
            <span style={{ color: 'var(--text-data)', fontWeight: 'bold' }}>{(val * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SignalCluster3D;
