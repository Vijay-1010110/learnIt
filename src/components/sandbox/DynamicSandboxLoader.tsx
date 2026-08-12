'use client';
import { useEffect } from 'react';
import { useSandboxStore } from '@/store/sandboxStore';
import dynamic from 'next/dynamic';

// We use next/dynamic to completely remove these heavy libraries from the main bundle.
// They are ONLY downloaded by the browser if the specific level requires them.
// We add a loading skeleton so the user can read the theory immediately while the engine boots.
const EngineLoader = () => (
  <div style={{ width: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid rgba(99, 102, 241, 0.2)', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.2)' }}>
    <div style={{ position: 'relative', width: '80px', height: '80px', marginBottom: '2rem' }}>
      <div style={{ position: 'absolute', inset: 0, border: '2px solid rgba(99, 102, 241, 0.2)', borderRadius: '16px', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
      <div style={{ position: 'absolute', inset: '10px', background: 'linear-gradient(135deg, #6366f1, #a855f7)', borderRadius: '12px', animation: 'pulseInner 1.5s ease-in-out infinite alternate', boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }}></div>
    </div>
    <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '0.05em' }}>BOOTING ENGINE</p>
    <p style={{ marginTop: '0.5rem', color: '#818cf8', fontSize: '0.875rem', fontFamily: 'monospace', opacity: 0.8 }}>INITIALIZING PROTOCOLS...</p>
    <style>{`
      @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(1.1); } }
      @keyframes pulseInner { 0% { transform: scale(0.9); opacity: 0.8; } 100% { transform: scale(1); opacity: 1; } }
    `}</style>
  </div>
);

const MathGraph2D = dynamic(() => import('@/components/sandbox/playgrounds/MathGraph2D'), { ssr: false, loading: EngineLoader });
const PhysicsGraph3D = dynamic(() => import('@/components/sandbox/playgrounds/PhysicsGraph3D'), { ssr: false, loading: EngineLoader });
const SVGSandbox2D = dynamic(() => import('@/components/sandbox/playgrounds/SVGSandbox2D'), { ssr: false, loading: EngineLoader });
const QuizEngine = dynamic(() => import('@/components/sandbox/playgrounds/QuizEngine'), { ssr: false, loading: EngineLoader });
const ExpressionSandbox = dynamic(() => import('@/components/sandbox/playgrounds/ExpressionSandbox'), { ssr: false, loading: EngineLoader });
const BakedAnimationSandbox = dynamic(() => import('@/components/sandbox/playgrounds/BakedAnimationSandbox'), { ssr: false, loading: EngineLoader });
const DiagramRevealSandbox = dynamic(() => import('@/components/sandbox/playgrounds/DiagramRevealSandbox'), { ssr: false, loading: EngineLoader });
const DragAndDropSandbox = dynamic(() => import('@/components/sandbox/playgrounds/DragAndDropSandbox'), { ssr: false, loading: EngineLoader });
const ClassificationSandbox = dynamic(() => import('@/components/sandbox/playgrounds/ClassificationSandbox'), { ssr: false, loading: EngineLoader });
const FunctionMachine = dynamic(() => import('@/components/sandbox/playgrounds/FunctionMachine'), { ssr: false, loading: EngineLoader });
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
        parsedConfig.range,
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
      gap: '0.25rem', 
      width: layout.width || '100%', 
      maxWidth: layout.width ? 'none' : '900px', 
      margin: layout.float ? '1rem' : '0 auto',
      float: layout.float || 'none'
    }}>
      
      {/* Conditionally render the correct engine based on the database config */}
      {engineType === '2D_MATH' && <MathGraph2D />}
      {engineType === '3D_PHYSICS' && <PhysicsGraph3D />}
      {engineType === 'SVG_SCENE' && <SVGSandbox2D config={config} />}
      {engineType === 'BAKED_ANIMATION' && <BakedAnimationSandbox config={config} />}
      {engineType === 'DIAGRAM_REVEAL' && <DiagramRevealSandbox config={config} />}
      {engineType === 'DRAG_AND_DROP' && <DragAndDropSandbox config={config} />}
      {engineType === 'CLASSIFICATION' && <ClassificationSandbox config={config} />}
      {engineType === 'FUNCTION_MACHINE' && <FunctionMachine config={config} />}
      
      <SandboxTools />
    </div>
  );
}
