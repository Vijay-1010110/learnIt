'use client';
import React, { useState, useEffect, useRef } from 'react';
import { BakedAnimationConfig } from '@/types/sandbox';
import { CheckCircle2, Info } from 'lucide-react';

export default function BakedAnimationSandbox({ config }: { config: BakedAnimationConfig }) {
  const [foundZones, setFoundZones] = useState<Set<string>>(new Set());
  const [activeToast, setActiveToast] = useState<{ id: string, text: string, isCorrect: boolean } | null>(null);
  const [showWin, setShowWin] = useState(false);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { assetUrl, assetType, playbackOptions, clickZones = [], challengeLogic } = config;

  useEffect(() => {
    if (challengeLogic && foundZones.size >= challengeLogic.requiredCorrectClicks && !showWin) {
      setShowWin(true);
    }
  }, [foundZones, challengeLogic, showWin]);

  const handleZoneClick = (zone: NonNullable<BakedAnimationConfig['clickZones']>[0]) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    if (zone.isCorrect) {
      setFoundZones(prev => {
        const next = new Set(prev);
        next.add(zone.id);
        return next;
      });
    }

    setActiveToast({ id: zone.id, text: zone.feedbackText, isCorrect: zone.isCorrect });
    
    toastTimeoutRef.current = setTimeout(() => {
      setActiveToast(null);
    }, 3000);
  };

  const renderMedia = () => {
    const isVideo = assetType === 'video' || assetType === 'webm';
    
    if (isVideo) {
      return (
        <video 
          src={assetUrl} 
          autoPlay 
          loop={playbackOptions?.loop ?? true} 
          muted 
          playsInline
          controls={playbackOptions?.showControls ?? false}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      );
    }

    // Default for svg/gif
    return (
      <img 
        src={assetUrl} 
        alt="Interactive Scene"
        style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }}
      />
    );
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column', background: 'var(--bg-card)', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
      
      {/* Top Header / Instructions */}
      {challengeLogic && (
        <div style={{ padding: '1rem 1.5rem', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Observation Challenge
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'rgba(99, 102, 241, 0.15)', padding: '0.25rem 0.75rem', borderRadius: '9999px' }}>
            <span style={{ color: '#818cf8', fontWeight: 700 }}>
              {foundZones.size} / {challengeLogic.requiredCorrectClicks}
            </span>
            <span style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>Found</span>
          </div>
        </div>
      )}

      {/* Media & Click Zones Container */}
      <div style={{ flex: 1, position: 'relative', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#000' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {renderMedia()}
          
          {/* Click Zones */}
          {clickZones.map((zone) => {
            const isFound = foundZones.has(zone.id);
            return (
              <div
                key={zone.id}
                onClick={() => handleZoneClick(zone)}
                style={{
                  position: 'absolute',
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  width: `${zone.width}%`,
                  height: `${zone.height}%`,
                  cursor: 'pointer',
                  // Highlight zone if found, otherwise keep invisible (or slightly visible on hover for UX, but spec says invisible)
                  border: isFound ? '2px dashed #10b981' : '2px solid transparent',
                  background: isFound ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  zIndex: 2
                }}
              />
            );
          })}
        </div>

        {/* Win Overlay */}
        {showWin && challengeLogic && (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 50,
            animation: 'fadeIn 0.5s ease'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(16, 185, 129, 0.05))',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              padding: '2rem 3rem',
              borderRadius: '24px',
              textAlign: 'center',
              boxShadow: '0 0 40px rgba(16, 185, 129, 0.2)',
              transform: 'scale(1)',
              animation: 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}>
              <CheckCircle2 size={64} color="#10b981" style={{ margin: '0 auto 1rem auto' }} />
              <h2 style={{ fontSize: '2rem', color: '#10b981', margin: '0 0 1rem 0' }}>Challenge Complete!</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0, maxWidth: '400px' }}>
                {challengeLogic.completionMessage}
              </p>
            </div>
          </div>
        )}

        {/* Toast Feedback */}
        {activeToast && !showWin && (
          <div style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            background: activeToast.isCorrect ? 'rgba(16, 185, 129, 0.9)' : 'rgba(239, 68, 68, 0.9)',
            backdropFilter: 'blur(8px)',
            padding: '0.75rem 1.5rem',
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            color: '#fff',
            fontWeight: 600,
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            zIndex: 40,
            animation: 'slideUp 0.3s ease'
          }}>
            <Info size={18} />
            {activeToast.text}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  );
}
