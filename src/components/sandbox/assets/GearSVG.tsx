import React from 'react';

export interface GearAssetProps {
  color?: string; // Mapped from SVGSandbox obj.baseColor
  totalRadius?: number;
  teethHeight?: number;
  teethWidth?: number; // Ratio of the tooth width relative to its angle slice (0.1 to 0.9)
  numberOfTeeth?: number;
  teethColor?: string;
  gearColor?: string;
  centerColor?: string;
  showLine?: boolean;
  lineColor?: string;
  lineWidth?: number;
  lineLength?: number;
  lineAngle?: number; // in degrees
}

export function GearSVG({ 
  color = '#cccccc',
  totalRadius = 50,
  teethHeight = 10,
  teethWidth = 0.5,
  numberOfTeeth = 12,
  teethColor,
  gearColor,
  centerColor = '#ffffff',
  showLine = false,
  lineColor = '#ef4444',
  lineWidth = 3,
  lineLength = 40,
  lineAngle = 0
}: GearAssetProps) {
  
  const innerRadius = Math.max(0, totalRadius - teethHeight);
  const angleStep = (Math.PI * 2) / numberOfTeeth;
  
  // Calculate physically uniform tooth sizes based on the pitch circle
  const pitchRadius = totalRadius - teethHeight / 2;
  const pitch = (Math.PI * 2 * pitchRadius) / numberOfTeeth;
  
  // For identical tooth and gap sizing, the tooth must be exactly 50% of the pitch at the pitch circle.
  // To make it trapezoidal and mesh perfectly, the top and base must deviate symmetrically from 50%.
  // We use a 10% deviation: Top = 40%, Base = 60%.
  // This means the gap at the base is 40% (100% - 60%), which perfectly fits the 40% top of the meshing gear!
  const w = (pitch * 0.40 / 2) / totalRadius; // Top physical width
  const baseW = (pitch * 0.60 / 2) / innerRadius; // Base physical width

  
  // Procedurally generate the gear path
  let d = "";
  for (let i = 0; i < numberOfTeeth; i++) {
    const theta = i * angleStep; 
    
    const x1 = innerRadius * Math.cos(theta - baseW);
    const y1 = innerRadius * Math.sin(theta - baseW);
    
    const x2 = totalRadius * Math.cos(theta - w);
    const y2 = totalRadius * Math.sin(theta - w);
    
    const x3 = totalRadius * Math.cos(theta + w);
    const y3 = totalRadius * Math.sin(theta + w);
    
    const x4 = innerRadius * Math.cos(theta + baseW);
    const y4 = innerRadius * Math.sin(theta + baseW);
    
    // Draw the arc of the inner circle to connect to this tooth
    // Actually, drawing straight lines between teeth bases is fine for small teeth, 
    // but an arc is better if there's a large gap. For a gear, straight lines are standard.
    if (i === 0) {
      d += `M ${x1} ${y1} `;
    } else {
      // Connect previous tooth base to this tooth base
      d += `L ${x1} ${y1} `;
    }
    
    // Draw the tooth
    d += `L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} `;
  }
  d += "Z";

  // Calculate line ending coordinates based on lineAngle
  const lAngleRad = (lineAngle * Math.PI) / 180;
  // Ensure line length doesn't exceed totalRadius
  const finalLineLength = Math.min(lineLength, totalRadius);
  const lx = finalLineLength * Math.cos(lAngleRad);
  const ly = finalLineLength * Math.sin(lAngleRad);

  return (
    <g>
      {/* Main Gear Body + Teeth */}
      <path 
        d={d} 
        fill={teethColor || gearColor || color} 
        stroke="rgba(0,0,0,0.3)" 
        strokeWidth="1" 
      />
      
      {/* Inner Gear Body (if a separate gear color is specified) */}
      {gearColor && gearColor !== (teethColor || color) && (
        <circle cx="0" cy="0" r={innerRadius - 1} fill={gearColor} />
      )}

      {/* Indicator Line */}
      {showLine && (
        <line 
          x1="0" y1="0" 
          x2={lx} y2={ly} 
          stroke={lineColor} 
          strokeWidth={lineWidth} 
          strokeLinecap="round"
        />
      )}

      {/* Center Hole */}
      <circle cx="0" cy="0" r={totalRadius * 0.2} fill={centerColor} stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
    </g>
  );
}
