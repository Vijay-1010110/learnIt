'use client';
import { useState, useEffect } from 'react';
import { Smartphone } from 'lucide-react';
import { Capacitor } from '@capacitor/core';

export default function DevicePreferences() {
  const [hapticsEnabled, setHapticsEnabled] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('learnit_haptics');
    if (saved === 'false') {
      setHapticsEnabled(false);
    }
  }, []);

  const toggleHaptics = () => {
    const nextVal = !hapticsEnabled;
    setHapticsEnabled(nextVal);
    localStorage.setItem('learnit_haptics', String(nextVal));
  };

  const isNative = Capacitor.getPlatform() !== 'web';

  if (!isNative) return null;

  return (
    <div className="card" style={{ padding: '2rem', marginTop: '3rem' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Smartphone size={24} style={{ color: 'var(--text-secondary)' }} /> Device Preferences
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        These settings are saved locally to this device.
      </p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
        <div>
          <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', fontWeight: 600 }}>Native Haptics</h3>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Enable physical vibration feedback during lessons.</p>
        </div>
        
        {/* Toggle Switch */}
        <div 
          onClick={toggleHaptics}
          style={{ 
            width: '50px', 
            height: '28px', 
            background: hapticsEnabled ? '#10b981' : 'var(--text-secondary)', 
            borderRadius: '14px', 
            position: 'relative', 
            cursor: 'pointer',
            transition: 'background 0.3s'
          }}
        >
          <div style={{ 
            width: '24px', 
            height: '24px', 
            background: '#fff', 
            borderRadius: '50%', 
            position: 'absolute', 
            top: '2px', 
            left: hapticsEnabled ? '24px' : '2px',
            transition: 'left 0.3s'
          }}></div>
        </div>
      </div>
    </div>
  );
}
