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
const QuizEngine = dynamic(() => import('@/components/sandbox/playgrounds/QuizEngine'), { ssr: false, loading: EngineLoader });
const ExpressionSandbox = dynamic(() => import('@/components/sandbox/playgrounds/ExpressionSandbox'), { ssr: false, loading: EngineLoader });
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
        (parsedConfig.points || []) as any,
        parsedConfig.domain || [-10, 10],
        parsedConfig.showGrid || false,
        parsedConfig.transformMatrix as any,
        parsedConfig.highlights || [],
        parsedConfig.texts || [],
        parsedConfig.layout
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
  const layout = config.layout || {};

  // 1) If it's a QUIZ, it overrides the graphing engines and renders the Quiz Engine directly
  if (config.playgroundType === 'QUIZ') {
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
        <QuizEngine config={config} />
      </div>
    );
  }

  // 2) If it's an EXPRESSION Sandbox
  if (config.playgroundType === 'EXPRESSION') {
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
        <div style={{ flex: 1, minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          <ExpressionSandbox config={config} />
        </div>
        <SandboxTools />
      </div>
    );
  }

  // 3) Normal Graphing Engines
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '2rem', 
      width: layout.width || '100%', 
      maxWidth: layout.width ? 'none' : '900px', 
      margin: layout.float ? '1rem' : '0 auto',
      float: layout.float || 'none'
    }}>
      <div style={{ textAlign: 'right', marginBottom: '-1rem', paddingRight: '1rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Interactive Workspace
        </span>
      </div>
      
      {/* Conditionally render the correct engine based on the database config */}
      {engineType === '3D_PHYSICS' ? (
        <PhysicsGraph3D />
      ) : (
        <MathGraph2D />
      )}
      
      <SandboxTools />
    </div>
  );
}
