import React from 'react';

interface AssetProps {
  color?: string;
  opacity?: number;
}

export function BallSVG({ color = '#ff0000', opacity = 1 }: AssetProps) {
  return (
    <g stroke="#000" strokeWidth="2" opacity={opacity}>
      <circle cx="0" cy="0" r="20" fill={color} />
      {/* Little highlight to make it look spherical */}
      <circle cx="-5" cy="-5" r="5" fill="#fff" opacity="0.4" stroke="none" />
    </g>
  );
}
