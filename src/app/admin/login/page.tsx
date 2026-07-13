'use client';
import { useActionState } from 'react';
import { adminLogin } from '@/actions/auth';

export default function AdminLoginPage() {
  // useActionState allows us to handle the server action state and errors
  const [state, formAction, isPending] = useActionState(adminLogin, null);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)' }}>
      <div style={{ background: 'var(--bg-card)', padding: '3rem', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', maxWidth: '400px', width: '100%', border: '1px solid var(--text-secondary)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>Admin Access</h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Enter the secure password to enter the CMS.</p>
        </div>

        <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <div>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc', fontSize: '1rem' }}
            />
          </div>

          {state?.error && (
            <div style={{ padding: '0.75rem', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px', fontSize: '0.9rem' }}>
              {state.error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={isPending}
            className="btn btn-primary" 
            style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.1rem', opacity: isPending ? 0.7 : 1 }}
          >
            {isPending ? 'Authenticating...' : 'Enter Admin Panel &rarr;'}
          </button>
        </form>

      </div>
    </div>
  );
}
