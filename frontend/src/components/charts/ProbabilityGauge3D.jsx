import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ProbabilityGauge3D = ({ probability = 0.5, confidenceInterval = null }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = null; // Transparent background

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 4);
    camera.lookAt(0, 0.5, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00f5ff, 1.5);
    pointLight.position.set(2, 5, 2);
    scene.add(pointLight);

    const group = new THREE.Group();
    scene.add(group);

    // Gauge Ring
    const innerRadius = 1.3;
    const outerRadius = 1.5;
    const segments = 64;
    const ringGeo = new THREE.RingBufferGeometry(innerRadius, outerRadius, segments, 1, Math.PI, -Math.PI);
    const ringMat = new THREE.MeshPhongMaterial({ 
      color: 0x1a1a1a, 
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    group.add(ring);

    // Colored Arc
    const progressGeo = new THREE.RingBufferGeometry(innerRadius + 0.01, outerRadius - 0.01, segments, 1, Math.PI, -Math.PI * probability);
    const progressMat = new THREE.MeshPhongMaterial({ 
      color: probability > 0.5 ? 0x00ff00 : 0xff0033, 
      side: THREE.DoubleSide,
      emissive: probability > 0.5 ? 0x004400 : 0x440000,
      emissiveIntensity: 0.5
    });
    const progress = new THREE.Mesh(progressGeo, progressMat);
    group.add(progress);

    // Physical Needle
    const needleGroup = new THREE.Group();
    const needleGeo = new THREE.ConeBufferGeometry(0.05, 1.4, 8);
    needleGeo.translate(0, 0.7, 0);
    needleGeo.rotateX(Math.PI);
    const needleMat = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 100 });
    const needle = new THREE.Mesh(needleGeo, needleMat);
    needleGroup.add(needle);
    group.add(needleGroup);

    // Needle pivot
    const pivotGeo = new THREE.SphereBufferGeometry(0.12, 16, 16);
    const pivotMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const pivot = new THREE.Mesh(pivotGeo, pivotMat);
    group.add(pivot);

    // Animation variables
    let targetRotation = (Math.PI / 2) - (probability * Math.PI);
    let currentRotation = Math.PI / 2;

    const animate = () => {
      requestAnimationFrame(animate);
      
      // Smooth needle move
      currentRotation += (targetRotation - currentRotation) * 0.05;
      needleGroup.rotation.z = currentRotation;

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
  }, [probability]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '200px' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      <div style={{ 
        position: 'absolute', 
        bottom: '20px', 
        left: '50%', 
        transform: 'translateX(-50%)',
        textAlign: 'center'
      }}>
        <div style={{ color: probability > 0.5 ? 'var(--text-positive)' : 'var(--text-negative)', fontSize: '32px', fontWeight: 'bold', fontFamily: 'var(--font-terminal)' }}>
          {(probability * 100).toFixed(0)}%
        </div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Beat Probability
        </div>
        {confidenceInterval && (
          <div style={{ color: 'var(--text-dim)', fontSize: '10px', marginTop: '4px' }}>
            CI: [{(confidenceInterval.lower * 100).toFixed(1)}% — {(confidenceInterval.upper * 100).toFixed(1)}%]
          </div>
        )}
      </div>
    </div>
  );
};

export default ProbabilityGauge3D;
