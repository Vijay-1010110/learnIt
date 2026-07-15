'use client';

import { useActionState, useState, useEffect } from 'react';
import { updateLessonContent } from '@/actions/admin';
import Link from 'next/link';
import MarkdownRenderer from '@/components/sandbox/MarkdownRenderer';
import DynamicSandboxLoader from '@/components/sandbox/DynamicSandboxLoader';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

export default function LessonEditor({ 
  lesson, 
  courseId, 
  chapterId 
}: { 
  lesson: any, 
  courseId: string, 
  chapterId: string 
}) {
  const updateAction = updateLessonContent.bind(null, lesson.id, courseId, chapterId);
  const [state, formAction, isPending] = useActionState(updateAction, null);

  const [contentInput, setContentInput] = useState(lesson.content);
  const [jsonInput, setJsonInput] = useState(lesson.sandboxConfigJson);
  const [jsonError, setJsonError] = useState('');
  
  const [saveStatus, setSaveStatus] = useState<'idle' | 'unsaved' | 'saving' | 'saved'>('idle');

  const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setJsonInput(val);
    try {
      JSON.parse(val);
      setJsonError('');
    } catch (err: any) {
      setJsonError(err.message);
    }
  };

  // 1. Prevent accidental closing if unsaved
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (saveStatus === 'unsaved' || saveStatus === 'saving') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [saveStatus]);

  // 2. Debounced Auto-Save
  useEffect(() => {
    // Don't save if there's no changes from DB state initially
    if (contentInput === lesson.content && jsonInput === lesson.sandboxConfigJson) {
      return;
    }
    
    // Don't auto-save invalid JSON
    if (jsonError) return;

    setSaveStatus('unsaved');

    const timeoutId = setTimeout(async () => {
      setSaveStatus('saving');
      
      const formData = new FormData();
      formData.append('content', contentInput);
      formData.append('sandboxConfigJson', jsonInput);
      
      await updateAction(null, formData);
      
      setSaveStatus('saved');
      
      // Clear the "Saved ✅" message after a few seconds
      setTimeout(() => {
        setSaveStatus(prev => prev === 'saved' ? 'idle' : prev);
      }, 3000);
      
    }, 2000); // 2 second debounce

    return () => clearTimeout(timeoutId);
  }, [contentInput, jsonInput, jsonError]);

  return (
    <form action={formAction} style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr) minmax(400px, 1.5fr)', gap: '1.5rem', height: 'calc(100vh - 150px)' }}>
      
      {/* Column 1: Theory (Markdown & KaTeX) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>1. Theory (Markdown)</h2>
        
        <textarea 
          name="content" 
          value={contentInput}
          onChange={(e) => setContentInput(e.target.value)}
          required 
          style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: '1px solid var(--text-secondary)', fontFamily: 'monospace', fontSize: '0.9rem', resize: 'none', background: 'var(--bg-card)', color: 'var(--text-primary)' }}
        />
      </div>

      {/* Column 2: Sandbox JSON Config */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', margin: 0 }}>2. Sandbox Config (JSON)</h2>
          
          {/* Save Status Indicator */}
          <div style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
            {saveStatus === 'unsaved' && <span style={{ color: '#eab308' }}><AlertCircle size={16} /> Unsaved changes</span>}
            {saveStatus === 'saving' && <span style={{ color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Loader2 size={16} className="animate-spin" /> Saving...</span>}
            {saveStatus === 'saved' && <span style={{ color: '#16a34a' }}><CheckCircle2 size={16} /> Saved</span>}
          </div>
        </div>
        
        <textarea 
          name="sandboxConfigJson" 
          value={jsonInput}
          onChange={handleJsonChange}
          required 
          style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: `1px solid ${jsonError ? 'red' : '#ccc'}`, fontFamily: 'monospace', fontSize: '0.9rem', resize: 'none', background: '#1e1e1e', color: '#d4d4d4' }}
        />

        {jsonError && (
          <div style={{ padding: '0.75rem', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px', fontSize: '0.85rem' }}>
            JSON Error: {jsonError}
          </div>
        )}
        
        {state?.error && (
          <div style={{ padding: '0.75rem', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px', fontSize: '0.85rem' }}>
            Server Error: {state.error}
          </div>
        )}
        
        <button 
          type="submit" 
          disabled={isPending || !!jsonError || saveStatus === 'saving'}
          className="btn btn-primary" 
          style={{ padding: '1rem', opacity: (isPending || jsonError || saveStatus === 'saving') ? 0.5 : 1 }}
        >
          {isPending ? 'Saving...' : 'Manual Save'}
        </button>
      </div>

      {/* Column 3: Live Preview */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', background: 'var(--bg-card)', border: '1px solid var(--text-secondary)', borderRadius: '12px', padding: '1.5rem', overflowY: 'auto' }}>
        <h2 style={{ fontSize: '1.25rem', margin: 0, color: 'var(--accent-blue)', display: 'flex', justifyContent: 'space-between' }}>
          3. Live Preview
          <Link 
            href={`/courses/${courseId}/chapters/${chapterId}/lessons/${lesson.id}`}
            target="_blank"
            style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 'normal' }}
          >
            Open in new tab ↗
          </Link>
        </h2>
        
        <div style={{ borderBottom: '1px solid #eaeaea', paddingBottom: '1rem', marginBottom: '1rem' }}>
          <MarkdownRenderer content={contentInput} />
        </div>

        {jsonError ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#b91c1c', background: '#fee2e2', borderRadius: '8px' }}>
            Fix JSON errors to preview sandbox.
          </div>
        ) : (
          <DynamicSandboxLoader configJson={jsonInput} />
        )}
      </div>
      
    </form>
  );
}
