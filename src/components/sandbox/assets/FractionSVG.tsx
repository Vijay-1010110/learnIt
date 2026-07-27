import React from 'react';

export interface FractionSVGProps {
  x: number;
  y: number;
  scale?: number;
  numerator: string | number;
  denominator: string | number;
  color?: string;
}

export function FractionSVG({ x, y, scale = 1, numerator, denominator, color = "#f8fafc" }: FractionSVGProps) {
  // Base sizing at scale=1 corresponds roughly to a font-size of 24
  const fontSize = 24;
  const yTop = Math.round(-fontSize * 0.2);
  const lineY = 0;
  const yBot = Math.round(fontSize * 0.9);
  const lineWidth = Math.round(fontSize * 0.6);
  const strokeWidth = 2;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <text
        x="0"
        y={yTop}
        fontFamily="monospace"
        fontWeight="bold"
        fontSize={fontSize}
        fill={color}
        textAnchor="middle"
      >
        {numerator}
      </text>
      <line
        x1={-lineWidth}
        y1={lineY}
        x2={lineWidth}
        y2={lineY}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <text
        x="0"
        y={yBot}
        fontFamily="monospace"
        fontWeight="bold"
        fontSize={fontSize}
        fill={color}
        textAnchor="middle"
      >
        {denominator}
      </text>
    </g>
  );
}
