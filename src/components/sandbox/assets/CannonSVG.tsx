import React from 'react';

interface AssetProps {
  color?: string;
}

export function CannonSVG({ color = '#333' }: AssetProps) {
  // A cannon barrel where (0,0) is the pivot point at the base of the barrel
  return (
    <g stroke="#000" strokeWidth="2">
      {/* Barrel */}
      <rect x="-10" y="-80" width="20" height="90" rx="5" fill={color} />
      {/* End cap */}
      <rect x="-12" y="-85" width="24" height="10" rx="2" fill="#555" />
      {/* Base/Pivot */}
      <circle cx="0" cy="0" r="15" fill="#222" />
    </g>
  );
}
