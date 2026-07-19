'use client';

import { useState } from 'react';
import { resetProgress } from '@/actions/student';
import { useRouter } from 'next/navigation';

export default function ResetProgressButton({ courseId }: { courseId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const router = useRouter();

  const handleReset = async () => {
    setIsResetting(true);
    await resetProgress(courseId);
    setIsOpen(false);
    setIsResetting(false);
    router.refresh();
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#ef4444',
          fontSize: '0.75rem',
          cursor: 'pointer',
          padding: '0.25rem',
          marginTop: '0.5rem',
          textDecoration: 'underline',
          opacity: 0.8,
          float: 'right'
        }}
        title="Reset all lesson progress for this course"
      >
        Reset Progress
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '1rem'
        }}>
          <div style={{
            background: 'var(--bg-card, #1e293b)',
            padding: '2rem',
            borderRadius: '12px',
            maxWidth: '400px',
            width: '100%',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <h3 style={{ margin: '0 0 1rem 0', color: 'var(--text-primary, #f8fafc)' }}>Reset Progress?</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              Are you sure you want to reset all your progress for this course? You will lose your completion status for all lessons, but your gamification XP will remain intact. This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button 
                onClick={() => setIsOpen(false)}
                disabled={isResetting}
                style={{
                  background: 'transparent',
                  border: '1px solid #475569',
                  color: '#cbd5e1',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  cursor: isResetting ? 'not-allowed' : 'pointer',
                  fontWeight: 600
                }}
              >
                Cancel
              </button>
              <button 
                onClick={handleReset}
                disabled={isResetting}
                style={{
                  background: '#ef4444',
                  border: 'none',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  cursor: isResetting ? 'not-allowed' : 'pointer',
                  fontWeight: 600
                }}
              >
                {isResetting ? 'Resetting...' : 'Yes, Reset Progress'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
