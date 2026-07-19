import React from 'react';

interface AssetProps {
  color?: string;
}

export function RocketSVG({ color = '#e74c3c' }: AssetProps) {
  return (
    <g stroke="#000" strokeWidth="2">
      {/* Body */}
      <path d="M -15 20 L -15 -20 Q 0 -50 15 -20 L 15 20 Z" fill="#ecf0f1" />
      {/* Nose cone */}
      <path d="M -15 -20 Q 0 -50 15 -20 Z" fill={color} />
      {/* Left Fin */}
      <path d="M -15 0 L -30 25 L -15 25 Z" fill={color} />
      {/* Right Fin */}
      <path d="M 15 0 L 30 25 L 15 25 Z" fill={color} />
      {/* Engine Exhaust */}
      <rect x="-8" y="20" width="16" height="10" fill="#7f8c8d" />
      {/* Flame */}
      <path d="M -5 30 L 0 50 L 5 30 Z" fill="#f1c40f" stroke="none" />
    </g>
  );
}
