'use client';
import React, { useEffect, useState } from 'react';

export const CustomSVGAsset: React.FC<any> = ({ assetUrl, metaDataUrl, color, svgPath, ...props }) => {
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
  const blendMode = metadata?.blendMode || props.blendMode || 'normal';

  if (isRaster) {
    return (
      <g style={{ mixBlendMode: blendMode, ...props }}>
        {/* We center the image by default or use metadata origin if specified */}
        <image href={assetUrl} width="100" height="100" x="-50" y="-50" />
      </g>
    );
  }

  // If a raw SVG path string is provided directly via JSON, render it
  if (svgPath) {
    return (
      <g style={{ fill: color, mixBlendMode: blendMode, ...props }}>
        <path d={svgPath} />
      </g>
    );
  }

  if (!svgContent) return null;

  // Strip the <svg> wrapper to prevent nested viewports which break coordinate spaces and pivots
  let innerHtml = svgContent;
  const match = innerHtml.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
  if (match) {
    innerHtml = match[1];
  }

  return (
    <g 
      dangerouslySetInnerHTML={{ __html: innerHtml }} 
      style={{ fill: color, mixBlendMode: blendMode, ...props }} 
    />
  );
};
