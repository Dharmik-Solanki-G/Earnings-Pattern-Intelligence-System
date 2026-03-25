import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SectorRadar3D = ({ stockData, sectorData }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !stockData || !sectorData) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 5, 8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const dims = 5;
    const radius = 3;
    const angles = Array.from({ length: dims }).map((_, i) => (Math.PI * 2 * i) / dims - Math.PI / 2);

    const gridMat = new THREE.LineBasicMaterial({ color: 0x1e2d3d });
    for (let level = 1; level <= 3; level++) {
      const gRadius = (radius * level) / 3;
      const pts = [];
      angles.forEach(a => pts.push(new THREE.Vector3(Math.cos(a) * gRadius, 0, Math.sin(a) * gRadius)));
      pts.push(pts[0]);
      const gGeo = new THREE.BufferGeometry().setFromPoints(pts);
      group.add(new THREE.Line(gGeo, gridMat));
    }

    angles.forEach(a => {
      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius)];
      const gGeo = new THREE.BufferGeometry().setFromPoints(pts);
      group.add(new THREE.Line(gGeo, gridMat));
    });

    const createPolygon = (values, color, opacity) => {
      const pts = [];
      values.forEach((v, i) => {
        const r = radius * Math.max(0.1, Math.min(1.0, v));
        pts.push(new THREE.Vector3(Math.cos(angles[i]) * r, 0, Math.sin(angles[i]) * r));
      });
      const geo = new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]);
      
      const mat = new THREE.LineBasicMaterial({ color, linewidth: 2 });
      const line = new THREE.Line(geo, mat);
      
      const faceGeo = new THREE.BufferGeometry();
      const vertices = new Float32Array(dims * 9);
      for (let i = 0; i < dims; i++) {
        const next = (i + 1) % dims;
        vertices[i*9] = 0; vertices[i*9+1] = 0; vertices[i*9+2] = 0;
        vertices[i*9+3] = pts[i].x; vertices[i*9+4] = pts[i].y; vertices[i*9+5] = pts[i].z;
        vertices[i*9+6] = pts[next].x; vertices[i*9+7] = pts[next].y; vertices[i*9+8] = pts[next].z;
      }
      faceGeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      
      const faceMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(faceGeo, faceMat);
      
      mesh.position.y = opacity === 0.5 ? 0.02 : 0.01;
      line.position.y = mesh.position.y;
      
      group.add(line);
      group.add(mesh);
    };

    const signals = stockData.signal_scores || {};
    const sVec = [
      Math.max(0.1, (signals.sentiment || 0.5)), 
      Math.max(0.1, (signals.revision || 0.5)), 
      Math.max(0.1, (signals.insider || 0.5)), 
      Math.max(0.1, (signals.momentum || 0.5)),
      0.8 // Pentagon form factor
    ];
    
    const cVec = [
      Math.max(0.1, (sectorData.beat_rate || 0.5)), 
      Math.max(0.1, (sectorData.revenue_consistency || 0.5)), 
      Math.max(0.1, (sectorData.analyst_revision_trend || 0.5)), 
      Math.max(0.1, (sectorData.insider_activity_score || 0.5)),
      Math.max(0.1, (sectorData.price_momentum_score || 0.5))
    ];

    createPolygon(cVec, 0x4fc3f7, 0.3);
    createPolygon(sVec, 0xff6900, 0.5);

    group.rotation.x = Math.PI / 6;

    const animate = () => {
      requestAnimationFrame(animate);
      group.rotation.y += 0.003;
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
  }, [stockData, sectorData]);

  if (!stockData || !sectorData) return <div style={{ color: 'var(--text-dim)', padding: '12px' }}>AWAITING DATA...</div>;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', bottom: '8px', left: '8px', display: 'flex', flexDirection: 'column', gap: '4px', fontFamily: 'var(--font-terminal)', fontSize: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '8px', height: '8px', backgroundColor: '#ff6900' }} />
          <span style={{ color: 'var(--text-primary)' }}>CURRENT ASSET</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '8px', height: '8px', backgroundColor: '#4fc3f7' }} />
          <span style={{ color: 'var(--text-primary)' }}>SECTOR AVG</span>
        </div>
      </div>
    </div>
  );
};

export default SectorRadar3D;
