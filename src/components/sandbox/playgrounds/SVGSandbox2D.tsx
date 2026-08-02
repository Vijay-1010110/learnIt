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
  const getBindingValue = (expr: string, fallback: number = 0) => {
    try {
      const scope: any = {};
      Object.values(variables).forEach(v => scope[v.id] = Number(v.value));
      return math.evaluate(expr, scope);
    } catch (e) {
      return fallback;
    }
  };

  const viewBox = config.viewBox || "0 0 500 500";
  
  // Destructure for responsive layout if available
  const flexStr = config.layout?.width === '100%' ? '1 1 100%' : '1 1 50%';

  return (
    <div className="svg-sandbox-container" style={{ flex: flexStr, minHeight: '300px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
      <svg width="100%" height="auto" viewBox={viewBox} preserveAspectRatio="xMidYMin meet" style={{ overflow: 'visible' }}>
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

          obj.bindings?.forEach((binding) => {
            const val = getBindingValue(binding.expression);
            switch (binding.property) {
              case 'x': x += val; break;
              case 'y': y += val; break;
              case 'scale': scale *= val; break;
              case 'rotation': rotation += val; break;
              case 'frame': frame += val; break;
              case 'opacity': opacity = val; break;
              case 'strokeDashoffset': strokeDashoffset = val; break;
              case 'color': 
                // Advanced color math could go here, but for now we'll stick to transforms
                break;
            }
          });

          // Allow the JSON to define a pivot point for rotation (e.g., center of a wheel)
          const pivotX = obj.customProps?.cx ?? 0;
          const pivotY = obj.customProps?.cy ?? 0;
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
                {...(obj.customProps || {})} 
              />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

