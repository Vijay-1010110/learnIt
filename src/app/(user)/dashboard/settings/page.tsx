import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { updateStudentProfile } from '@/actions/student';
import { User, Image as ImageIcon } from 'lucide-react';
import DevicePreferences from './DevicePreferences';
import SoundPreferences from './SoundPreferences';

export default async function StudentSettingsPage() {
  const session = await getUserSession();
  if (!session || session.role !== 'STUDENT') redirect('/login');

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: { profile: true }
  });

  if (!user) redirect('/api/auth/logout');

  return (
    <div style={{ maxWidth: '800px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Profile Settings</h1>
      
      <div className="card" style={{ padding: '2rem' }}>
        <form action={updateStudentProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Display Name</label>
            <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0 1rem' }}>
              <User size={18} style={{ color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                name="name" 
                defaultValue={user.name || ''} 
                style={{ width: '100%', padding: '0.75rem', background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none' }}
                placeholder="What should we call you?"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Bio</label>
            <textarea 
              name="bio" 
              defaultValue={user.profile?.bio || ''} 
              style={{ width: '100%', height: '120px', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}
              placeholder="Tell us a bit about your learning goals..."
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Avatar URL</label>
            <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0 1rem' }}>
              <ImageIcon size={18} style={{ color: 'var(--text-secondary)' }} />
              <input 
                type="url" 
                name="avatarUrl" 
                defaultValue={user.profile?.avatarUrl || ''} 
                style={{ width: '100%', padding: '0.75rem', background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none' }}
                placeholder="https://example.com/my-photo.jpg"
              />
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Provide a direct link to an image. Leave blank to use a default avatar.</p>
          </div>

          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '0.75rem 2rem', fontSize: '1rem' }}>
            Save Changes
          </button>
        </form>
      </div>

      <DevicePreferences />
      <SoundPreferences />

      <h2 style={{ fontSize: '1.5rem', marginTop: '3rem', marginBottom: '1.5rem' }}>Membership</h2>
      <div className="card" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: user.profile?.subscriptionStatus === 'ACTIVE' ? '4px solid #f59e0b' : '4px solid #52525b' }}>
        <div>
          <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {user.profile?.subscriptionStatus === 'ACTIVE' ? 'LearnIt Pro (Active)' : 'Free Tier'}
          </h3>
          <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>
            {user.profile?.subscriptionStatus === 'ACTIVE' 
              ? `Your subscription is active and renews automatically.` 
              : `Upgrade to Pro to unlock all premium courses.`}
          </p>
        </div>
        {user.profile?.subscriptionStatus !== 'ACTIVE' && (
          <a href="/pro" className="btn btn-primary" style={{ background: 'linear-gradient(90deg, #f59e0b, #ef4444)', border: 'none', textDecoration: 'none' }}>
            Upgrade Now
          </a>
        )}
      </div>
    </div>
  );
}
