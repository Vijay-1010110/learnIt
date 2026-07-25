import Link from 'next/link';
import { logout } from '@/actions/auth';
import { isSuperAdmin } from '@/lib/auth';
import { BarChart } from 'lucide-react';
import styles from "./admin.module.css";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const superAdmin = await isSuperAdmin();

  return (
    <div className={styles.adminContainer} style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)' }}>
      
      {/* Sidebar Navigation */}
      <aside className={styles.sidebar} style={{ width: '250px', background: 'var(--bg-card)', borderRight: '1px solid var(--text-secondary)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid var(--text-secondary)' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)' }}>LearnIt CMS</h2>
        </div>
        
        <nav style={{ flex: 1, padding: '1.5rem' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link href="/admin" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link></li>
            <li><Link href="/admin/courses" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Manage Courses</Link></li>
            <li><Link href="/admin/roadmaps" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Curriculum Roadmaps</Link></li>
            <li><Link href="/admin/tasks" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>My Tasks</Link></li>
            <li><Link href="/admin/visuals" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Visuals Catalog</Link></li>
            <li><Link href="/admin/earnings" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Earnings</Link></li>
            <li><Link href="/admin/analytics" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}><BarChart size={18} /> Analytics</Link></li>
            {superAdmin && (
              <>
                <li><Link href="/admin/requests" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 500, background: 'rgba(0,112,243,0.1)' }}>Review Requests &rarr;</Link></li>
                <li><Link href="/admin/payouts" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 500, background: 'rgba(0,112,243,0.1)' }}>Payouts &rarr;</Link></li>
              </>
            )}
            <li><Link href="/" style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 500, marginTop: '2rem' }}>&larr; User Site</Link></li>
          </ul>
        </nav>

        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--text-secondary)' }}>
          <form action={logout}>
            <button type="submit" style={{ width: '100%', padding: '0.75rem', background: 'transparent', color: '#ef4444', border: '1px solid #ef4444', borderRadius: '8px', fontWeight: 500, cursor: 'pointer' }}>
              Secure Logout
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={styles.mainContent} style={{ flex: 1, padding: '3rem', overflowY: 'auto' }}>
        {children}
      </main>

    </div>
  );
}
