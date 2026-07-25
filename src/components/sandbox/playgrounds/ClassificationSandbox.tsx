'use client';
import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface ClassificationItem {
  id: string;
  text: string;
  targetCategory: string;
}

export default function ClassificationSandbox({ config }: { config: any }) {
  const categories: string[] = config.categories || [];
  const initialItems: ClassificationItem[] = config.items || [];
  
  // State
  const [trayItems, setTrayItems] = useState<ClassificationItem[]>(initialItems);
  const [categorizedItems, setCategorizedItems] = useState<Record<string, ClassificationItem[]>>(
    categories.reduce((acc, cat) => ({ ...acc, [cat]: [] }), {})
  );
  
  // Toast State
  const [toast, setToast] = useState<{ message: string; type: 'error' | 'success' } | null>(null);

  useEffect(() => {
    // Reset state if config changes
    setTrayItems(config.items || []);
    setCategorizedItems(
      (config.categories || []).reduce((acc: any, cat: string) => ({ ...acc, [cat]: [] }), {})
    );
  }, [config]);

  const showToast = (message: string, type: 'error' | 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDragStart = (e: React.DragEvent, item: ClassificationItem) => {
    e.dataTransfer.setData('application/json', JSON.stringify(item));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetCategory: string) => {
    e.preventDefault();
    try {
      const data = e.dataTransfer.getData('application/json');
      if (!data) return;
      const item: ClassificationItem = JSON.parse(data);

      if (item.targetCategory === targetCategory) {
        // Success!
        setTrayItems(prev => prev.filter(i => i.id !== item.id));
        setCategorizedItems(prev => {
          // Remove from other categories just in case (though it shouldn't be there)
          const newState = { ...prev };
          Object.keys(newState).forEach(key => {
            newState[key] = newState[key].filter(i => i.id !== item.id);
          });
          // Add to new category
          newState[targetCategory] = [...newState[targetCategory], item];
          return newState;
        });

        // Check for complete victory
        const totalCategorized = Object.values(categorizedItems).reduce((sum, arr) => sum + arr.length, 0) + 1;
        if (totalCategorized === initialItems.length && initialItems.length > 0) {
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#22c55e', '#3b82f6', '#a855f7']
          });
          showToast('Excellent! You sorted everything correctly!', 'success');
        }
      } else {
        // Failure
        showToast(`Oops! "${item.text}" does not belong in ${targetCategory}.`, 'error');
      }
    } catch (err) {
      console.error('Drag parse error', err);
    }
  };

  const resetActivity = () => {
    setTrayItems(initialItems);
    setCategorizedItems(
      categories.reduce((acc, cat) => ({ ...acc, [cat]: [] }), {})
    );
  };

  const isComplete = trayItems.length === 0 && initialItems.length > 0;

  return (
    <div 
      style={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: '600px', 
        background: 'var(--bg-primary, #0f172a)',
        color: 'var(--text-primary, #f8fafc)',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '16px',
        overflow: 'hidden'
      }}
    >
      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'absolute',
          top: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          background: toast.type === 'error' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(34, 197, 94, 0.9)',
          padding: '1rem 2rem',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          animation: 'slideDown 0.3s ease-out'
        }}>
          {toast.type === 'error' ? <AlertCircle color="white" /> : <CheckCircle2 color="white" />}
          <span style={{ fontWeight: 600 }}>{toast.message}</span>
        </div>
      )}

      {/* Header Controls */}
      <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#94a3b8' }}>
          {isComplete ? 'Activity Complete!' : 'Drag the items into the correct categories.'}
        </h2>
        <button 
          onClick={resetActivity}
          style={{ 
            background: 'rgba(255,255,255,0.1)', 
            border: 'none', 
            color: 'white', 
            padding: '0.5rem 1rem', 
            borderRadius: '8px', 
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
          onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
        >
          Reset
        </button>
      </div>

      {/* Categories Grid (Drop Zones) */}
      <div style={{ 
        flex: 1, 
        display: 'grid', 
        gridTemplateColumns: `repeat(${categories.length || 1}, 1fr)`,
        gap: '1.5rem', 
        padding: '2rem' 
      }}>
        {categories.map(cat => (
          <div 
            key={cat}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, cat)}
            style={{
              background: 'rgba(30, 41, 59, 0.5)',
              border: '2px dashed rgba(148, 163, 184, 0.3)',
              borderRadius: '16px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.2s ease'
            }}
          >
            <h3 style={{ textAlign: 'center', margin: '0 0 1.5rem 0', color: '#38bdf8' }}>{cat}</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
              {categorizedItems[cat]?.map(item => (
                <div 
                  key={item.id}
                  style={{
                    background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    padding: '1rem',
                    borderRadius: '8px',
                    textAlign: 'center',
                    fontWeight: 600,
                    color: '#e2e8f0',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.2)'
                  }}
                >
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Unsorted Items Tray */}
      <div style={{ 
        background: 'rgba(15, 23, 42, 0.8)', 
        borderTop: '1px solid rgba(255,255,255,0.1)', 
        padding: '2rem',
        minHeight: '150px'
      }}>
        <h4 style={{ margin: '0 0 1rem 0', color: '#64748b', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Items to Sort
        </h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          {trayItems.map(item => (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, item)}
              style={{
                background: 'linear-gradient(135deg, #4f46e5, #3b82f6)',
                padding: '0.75rem 1.5rem',
                borderRadius: '999px',
                fontWeight: 600,
                color: 'white',
                cursor: 'grab',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              {item.text}
            </div>
          ))}
          {trayItems.length === 0 && initialItems.length > 0 && (
            <div style={{ color: '#22c55e', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 /> All items sorted!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
