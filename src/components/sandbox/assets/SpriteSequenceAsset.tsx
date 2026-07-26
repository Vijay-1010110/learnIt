'use client';
import React, { useEffect, useState } from 'react';

export const SpriteSequenceAsset: React.FC<any> = ({ assetUrl, metaDataUrl, frame, opacity, color, ...props }) => {
  const [spriteUrl, setSpriteUrl] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<any>(null);

  useEffect(() => {
    if (assetUrl) {
      setSpriteUrl(assetUrl);
    }
    if (metaDataUrl) {
      // Add cache-busting to ensure we always get the latest JSON grid layout
      const noCacheUrl = `${metaDataUrl}?v=${Date.now()}`;
      fetch(noCacheUrl)
        .then(res => res.json())
        .then(data => setMetadata(data))
        .catch(err => console.error('Failed to load Sprite Metadata:', err));
    }
  }, [assetUrl, metaDataUrl]);

  if (!spriteUrl || !metadata) return null;

  // Expected metadata format for a sprite sheet:
  // {
  //   frameWidth: 100,
  //   frameHeight: 100,
  //   totalFrames: 10,
  //   columns: 5
  // }

  const currentFrame = Math.max(0, Math.min(Math.floor(frame || 0), (metadata.totalFrames || metadata.frameCount || 1) - 1));
  const cols = metadata.columns || metadata.layout?.columns || 1;
  const col = currentFrame % cols;
  const row = Math.floor(currentFrame / cols);

  const fw = metadata.frameWidth || 100;
  const fh = metadata.frameHeight || 100;
  const total = metadata.totalFrames || metadata.frameCount || 1;
  const safeId = assetUrl ? assetUrl.replace(/[^a-zA-Z0-9]/g, '-') : 'sprite';

  const currentFrameObj = metadata.frames?.find((f: any) => f.id === currentFrame);
  let anchorX = fw / 2;
  let anchorY = fh / 2;

  if (currentFrameObj) {
    // If the frame has a baseAnchor or flameAnchor, convert from sprite-sheet space to local space
    const anchor = currentFrameObj.baseAnchor || currentFrameObj.flameAnchor;
    if (anchor) {
      anchorX = anchor.x - (col * fw);
      anchorY = anchor.y - (row * fh);
    }
  }

  return (
    <g style={{ opacity: opacity ?? 1, mixBlendMode: metadata.blendMode || 'normal', ...props }}>
      {/* Shift so the anchor point lies exactly at (0, 0) */}
      <g transform={`translate(${-anchorX}, ${-anchorY})`}>
        <defs>
          <clipPath id={`clip-${safeId}`}>
            <rect x="0" y="0" width={fw} height={fh} />
          </clipPath>
        </defs>
        <g clipPath={`url(#clip-${safeId})`}>
          <image 
            href={spriteUrl} 
            x={-(col * fw)} 
            y={-(row * fh)} 
            width={fw * cols}
            height={fh * Math.ceil(total / cols)}
          />
        </g>
      </g>
    </g>
  );
};
