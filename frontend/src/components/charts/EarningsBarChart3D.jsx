import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const EarningsBarChart3D = ({ data = [] }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !data.length) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0c0f);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 8, 14);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0x334466, 0.6);
    scene.add(ambientLight);
    
    const dirLight = new THREE.DirectionalLight(0xff6900, 1.2);
    dirLight.position.set(10, 20, 10);
    scene.add(dirLight);

    const group = new THREE.Group();
    scene.add(group);

    const planeGeo = new THREE.PlaneBufferGeometry(12, 4);
    const planeMat = new THREE.MeshBasicMaterial({ color: 0x1e2d3d, side: THREE.DoubleSide });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = -Math.PI / 2;
    group.add(plane);

    const bars = [];
    const spacing = 1.2;
    const startX = -((data.length - 1) * spacing) / 2;

    data.forEach((d, i) => {
      const isPositive = d.surprise_pct >= 0;
      const mag = Math.max(0.1, Math.abs(d.surprise_pct) / 20); 
      
      const geo = new THREE.BoxBufferGeometry(0.8, mag, 0.8);
      geo.translate(0, mag / 2, 0);
      
      const mat = new THREE.MeshLambertMaterial({ color: isPositive ? 0x00d4aa : 0xff3366 });
      const mesh = new THREE.Mesh(geo, mat);
      
      mesh.position.set(startX + i * spacing, isPositive ? 0 : -mag, 0);
      mesh.scale.set(1, 0.01, 1);
      
      group.add(mesh);
      bars.push(mesh);
    });

    let clock = new THREE.Clock();
    let animProgress = 0;
    
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = () => { isDragging = true; };
    const onMouseUp = () => { isDragging = false; };
    const onMouseMove = (e) => {
      if (isDragging) {
        const deltaMove = {
          x: e.offsetX - previousMousePosition.x,
          y: e.offsetY - previousMousePosition.y,
        };
        targetRotationY += deltaMove.x * 0.01;
        targetRotationX += deltaMove.y * 0.01;
      }
      previousMousePosition = { x: e.offsetX, y: e.offsetY };
    };

    const canvas = renderer.domElement;
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('mouseleave', onMouseUp);
    canvas.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();
      
      if (animProgress < 1) {
        animProgress += delta * 1.5;
        if (animProgress > 1) animProgress = 1;
        const ease = 1 - Math.pow(1 - animProgress, 3);
        bars.forEach(b => { b.scale.y = ease; });
      }

      group.rotation.y += (targetRotationY - group.rotation.y) * 0.1;
      group.rotation.x += (targetRotationX - group.rotation.x) * 0.1;

      if (!isDragging) {
        targetRotationY += 0.002;
      }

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
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('mouseleave', onMouseUp);
      canvas.removeEventListener('mousemove', onMouseMove);
      if (mountRef.current && mountRef.current.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, [data]);

  if (!data || !data.length) return <div style={{ color: 'var(--text-dim)', padding: '12px' }}>AWAITING DATA...</div>;
  
  return <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />;
};

export default EarningsBarChart3D;
