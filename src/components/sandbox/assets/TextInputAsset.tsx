import React from 'react';
import { useSandboxStore } from '@/store/sandboxStore';

export const TextInputAsset: React.FC<any> = ({ targetVariableId, submitVariableId, correctValue, width = 60, height = 40, fontSize = 20, isNumeric = true }) => {
  const variable = useSandboxStore(state => targetVariableId ? state.variables[targetVariableId] : undefined);
  const submitVar = useSandboxStore(state => submitVariableId ? state.variables[submitVariableId] : undefined);
  const setVariable = useSandboxStore(state => state.setVariable);

  if (!variable) return null;

  const isSubmitted = submitVar?.value === 1 || submitVar?.value === true;
  const isCorrect = String(variable.value) === String(correctValue);

  let textColor = 'var(--text-primary)';
  let bgColor = 'transparent';
  let displayValue = variable.value === '' ? '' : String(variable.value);
  let showCorrectAnswer = false;

  if (isSubmitted && correctValue !== undefined) {
    if (isCorrect) {
      textColor = '#22c55e'; // green
      bgColor = 'rgba(34, 197, 94, 0.1)';
    } else {
      textColor = '#ef4444'; // red
      bgColor = 'rgba(239, 68, 68, 0.1)';
      showCorrectAnswer = true;
    }
  }

  return (
    <foreignObject width={width} height={height} overflow="visible" style={{ pointerEvents: 'auto' }}>
      <style>{`
        .hide-spinners::-webkit-inner-spin-button,
        .hide-spinners::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .hide-spinners {
          -moz-appearance: textfield;
        }
      `}</style>
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <input
          type={isNumeric ? "number" : "text"}
          inputMode={isNumeric ? "decimal" : undefined}
          pattern={isNumeric ? "[0-9]*" : undefined}
          value={displayValue}
          placeholder="?"
          disabled={isSubmitted}
          className="hide-spinners"
          onChange={(e) => {
            if (isNumeric) {
              // Allow empty string to clear the input
              if (e.target.value === '') {
                  setVariable(variable.id, '');
              } else {
                  const val = parseFloat(e.target.value);
                  setVariable(variable.id, isNaN(val) ? '' : val);
              }
            } else {
              setVariable(variable.id, e.target.value);
            }
          }}
          style={{
            width: '100%',
            height: '100%',
            fontSize: `${fontSize}px`,
            textAlign: 'center',
            border: 'none', // Removed border
            background: bgColor, // Transparent by default
            color: textColor,
            boxSizing: 'border-box',
            outline: 'none',
            fontWeight: 'bold',
            borderRadius: '4px',
            transition: 'all 0.2s'
          }}
        />
        {showCorrectAnswer && (
          <div style={{ 
            position: 'absolute', 
            top: '-20px', 
            left: '50%', 
            transform: 'translateX(-50%)', 
            color: '#22c55e', 
            fontSize: '14px', 
            fontWeight: 'bold', 
            whiteSpace: 'nowrap',
            textShadow: '0 1px 2px rgba(0,0,0,0.5)'
          }}>
            {correctValue}
          </div>
        )}
      </div>
    </foreignObject>
  );
};
