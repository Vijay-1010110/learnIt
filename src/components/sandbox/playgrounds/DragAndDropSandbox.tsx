'use client';
import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Scale, Gauge, Ruler, Tag, Play, Box } from 'lucide-react';

interface ToolConfig {
  id: string;
  iconName: string;
  property: string;
  quantity: string;
  top: string;
  left: string;
}

const IconMap: Record<string, React.FC<any>> = {
  'scale': Scale,
  'gauge': Gauge,
  'ruler': Ruler,
  'tag': Tag,
};

export default function DragAndDropSandbox({ config }: { config: any }) {
  const mediaUrl = config.mediaUrl || '';
  const backgroundColor = config.backgroundColor || 'transparent';
  const isVideo = mediaUrl.endsWith('.webm') || mediaUrl.endsWith('.mp4');
  const tools: ToolConfig[] = config.tools || [];
  
  // Track which tools have been successfully dropped
  const [usedTools, setUsedTools] = useState<Set<string>>(new Set());

  const handleDragStart = (e: React.DragEvent, toolId: string) => {
    e.dataTransfer.setData('toolId', toolId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const toolId = e.dataTransfer.getData('toolId');
    if (toolId && !usedTools.has(toolId)) {
      const newUsed = new Set(usedTools);
      newUsed.add(toolId);
      setUsedTools(newUsed);

      // Trigger a small burst of confetti
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#6366f1', '#38bdf8', '#a855f7'],
        disableForReducedMotion: true
      });
    }
  };

  const reset = () => {
    setUsedTools(new Set());
  };

  const isComplete = usedTools.size === tools.length && tools.length > 0;

  return (
    <div 
      style={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: '600px', 
        background: 'transparent',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transform: 'translateZ(0)',
        willChange: 'transform'
      }}
    >
      {/* Top Controls */}
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 30 }}>
        <button onClick={reset} style={{ background: 'rgba(15,23,42,0.8)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}>
          Reset Activity
        </button>
      </div>

      {/* Main Drag Target Area */}
      <div 
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        style={{ 
          flex: 1, 
          position: 'relative',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          opacity: isComplete ? 0.2 : 1,
          background: backgroundColor,
          transition: 'opacity 1s ease-in-out',
          border: '2px dashed rgba(99, 102, 241, 0.2)',
          borderRadius: '16px',
          margin: '0 1rem 1rem 1rem'
        }}
      >
        {mediaUrl ? (
          isVideo ? (
            <video src={mediaUrl} autoPlay loop muted playsInline style={{ width: '80%', height: '80%', objectFit: 'contain', pointerEvents: 'none' }} />
          ) : (
            <img src={mediaUrl} alt="Object" style={{ width: '80%', height: '80%', objectFit: 'contain', pointerEvents: 'none' }} />
          )
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.5 }}>
            <Box size={120} color="#6366f1" />
            <h2 style={{ color: '#818cf8', marginTop: '1rem' }}>Drag Tools Here</h2>
          </div>
        )}

        {/* Revealed Labels HUD */}
        {tools.map(tool => {
          const isRevealed = usedTools.has(tool.id);
          return (
            <div 
              key={`label-${tool.id}`}
              style={{
                position: 'absolute',
                top: tool.top,
                left: tool.left,
                transform: 'translate(-50%, -50%) scale(1.1)',
                background: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                padding: '0.75rem 1.25rem',
                borderRadius: '12px',
                color: 'white',
                fontWeight: '700',
                opacity: isRevealed ? 1 : 0,
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(56, 189, 248, 0.2)',
                pointerEvents: 'none',
                willChange: 'opacity, transform'
              }}
            >
              <span>{tool.property}</span>
              <span style={{ color: '#38bdf8', borderLeft: '2px solid rgba(255,255,255,0.2)', paddingLeft: '0.75rem' }}>
                {tool.quantity}
              </span>
            </div>
          );
        })}
      </div>

      {/* Tool Tray (Bottom) */}
      <div 
        style={{
          padding: '1.5rem',
          background: 'rgba(15, 23, 42, 0.8)',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          minHeight: '120px',
          opacity: isComplete ? 0 : 1,
          transition: 'opacity 0.5s ease',
          pointerEvents: isComplete ? 'none' : 'auto'
        }}
      >
        {!isComplete && tools.map(tool => {
          const isUsed = usedTools.has(tool.id);
          const IconComponent = IconMap[tool.iconName] || Tag;
          
          return (
            <div
              key={`tool-${tool.id}`}
              draggable={!isUsed}
              onDragStart={(e) => handleDragStart(e, tool.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: isUsed ? 'default' : 'grab',
                opacity: isUsed ? 0.2 : 1,
                transform: isUsed ? 'scale(0.9)' : 'scale(1)',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{
                background: 'linear-gradient(135deg, #4f46e5, #3b82f6)',
                padding: '1rem',
                borderRadius: '16px',
                boxShadow: isUsed ? 'none' : '0 4px 12px rgba(59, 130, 246, 0.4)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <IconComponent size={32} color="white" />
              </div>
              <span style={{ color: '#94a3b8', fontSize: '0.875rem', fontWeight: 600 }}>Drag me</span>
            </div>
          );
        })}
      </div>

      {/* Final Takeaway Flowchart */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: isComplete ? 1 : 0,
          pointerEvents: isComplete ? 'auto' : 'none',
          transition: 'opacity 1s ease-in-out',
          zIndex: 40
        }}
      >
        <div style={{
          display: 'flex',
          gap: '1.5rem',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.95)',
          padding: '3rem',
          borderRadius: '24px',
          border: '1px solid rgba(99, 102, 241, 0.4)',
          boxShadow: '0 0 60px rgba(99, 102, 241, 0.3)'
        }}>
          <span style={{ fontSize: '2rem', fontWeight: 800, color: '#f8fafc' }}>[ OBJECT ]</span>
          <Play fill="#64748b" color="#64748b" size={24} />
          <span style={{ fontSize: '2rem', fontWeight: 800, color: '#f8fafc' }}>[ PROPERTY ]</span>
          <Play fill="#64748b" color="#64748b" size={24} />
          <span style={{ fontSize: '2rem', fontWeight: 800, color: '#38bdf8' }}>[ QUANTITY ]</span>
        </div>
      </div>
    </div>
  );
}
