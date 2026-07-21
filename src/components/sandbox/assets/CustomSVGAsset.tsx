'use client';
import React, { useEffect, useState } from 'react';

export const CustomSVGAsset: React.FC<any> = ({ assetUrl, metaDataUrl, color, ...props }) => {
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<any>(null);

  useEffect(() => {
    if (assetUrl && assetUrl.endsWith('.svg')) {
      fetch(assetUrl)
        .then(res => res.text())
        .then(data => setSvgContent(data))
        .catch(err => console.error('Failed to load SVG:', err));
    }
    if (metaDataUrl) {
      fetch(metaDataUrl)
        .then(res => res.json())
        .then(data => setMetadata(data))
        .catch(err => console.error('Failed to load Metadata:', err));
    }
  }, [assetUrl, metaDataUrl]);

  const isRaster = assetUrl && (assetUrl.endsWith('.jpg') || assetUrl.endsWith('.png') || assetUrl.endsWith('.webp'));
  const blendMode = metadata?.blendMode || 'normal';

  if (isRaster) {
    return (
      <g style={{ mixBlendMode: blendMode, ...props }}>
        {/* We center the image by default or use metadata origin if specified */}
        <image href={assetUrl} width="100" height="100" x="-50" y="-50" />
      </g>
    );
  }

  if (!svgContent) return null;

  return (
    <g 
      dangerouslySetInnerHTML={{ __html: svgContent }} 
      style={{ fill: color, mixBlendMode: blendMode, ...props }} 
    />
  );
};
