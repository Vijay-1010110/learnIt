import React, { useState, useEffect } from 'react';

interface AssetProps {
  color?: string;
  svgContent?: string;
  url?: string;
  opacity?: number;
  [key: string]: any;
}

export function RawSVGAsset({ color = '#cccccc', svgContent, url, opacity = 1, ...props }: AssetProps) {
  const [fetchedContent, setFetchedContent] = useState<string | null>(null);

  useEffect(() => {
    if (url && !svgContent) {
      fetch(url)
        .then(res => res.text())
        .then(text => setFetchedContent(text))
        .catch(err => console.error("Failed to load SVG from URL", err));
    }
  }, [url, svgContent]);

  const finalContent = svgContent || fetchedContent;

  if (!finalContent) {
    return <rect x="-10" y="-10" width="20" height="20" fill={color} />;
  }
  
  return (
    <g fill={color} opacity={opacity} dangerouslySetInnerHTML={{ __html: finalContent }} />
  );
}
