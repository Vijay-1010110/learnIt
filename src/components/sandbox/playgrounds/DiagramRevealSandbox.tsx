'use client';
import React, { useState } from 'react';
import { SVGSandboxConfig } from '@/types/sandbox';

interface DiagramLabel {
  id: string;
  property: string;
  quantity: string;
  top: string;
  left: string;
  targetX: string; // SVG line target (percentage)
  targetY: string; // SVG line target (percentage)
}

export default function DiagramRevealSandbox({ config }: { config: any }) {
  const [step, setStep] = useState(0);
  const labels: DiagramLabel[] = config.labels || [];
  const maxSteps = labels.length * 2 + 1; // Show naked, then prop 1, quant 1, prop 2, quant 2... then final flowchart

  const mediaUrl = config.mediaUrl || '';
  const isWebm = mediaUrl.endsWith('.webm');

  const advance = () => {
    if (step < maxSteps) setStep(step + 1);
  };

  const reset = () => {
    setStep(0);
  };

  const isFinalStep = step === maxSteps;

  return (
    <div 
      style={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: '500px', 
        background: 'transparent',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transform: 'translateZ(0)', // Force hardware acceleration to prevent video lag
        willChange: 'transform'
      }}
    >
      {/* HUD Overlay / Controls */}
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 30 }}>
        <button 
          onClick={advance}
          disabled={isFinalStep}
          style={{
            background: 'var(--primary-color, #6366f1)',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            cursor: isFinalStep ? 'not-allowed' : 'pointer',
            opacity: isFinalStep ? 0.5 : 1,
            fontWeight: 'bold'
          }}
        >
          Next Reveal
        </button>
        <button onClick={reset} style={{ marginLeft: '0.5rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}>
          Reset
        </button>
      </div>

      {/* Main Video Background */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          opacity: isFinalStep ? 0.2 : 1, // Fade out video on final step
          transition: 'opacity 1s ease-in-out'
        }}
      >
        {mediaUrl && (
          <video 
            src={mediaUrl} 
            autoPlay 
            loop 
            muted 
            playsInline 
            style={{ width: '80%', height: '80%', objectFit: 'contain' }}
          />
        )}
      </div>

      {/* Lines Overlay (SVG) */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
        {labels.map((label, idx) => {
          const propVisible = step >= (idx * 2) + 1;
          if (!propVisible || isFinalStep) return null;
          
          return (
            <line 
              key={`line-${label.id}`}
              x1={label.left} 
              y1={label.top} 
              x2={label.targetX} 
              y2={label.targetY} 
              stroke="rgba(255,255,255,0.4)" 
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          );
        })}
      </svg>

      {/* HTML Cards Overlay */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 20 }}>
        {!isFinalStep && labels.map((label, idx) => {
          const propVisible = step >= (idx * 2) + 1;
          const quantVisible = step >= (idx * 2) + 2;

          return (
            <div 
              key={label.id}
              style={{
                position: 'absolute',
                top: label.top,
                left: label.left,
                transform: 'translate(-50%, -50%)',
                background: 'rgba(15, 23, 42, 0.95)', // Solid background instead of expensive blur
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                color: 'white',
                fontWeight: '600',
                opacity: propVisible ? 1 : 0,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                pointerEvents: 'auto',
                willChange: 'opacity, transform' // Optimize animation
              }}
            >
              <span>{label.property}</span>
              {quantVisible && (
                <span style={{ color: '#38bdf8', borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '0.5rem', animation: 'popIn 0.3s ease-out' }}>
                  {label.quantity}
                </span>
              )}
            </div>
          );
        })}

        {/* Final Takeaway Flowchart */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: isFinalStep ? 1 : 0,
            pointerEvents: isFinalStep ? 'auto' : 'none',
            transition: 'opacity 1s ease-in-out'
          }}
        >
          <div style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'center',
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(12px)',
            padding: '2rem',
            borderRadius: '16px',
            border: '1px solid rgba(99, 102, 241, 0.4)',
            boxShadow: '0 0 40px rgba(99, 102, 241, 0.2)'
          }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>[ OBJECT ]</span>
            <span style={{ color: '#64748b' }}>➔</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>[ PROPERTY ]</span>
            <span style={{ color: '#64748b' }}>➔</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#38bdf8' }}>[ QUANTITY ]</span>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.8) translateX(-10px); }
          100% { opacity: 1; transform: scale(1) translateX(0); }
        }
      `}</style>
    </div>
  );
}
