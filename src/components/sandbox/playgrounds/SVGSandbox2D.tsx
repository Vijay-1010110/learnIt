'use client';
import React, { useMemo } from 'react';
import * as math from 'mathjs';
import { useSandboxStore } from '@/store/sandboxStore';
import { SVGSandboxConfig } from '@/types/sandbox';
import { useEffect } from 'react';

import { GearSVG } from '../assets/GearSVG';
import { CannonSVG } from '../assets/CannonSVG';
import { BallSVG } from '../assets/BallSVG';
import { RocketSVG } from '../assets/RocketSVG';
import { RawSVGAsset } from '../assets/RawSVGAsset';
import { CustomSVGAsset } from '../assets/CustomSVGAsset';
import { SpriteSequenceAsset } from '../assets/SpriteSequenceAsset';
import { FractionSVG } from '../assets/FractionSVG';
import { TextInputAsset } from '../assets/TextInputAsset';

const AssetMap: Record<string, React.FC<any>> = {
  gear: GearSVG,
  cannon: CannonSVG,
  ball: BallSVG,
  rocket: RocketSVG,
  raw_svg: RawSVGAsset,
  custom: RawSVGAsset,
  custom_svg: CustomSVGAsset,
  sprite_sequence: SpriteSequenceAsset,
  fraction: FractionSVG,
  text_input: TextInputAsset,
};

export default function SVGSandbox2D({ config }: { config: SVGSandboxConfig }) {
  // Read state from the store
  const variables = useSandboxStore((state) => state.variables);
  const setQuizCompleted = useSandboxStore((state) => state.setQuizCompleted);

  useEffect(() => {
    if (config.requireCompletion) {
      const textInputs = config.objects?.filter(obj => obj.assetType === 'text_input') || [];
      if (textInputs.length > 0) {
        let allCorrect = true;
        let anySubmitted = false;
        
        textInputs.forEach(input => {
          const vId = input.customProps?.targetVariableId;
          const sId = input.customProps?.submitVariableId;
          const cVal = input.customProps?.correctValue;
          
          if (sId) {
             const sVar = variables[sId];
             if (sVar?.value === 1 || sVar?.value === true) anySubmitted = true;
          }
          if (vId) {
             const vVar = variables[vId];
             if (String(vVar?.value) !== String(cVal)) {
                allCorrect = false;
             }
          }
        });
        
        if (anySubmitted && allCorrect) {
          setQuizCompleted(true);
        }
      }
    }
  }, [variables, config, setQuizCompleted]);

  // Compile math expressions for bindings based on variables
  const getBindingValue = (expr: string, fallback: any = 0) => {
    const scope: any = {};
    Object.values(variables).forEach(v => scope[v.id] = v.value);

    try {
      if (expr.includes("'") || expr.includes('"') || expr.includes('`') || expr.includes('&&') || expr.includes('||')) {
        const keys = Object.keys(scope);
        const vals = Object.values(scope);
        const fn = new Function(...keys, `return ${expr}`);
        return fn(...vals);
      }
      return math.evaluate(expr, scope);
    } catch (e) {
      try {
        const keys = Object.keys(scope);
        const vals = Object.values(scope);
        const fn = new Function(...keys, `return ${expr}`);
        return fn(...vals);
      } catch {
        return fallback;
      }
    }
  };

  const viewBox = config.viewBox || "0 0 500 500";
  
  // Destructure for responsive layout if available
  const flexStr = config.layout?.width === '100%' ? '1 1 100%' : '1 1 50%';

  return (
    <div className="svg-sandbox-container" style={{ flex: flexStr, minHeight: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '0.25rem 0' }}>
      <svg width="100%" height="auto" viewBox={viewBox} preserveAspectRatio="xMidYMin meet" style={{ overflow: 'hidden', borderRadius: '8px', padding: '12px 6px 6px 6px', boxSizing: 'border-box' }}>
        {config.objects?.map((obj) => {
          const AssetComponent = AssetMap[obj.assetType];
          if (!AssetComponent) return null;

          // Calculate dynamic bound properties
          let x = obj.baseX ?? 0;
          let y = obj.baseY ?? 0;
          let scale = obj.baseScale ?? 1;
          let rotation = 0;
          let color = obj.baseColor ?? '#000';
          let frame = 0;
          let opacity = 1;
          let strokeDashoffset = 0;
          let customProps = { ...(obj.customProps || {}) };

          obj.bindings?.forEach((binding) => {
            const val = getBindingValue(binding.expression, binding.property.startsWith('customProps.') ? '' : 0);
            
            if (binding.property.startsWith('customProps.')) {
              const propName = binding.property.split('.')[1];
              customProps[propName] = val;
              return;
            }

            switch (binding.property as string) {
              case 'baseX': x = Number(val); break;
              case 'baseY': y = Number(val); break;
              case 'x': x += Number(val); break;
              case 'y': y += Number(val); break;
              case 'scale': scale *= Number(val); break;
              case 'rotation': rotation += Number(val); break;
              case 'frame': frame += Number(val); break;
              case 'opacity': opacity = Number(val); break;
              case 'strokeDashoffset': strokeDashoffset = Number(val); break;
              case 'color': 
                // Advanced color math could go here, but for now we'll stick to transforms
                break;
            }
          });

          // Allow the JSON to define a pivot point for rotation (e.g., center of a wheel)
          const pivotX = customProps.cx ?? 0;
          const pivotY = customProps.cy ?? 0;
          const transformOrigin = `${pivotX}px ${pivotY}px`;

          return (
            <g 
              key={obj.id} 
              transform={`translate(${x}, ${y}) scale(${scale})`}
              style={{ transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              <g
                transform={`translate(${pivotX}, ${pivotY}) rotate(${rotation}) translate(-${pivotX}, -${pivotY})`}
              >
              <AssetComponent 
                color={color} 
                frame={frame} 
                opacity={opacity}
                strokeDashoffset={strokeDashoffset}
                assetUrl={obj.assetUrl}
                metaDataUrl={obj.metaDataUrl}
                {...customProps} 
              />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

