'use client';
import { useSandboxStore } from '@/store/sandboxStore';
import styles from './sandbox.module.css';

export default function SandboxTools() {
  const tools = useSandboxStore((state) => state.tools);
  const variables = useSandboxStore((state) => state.variables);
  const setVariable = useSandboxStore((state) => state.setVariable);

  if (tools.length === 0) return null;

  return (
    <div className={styles.toolsContainer}>
      <h3 className={styles.toolsTitle}>Sandbox Tools</h3>
      <div className={styles.toolsList}>
        {tools.map((tool) => {
          const variable = variables[tool.targetVariableId];
          if (!variable) return null;

          if (tool.type === 'SLIDER') {
            return (
              <div key={tool.id} className={styles.toolItem}>
                <div className={styles.toolHeader}>
                  <label>{tool.label}</label>
                  <span>{variable.value.toFixed(1)}</span>
                </div>
                <div className={styles.sliderGroup}>
                  <button 
                    className={styles.stepButton} 
                    onClick={() => setVariable(variable.id, Math.max(variable.min, variable.value - 0.1))}
                    disabled={variable.value <= variable.min}
                  >
                    -
                  </button>
                  <input
                    type="range"
                    min={variable.min}
                    max={variable.max}
                    step={0.1}
                    value={variable.value}
                    onChange={(e) => setVariable(variable.id, parseFloat(e.target.value))}
                    className={styles.slider}
                  />
                  <button 
                    className={styles.stepButton} 
                    onClick={() => setVariable(variable.id, Math.min(variable.max, variable.value + 0.1))}
                    disabled={variable.value >= variable.max}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}
