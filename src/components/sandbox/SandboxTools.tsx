'use client';
import { useSandboxStore } from '@/store/sandboxStore';
import styles from './sandbox.module.css';
import { useState, useEffect, useRef } from 'react';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

export default function SandboxTools() {
  const tools = useSandboxStore((state) => state.tools);
  const variables = useSandboxStore((state) => state.variables);
  const setVariable = useSandboxStore((state) => state.setVariable);
  const evaluateAction = useSandboxStore((state) => state.evaluateAction);

  // Animation Loop State
  const [playing, setPlaying] = useState<Record<string, boolean>>(() => {
    const initialState: Record<string, boolean> = {};
    tools.forEach(t => {
      if (t.type === 'PLAYBACK' && (t as any).autoPlay) {
        initialState[t.id] = true;
      }
    });
    return initialState;
  });
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Sync autoPlay if tools array updates asynchronously after component mount
  useEffect(() => {
    setPlaying(prev => {
      const next = { ...prev };
      let changed = false;
      tools.forEach(t => {
        if (t.type === 'PLAYBACK' && (t as any).autoPlay && next[t.id] === undefined) {
          next[t.id] = true;
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [tools]);

  useEffect(() => {
    const activeTools = tools.filter(t => t.type === 'PLAYBACK' && playing[t.id]);
    
    if (activeTools.length === 0) {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    const animate = (time: number) => {
      if (lastTimeRef.current === 0) lastTimeRef.current = time;
      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;
      
      const currentVariables = useSandboxStore.getState().variables;
      const setVar = useSandboxStore.getState().setVariable;
      const updates: Record<string, number> = {};
      
      activeTools.forEach(tool => {
         if (!tool.targetVariableId) return;
         const v = currentVariables[tool.targetVariableId];
         if (v) {
            // tool.speed is historically "units per 50ms" (20fps). 
            // So units per second = tool.speed * 20
            const speedPerSecond = (tool.speed || 0.1) * 20;
            const deltaVal = speedPerSecond * (deltaTime / 1000);
            
            let nextVal = Number(v.value) + deltaVal;
            if (v.max !== undefined && nextVal >= v.max) nextVal = v.min !== undefined ? v.min : 0; // Loop back
            updates[tool.targetVariableId] = nextVal;
         }
      });

      Object.entries(updates).forEach(([id, val]) => setVar(id, val));
      
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [playing, tools]);

  const togglePlay = (toolId: string) => {
    setPlaying(prev => ({ ...prev, [toolId]: !prev[toolId] }));
  };

  const visibleTools = tools.filter((t: any) => !t.hidden);
  if (visibleTools.length === 0) return null;

  return (
    <div className={styles.toolsContainer}>
      <h3 className={styles.toolsTitle}>Sandbox Tools</h3>
      <div className={styles.toolsList}>
        {visibleTools.map((tool) => {
          if (tool.type === 'BUTTON') {
            return (
              <div key={tool.id} className={styles.toolItem} style={{ display: 'flex', justifyContent: 'center' }}>
                <button 
                  onClick={() => { if (tool.actionExpr) evaluateAction(tool.actionExpr); }}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    background: 'var(--primary-color)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  {tool.label}
                </button>
              </div>
            );
          }

          const variable = tool.targetVariableId ? variables[tool.targetVariableId] : undefined;
          if (!variable) return null;

          if (tool.type === 'SLIDER') {
            return (
              <div key={tool.id} className={styles.toolItem}>
                <div className={styles.toolHeader}>
                  <label>{tool.label}</label>
                  <span>{Number(variable.value).toFixed(1)}</span>
                </div>
                <div className={styles.sliderGroup}>
                  <button 
                    className={styles.stepButton} 
                    onClick={() => {
                      setVariable(variable.id, Math.max(variable.min ?? -Infinity, (variable.value as number) - 0.1));
                      if (localStorage.getItem('learnit_haptics') !== 'false') {
                        Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
                      }
                    }}
                    disabled={(variable.value as number) <= (variable.min ?? -Infinity)}
                  >
                    -
                  </button>
                  <input
                    type="range"
                    min={variable.min ?? 0}
                    max={variable.max ?? 10}
                    step={0.1}
                    value={variable.value as number}
                    onChange={(e) => {
                      setVariable(variable.id, parseFloat(e.target.value));
                      if (localStorage.getItem('learnit_haptics') !== 'false') {
                        Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
                      }
                    }}
                    className={styles.slider}
                  />
                  <button 
                    className={styles.stepButton} 
                    onClick={() => {
                      setVariable(variable.id, Math.min(variable.max ?? Infinity, (variable.value as number) + 0.1));
                      if (localStorage.getItem('learnit_haptics') !== 'false') {
                        Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
                      }
                    }}
                    disabled={(variable.value as number) >= (variable.max ?? Infinity)}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          }

          if (tool.type === 'PLAYBACK') {
            const isPlaying = playing[tool.id];
            return (
              <div key={tool.id} className={styles.toolItem} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className={styles.toolHeader} style={{ marginBottom: 0 }}>
                  <label>{tool.label} ({(variable.value as number).toFixed(1)})</label>
                </div>
                <button 
                  onClick={() => togglePlay(tool.id)}
                  style={{ 
                    padding: '0.5rem 1rem', 
                    background: isPlaying ? '#ef4444' : 'var(--primary-color)', 
                    color: '#fff', 
                    border: 'none', 
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: 500
                  }}
                >
                  {isPlaying ? '⏸ Pause' : '▶ Play'}
                </button>
              </div>
            );
          }

          if (tool.type === 'TOGGLE') {
            return (
              <div key={tool.id} className={styles.toolItem} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className={styles.toolHeader} style={{ marginBottom: 0 }}>
                  <label>{tool.label}</label>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    checked={!!variable.value} 
                    onChange={(e) => setVariable(variable.id, e.target.checked)}
                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                  />
                </label>
              </div>
            );
          }

          if (tool.type === 'TEXT_INPUT') {
            return (
              <div key={tool.id} className={styles.toolItem}>
                <div className={styles.toolHeader}>
                  <label>{tool.label}</label>
                </div>
                <input
                  type="text"
                  value={String(variable.value)}
                  onChange={(e) => setVariable(variable.id, e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '4px',
                    border: '1px solid #ccc',
                    fontFamily: 'monospace',
                    fontSize: '1rem'
                  }}
                />
              </div>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
