import React, { useEffect, useState } from 'react';

const ProbabilityGauge = ({ probability = 0.5, lower = 0.4, upper = 0.6 }) => {
  const [animatedProb, setAnimatedProb] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();
    
    const animate = (time) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setAnimatedProb(probability * ease);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setAnimatedProb(probability);
      }
    };
    requestAnimationFrame(animate);
  }, [probability]);

  const rotation = animatedProb * 180 - 90;
  
  const getStatusColor = (p) => {
    if (p < 0.4) return 'var(--text-negative)';
    if (p < 0.6) return 'var(--text-warning)';
    return 'var(--text-positive)';
  };
  
  const color = getStatusColor(probability);
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'center' }}>
      <div style={{ position: 'relative', width: '200px', height: '100px', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '200px', height: '200px',
          borderRadius: '50%',
          border: '15px solid var(--bg-secondary)',
          borderBottomColor: 'transparent',
          borderRightColor: 'transparent',
          transform: 'rotate(45deg)',
        }} />
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '200px', height: '200px',
          borderRadius: '50%',
          border: '15px solid transparent',
          borderTopColor: 'var(--text-warning)',
          borderLeftColor: 'var(--text-negative)',
          borderRightColor: 'var(--text-positive)',
          transform: 'rotate(45deg)',
          opacity: 0.3
        }} />
        
        <div style={{
          position: 'absolute', bottom: '0px', width: '100%', textAlign: 'center',
          fontFamily: 'var(--font-terminal)', fontSize: '36px', fontWeight: 'bold',
          color: color
        }}>
          {(animatedProb * 100).toFixed(0)}%
        </div>
        
        <div style={{
          position: 'absolute', bottom: '-4px', left: '96px', width: '8px', height: '90px',
          backgroundColor: 'var(--text-primary)',
          transformOrigin: 'bottom center',
          transform: `rotate(${rotation}deg)`,
          transition: 'transform 0.1s linear',
          zIndex: 10,
          clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)'
        }} />
        <div style={{
          position: 'absolute', bottom: '-8px', left: '92px', width: '16px', height: '16px',
          backgroundColor: 'var(--text-primary)', borderRadius: '50%', zIndex: 11
        }} />
      </div>
      
      <div style={{ marginTop: '16px', fontFamily: 'var(--font-terminal)', color: 'var(--text-secondary)', fontSize: '12px', letterSpacing: '1px' }}>
        BEAT PROBABILITY
      </div>
      
      <div style={{ marginTop: '8px', fontFamily: 'var(--font-data)', color: 'var(--text-primary)', fontSize: '12px' }}>
        CI: [{(lower * 100).toFixed(1)}% <span style={{color: 'var(--text-dim)'}}>——●——</span> {(upper * 100).toFixed(1)}%]
      </div>
    </div>
  );
};
export default ProbabilityGauge;
