'use client';
import { useSandboxStore } from '@/store/sandboxStore';
import styles from './sandbox.module.css';
import { useState, useEffect, useRef } from 'react';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import * as math from 'mathjs';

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

  // Watch for _completed variable to unlock progression
  useEffect(() => {
    if (variables['_completed'] && variables['_completed'].value) {
      useSandboxStore.getState().setQuizCompleted(true);
    }
  }, [variables]);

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

  const [processingMap, setProcessingMap] = useState<Record<string, boolean>>({});

  // Group consecutive BUTTON tools together so they render side-by-side
  const renderedToolGroups: any[] = [];
  let currentButtonGroup: any = null;

  tools.forEach((tool: any) => {
    if (tool.type === 'BUTTON') {
      if (!currentButtonGroup) {
        currentButtonGroup = { type: 'BUTTON_GROUP', id: `group-${tool.id}`, buttons: [] };
        renderedToolGroups.push(currentButtonGroup);
      }
      currentButtonGroup.buttons.push(tool);
    } else {
      currentButtonGroup = null;
      renderedToolGroups.push(tool);
    }
  });

  return (
    <div className={styles.toolsContainer}>
      <h3 className={styles.toolsTitle}>Sandbox Tools</h3>
      <div className={styles.toolsList}>
        {renderedToolGroups.map((toolGroup: any) => {
          if (toolGroup.type === 'BUTTON_GROUP') {
            const scope: Record<string, number | boolean> = {};
            Object.entries(variables).forEach(([k, v]) => { scope[k] = v.value as number | boolean; });

            const visibleButtons = toolGroup.buttons.filter((tool: any) => {
              if (!tool.visibleWhen) return true;
              try {
                if (tool.visibleWhen.includes('&&') || tool.visibleWhen.includes('||')) {
                  const keys = Object.keys(scope);
                  const vals = Object.values(scope);
                  const fn = new Function(...keys, `return ${tool.visibleWhen}`);
                  return !!fn(...vals);
                }
                return !!math.evaluate(tool.visibleWhen, { ...scope });
              } catch {
                try {
                  const keys = Object.keys(scope);
                  const vals = Object.values(scope);
                  const fn = new Function(...keys, `return ${tool.visibleWhen}`);
                  return !!fn(...vals);
                } catch {
                  return true;
                }
              }
            });

            if (visibleButtons.length === 0) return null;

            return (
              <div key={toolGroup.id} className={styles.toolItem} style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', alignItems: 'center', margin: '0.25rem 0' }}>
                {visibleButtons.map((tool: any) => {
                  const isProcessing = !!processingMap[tool.id];
                  return (
                    <button 
                      key={tool.id}
                      disabled={isProcessing}
                      onClick={() => {
                        const delay = tool.delayMs ?? (tool.processingExpr ? 1200 : 0);
                        if (tool.processingExpr || delay > 0) {
                          setProcessingMap(prev => ({ ...prev, [tool.id]: true }));
                          if (tool.processingExpr) {
                            evaluateAction(tool.processingExpr);
                          }
                          if (localStorage.getItem('learnit_haptics') !== 'false') {
                            Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
                          }
                          setTimeout(() => {
                            if (tool.actionExpr) evaluateAction(tool.actionExpr);
                            setProcessingMap(prev => ({ ...prev, [tool.id]: false }));
                            if (localStorage.getItem('learnit_haptics') !== 'false') {
                              Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => {});
                            }
                          }, delay || 1200);
                        } else {
                          if (tool.actionExpr) evaluateAction(tool.actionExpr);
                          if (localStorage.getItem('learnit_haptics') !== 'false') {
                            Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
                          }
                        }
                      }}
                      style={{
                        padding: '0.7rem 1.4rem',
                        background: isProcessing ? '#475569' : 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                        color: 'white',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '12px',
                        cursor: isProcessing ? 'wait' : 'pointer',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        letterSpacing: '0.01em',
                        boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                        opacity: isProcessing ? 0.8 : 1,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {isProcessing ? "⚙️ Processing..." : tool.label}
                    </button>
                  );
                })}
              </div>
            );
          }

          const tool = toolGroup;

          // Check visibleWhen condition for individual tools (SLIDER, INPUT, BUTTON, etc.)
          if (tool.visibleWhen) {
            const scope: Record<string, number | boolean> = {};
            Object.entries(variables).forEach(([k, v]) => { scope[k] = v.value as number | boolean; });
            let isVisible = true;
            try {
              if (tool.visibleWhen.includes('&&') || tool.visibleWhen.includes('||')) {
                const keys = Object.keys(scope);
                const vals = Object.values(scope);
                const fn = new Function(...keys, `return ${tool.visibleWhen}`);
                isVisible = !!fn(...vals);
              } else {
                isVisible = !!math.evaluate(tool.visibleWhen, { ...scope });
              }
            } catch {
              try {
                const keys = Object.keys(scope);
                const vals = Object.values(scope);
                const fn = new Function(...keys, `return ${tool.visibleWhen}`);
                isVisible = !!fn(...vals);
              } catch {
                isVisible = true;
              }
            }
            if (!isVisible) return null;
          }

          const variable = tool.targetVariableId ? variables[tool.targetVariableId] : undefined;
          if (!variable) return null;

          if (tool.type === 'SLIDER') {
            const valNum = Number(variable.value);
            const minVal = tool.min ?? variable.min ?? 0;
            const maxVal = tool.max ?? variable.max ?? 10;
            const stepVal = tool.step ?? 0.1;

            const isInt = (stepVal !== undefined && Number.isInteger(stepVal)) || Number.isInteger(valNum);
            const displayVal = isInt ? Math.round(valNum) : valNum.toFixed(1);

            const handleUpdate = (rawVal: number) => {
              const clampedVal = Math.min(maxVal, Math.max(minVal, rawVal));
              if (tool.actionExpr) {
                evaluateAction(tool.actionExpr.replace(/_val/g, clampedVal.toString()));
              } else {
                setVariable(variable.id, clampedVal);
              }
              if (localStorage.getItem('learnit_haptics') !== 'false') {
                Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
              }
            };

            return (
              <div key={tool.id} className={styles.toolItem}>
                <div className={styles.toolHeader}>
                  <span className={styles.toolLabel}>{tool.label}:</span>
                  {!tool.hideValue && <span className={styles.toolValue}>{displayVal}</span>}
                </div>
                <div className={styles.sliderGroup}>
                  <button 
                    className={styles.stepButton} 
                    onClick={() => handleUpdate(valNum - stepVal)}
                    disabled={valNum <= minVal}
                  >
                    -
                  </button>
                  <input
                    type="range"
                    min={minVal}
                    max={maxVal}
                    step={stepVal}
                    value={valNum}
                    onChange={(e) => handleUpdate(parseFloat(e.target.value))}
                    onInput={(e) => handleUpdate(parseFloat((e.target as HTMLInputElement).value))}
                    className={styles.slider}
                  />
                  <button 
                    className={styles.stepButton} 
                    onClick={() => handleUpdate(valNum + stepVal)}
                    disabled={valNum >= maxVal}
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
                  type={tool.isNumeric ? "number" : "text"}
                  inputMode={tool.isNumeric ? "decimal" : undefined}
                  pattern={tool.isNumeric ? "[0-9]*" : undefined}
                  value={String(variable.value)}
                  onChange={(e) => {
                    if (tool.isNumeric) {
                      // Prevent non-numeric entry updates
                      const val = parseFloat(e.target.value);
                      setVariable(variable.id, isNaN(val) ? '' : val);
                    } else {
                      setVariable(variable.id, e.target.value);
                    }
                  }}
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
