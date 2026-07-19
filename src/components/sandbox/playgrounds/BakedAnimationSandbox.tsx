import React from 'react';

export default function BakedAnimationSandbox({ config }: { config: any }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white rounded-lg">
      <div className="text-center">
        <h3 className="text-xl font-bold mb-2">Baked Animation Sandbox</h3>
        <p className="text-gray-400 text-sm max-w-sm">
          This engine is currently being implemented. Video-based baked animations will render here.
        </p>
      </div>
    </div>
  );
}
