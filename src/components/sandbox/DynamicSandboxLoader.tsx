'use client';
import { useEffect } from 'react';
import { useSandboxStore } from '@/store/sandboxStore';
import dynamic from 'next/dynamic';

// We use next/dynamic to completely remove these heavy libraries from the main bundle.
// They are ONLY downloaded by the browser if the specific level requires them.
// We add a loading skeleton so the user can read the theory immediately while the engine boots.
const EngineLoader = () => (
  <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--text-secondary)' }}>
    <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid var(--text-secondary)', borderTopColor: 'var(--accent-blue)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
    <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Booting Sandbox Engine...</p>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

const MathGraph2D = dynamic(() => import('@/components/sandbox/playgrounds/MathGraph2D'), { ssr: false, loading: EngineLoader });
const PhysicsGraph3D = dynamic(() => import('@/components/sandbox/playgrounds/PhysicsGraph3D'), { ssr: false, loading: EngineLoader });
const SandboxTools = dynamic(() => import('@/components/sandbox/SandboxTools'), { ssr: false });

export default function DynamicSandboxLoader({ configJson }: { configJson: string }) {
  const loadConfig = useSandboxStore((state) => state.loadConfig);
  
  useEffect(() => {
    try {
      const parsedConfig = JSON.parse(configJson);
      loadConfig(
        parsedConfig.variables || [], 
        parsedConfig.tools || [],
        parsedConfig.functions || [],
        parsedConfig.regions || [],
        parsedConfig.points || [],
        parsedConfig.domain || [-10, 10],
        parsedConfig.showGrid || false,
        parsedConfig.transformMatrix
      );
    } catch (e) {
      console.error("Failed to parse sandbox config:", e);
    }
  }, [configJson, loadConfig]);

  let config: any;
  try {
    config = JSON.parse(configJson);
  } catch {
    return <div>Error loading level configuration.</div>;
  }

  const engineType = config.playgroundType || '2D_MATH';
  const graphType = config.graphType || 'SINE';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--text-secondary)' }}>
        <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>Interactive Sandbox Engine</h3>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Engine: {engineType}</p>
      </div>
      
      {/* Conditionally render the correct engine based on the database config */}
      {engineType === '2D_MATH' && <MathGraph2D graphType={graphType} />}
      {engineType === '3D_PHYSICS' && <PhysicsGraph3D />}
      
      <SandboxTools />
    </div>
  );
}
