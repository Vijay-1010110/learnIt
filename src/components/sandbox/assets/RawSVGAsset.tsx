import React from 'react';

interface AssetProps {
  color?: string;
  svgContent?: string;
  [key: string]: any;
}

export function RawSVGAsset({ color = '#cccccc', svgContent, ...props }: AssetProps) {
  if (!svgContent) {
    return <rect x="-10" y="-10" width="20" height="20" fill={color} />;
  }
  
  // Replace {{color}} or similar placeholders if we want to be fancy,
  // but usually users can just use 'currentColor' in their raw SVG and we set it on the <g>
  return (
    <g fill={color} dangerouslySetInnerHTML={{ __html: svgContent }} />
  );
}
