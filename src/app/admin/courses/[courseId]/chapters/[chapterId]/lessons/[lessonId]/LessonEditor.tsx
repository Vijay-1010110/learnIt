'use client';

import { useActionState, useState } from 'react';
import { updateLessonContent } from '@/actions/admin';
import Link from 'next/link';
import MarkdownRenderer from '@/components/sandbox/MarkdownRenderer';
import DynamicSandboxLoader from '@/components/sandbox/DynamicSandboxLoader';

export default function LessonEditor({ 
  lesson, 
  courseId, 
  chapterId 
}: { 
  lesson: any, 
  courseId: string, 
  chapterId: string 
}) {
  // Bind parameters to the server action
  const updateAction = updateLessonContent.bind(null, lesson.id, courseId, chapterId);
  const [state, formAction, isPending] = useActionState(updateAction, null);

  // Local state for the Live Preview
  const [contentInput, setContentInput] = useState(lesson.content);
  const [jsonInput, setJsonInput] = useState(lesson.sandboxConfigJson);
  const [jsonError, setJsonError] = useState('');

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
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>2. Sandbox Config (JSON)</h2>
        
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
        
        {state?.success && (
          <div style={{ padding: '0.75rem', background: '#dcfce3', color: '#166534', borderRadius: '8px', fontSize: '0.85rem' }}>
            Successfully saved and deployed!
          </div>
        )}

        <button 
          type="submit" 
          disabled={isPending || !!jsonError}
          className="btn btn-primary" 
          style={{ padding: '1rem', opacity: (isPending || jsonError) ? 0.5 : 1 }}
        >
          {isPending ? 'Saving...' : 'Save Configuration'}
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
