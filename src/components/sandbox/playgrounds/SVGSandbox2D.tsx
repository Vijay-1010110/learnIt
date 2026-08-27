'use client';
import React, { useMemo, useRef, useState, useCallback, useEffect } from 'react';
import * as math from 'mathjs';
import { useSandboxStore } from '@/store/sandboxStore';
import { SVGSandboxConfig } from '@/types/sandbox';

import { GearSVG } from '../assets/GearSVG';
import { CannonSVG } from '../assets/CannonSVG';
import { BallSVG } from '../assets/BallSVG';
import { RocketSVG } from '../assets/RocketSVG';
import { RawSVGAsset } from '../assets/RawSVGAsset';
import { CustomSVGAsset } from '../assets/CustomSVGAsset';
import { SpriteSequenceAsset } from '../assets/SpriteSequenceAsset';
import { FractionSVG } from '../assets/FractionSVG';
import { TextInputAsset } from '../assets/TextInputAsset';
import { MathLatexAsset } from '../assets/MathLatexAsset';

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
  math_latex: MathLatexAsset,
  latex: MathLatexAsset,
  math: MathLatexAsset,
};

const DEFAULT_SNAP_POINTS = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];

export default function SVGSandbox2D({ config }: { config: SVGSandboxConfig }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const lastSnappedRef = useRef<number | null>(null);

  // Read state from the store
  const variables = useSandboxStore((state) => state.variables);
  const setVariable = useSandboxStore((state) => state.setVariable);
  const setQuizCompleted = useSandboxStore((state) => state.setQuizCompleted);

  // Find target variable for angle rotation (e.g. 'theta', 'angle', 'deg')
  const angleVarId = useMemo(() => {
    const found = config.variables?.find(v => 
      v.id === 'theta' || v.id === 'angle' || v.id === 'deg' || v.id.includes('theta') || v.id.includes('angle')
    );
    return found ? found.id : config.variables?.[0]?.id || 'theta';
  }, [config.variables]);

  const snapPoints = useMemo(() => {
    const v = config.variables?.find(v => v.id === angleVarId);
    return v?.snapPoints || DEFAULT_SNAP_POINTS;
  }, [config.variables, angleVarId]);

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

  // Screen coordinate to SVG coordinate conversion
  const getSVGCoordinates = useCallback((clientX: number, clientY: number) => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const svgPt = pt.matrixTransform(ctm.inverse());
    return { x: svgPt.x, y: svgPt.y };
  }, []);

  // Handle pointer down on draggable points or canvas
  const handlePointerDown = (e: React.PointerEvent, objId?: string, targetVar?: string, cxVal?: number, cyVal?: number) => {
    e.preventDefault();
    setIsDragging(true);
    setActiveDragId(objId || 'canvas_drag');
    try {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    } catch {}
    handlePointerMove(e, cxVal, cyVal, targetVar);
  };

  // Handle pointer move during drag
  const handlePointerMove = (e: React.PointerEvent, customCx?: number, customCy?: number, targetVarOverride?: string) => {
    if (!isDragging && e.type === 'pointermove' && activeDragId === null) return;
    
    const { x: svgX, y: svgY } = getSVGCoordinates(e.clientX, e.clientY);
    
    // Default rotation center (cx, cy) - default 250, 250 or object customProps
    const cx = customCx ?? 250;
    const cy = customCy ?? 250;

    const dx = svgX - cx;
    const dy = svgY - cy;

    // Angle calculation: SVG Y increases downwards, so -dy points up
    let rad = Math.atan2(-dy, dx);
    let deg = Math.round(rad * (180 / Math.PI));
    if (deg < 0) deg += 360;

    // Apply magnetic snapping
    let finalDeg = deg;
    let isSnapped = false;
    for (const snap of snapPoints) {
      if (Math.abs(deg - snap) <= 4.5 || Math.abs(deg - (snap + 360)) <= 4.5) {
        finalDeg = snap % 360;
        isSnapped = true;
        break;
      }
    }

    // Trigger haptic feedback on new snap point
    if (isSnapped && lastSnappedRef.current !== finalDeg) {
      lastSnappedRef.current = finalDeg;
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(10);
      }
    } else if (!isSnapped) {
      lastSnappedRef.current = null;
    }

    // Update target variable in sandbox store
    const targetVar = targetVarOverride || angleVarId;
    if (variables[targetVar]) {
      setVariable(targetVar, finalDeg);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    setActiveDragId(null);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const viewBox = config.viewBox || "0 0 500 500";
  const flexStr = config.layout?.width === '100%' ? '1 1 100%' : '1 1 50%';

  return (
    <div className="svg-sandbox-container" style={{ flex: flexStr, minHeight: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', userSelect: 'none', touchAction: 'none' }}>
      <svg 
        ref={svgRef}
        width="100%" 
        height="auto" 
        viewBox={viewBox} 
        preserveAspectRatio="xMidYMin meet" 
        style={{ overflow: 'hidden', borderRadius: '8px', cursor: isDragging ? 'grabbing' : 'default' }}
        onPointerMove={(e) => { if (isDragging) handlePointerMove(e); }}
        onPointerUp={handlePointerUp}
      >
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
              case 'color': break;
            }
          });

          const pivotX = customProps.cx ?? 0;
          const pivotY = customProps.cy ?? 0;
          
          const isDraggable = customProps.draggable || customProps.targetVariableId || obj.id.includes('point') || obj.id.includes('handle') || obj.id.includes('vector') || obj.id.includes('dot') || obj.id.includes('arm');
          const targetVar = customProps.targetVariableId || angleVarId;

          return (
            <g 
              key={obj.id} 
              transform={`translate(${x}, ${y}) scale(${scale})`}
              style={{ transition: isDragging ? 'none' : 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              <g
                transform={`translate(${pivotX}, ${pivotY}) rotate(${rotation}) translate(-${pivotX}, -${pivotY})`}
                style={{ cursor: isDraggable ? (isDragging ? 'grabbing' : 'grab') : 'inherit' }}
                onPointerDown={isDraggable ? (e) => handlePointerDown(e, obj.id, targetVar, pivotX || 250, pivotY || 250) : undefined}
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
              {/* Pulse / Touch cue for interactive draggable handles */}
              {isDraggable && (
                <circle 
                  cx={pivotX || 0} 
                  cy={pivotY || 0} 
                  r="14" 
                  fill="none" 
                  stroke="#38bdf8" 
                  strokeWidth="2" 
                  opacity="0.6"
                  style={{ pointerEvents: 'none' }}
                />
              )}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}


