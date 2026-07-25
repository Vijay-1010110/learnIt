'use client';
import { useAudioStore } from '@/store/audioStore';
import { Volume2, Music } from 'lucide-react';

export default function SoundPreferences() {
  const { 
    sfxEnabled, sfxVolume, bgmEnabled, bgmVolume, bgmDualChannel,
    setSfxEnabled, setSfxVolume, setBgmEnabled, setBgmVolume, setBgmDualChannel
  } = useAudioStore();

  return (
    <div className="card" style={{ padding: '2rem', marginTop: '3rem' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Volume2 size={24} style={{ color: 'var(--text-secondary)' }} /> Sound & Focus Preferences
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        These settings are saved locally to this device. Dual Channel Focus Mode simulates binaural beats to improve concentration.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* SFX Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', fontWeight: 600 }}>Sound Effects (SFX)</h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Play sounds for right/wrong answers and lesson completions.</p>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {sfxEnabled && (
              <input 
                type="range" 
                min="0" max="1" step="0.1" 
                value={sfxVolume} 
                onChange={(e) => setSfxVolume(parseFloat(e.target.value))} 
                style={{ width: '80px', accentColor: 'var(--accent-blue)' }} 
              />
            )}
            <div 
              onClick={() => setSfxEnabled(!sfxEnabled)}
              style={{ width: '50px', height: '28px', background: sfxEnabled ? '#10b981' : 'var(--text-secondary)', borderRadius: '14px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
            >
              <div style={{ width: '24px', height: '24px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: sfxEnabled ? '24px' : '2px', transition: 'left 0.3s' }}></div>
            </div>
          </div>
        </div>

        {/* BGM Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Music size={16} /> Background Music
            </h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Play continuous ambient music to help you study.</p>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {bgmEnabled && (
              <input 
                type="range" 
                min="0" max="1" step="0.1" 
                value={bgmVolume} 
                onChange={(e) => setBgmVolume(parseFloat(e.target.value))} 
                style={{ width: '80px', accentColor: 'var(--accent-blue)' }} 
              />
            )}
            <div 
              onClick={() => setBgmEnabled(!bgmEnabled)}
              style={{ width: '50px', height: '28px', background: bgmEnabled ? '#10b981' : 'var(--text-secondary)', borderRadius: '14px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
            >
              <div style={{ width: '24px', height: '24px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: bgmEnabled ? '24px' : '2px', transition: 'left 0.3s' }}></div>
            </div>
          </div>
        </div>

        {/* Dual Channel Toggle */}
        {bgmEnabled && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
            <div>
              <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', fontWeight: 600 }}>Dual Channel Focus Mode</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Use stereo panning to simulate binaural beats (headphones recommended).</p>
            </div>
            
            <div 
              onClick={() => setBgmDualChannel(!bgmDualChannel)}
              style={{ width: '50px', height: '28px', background: bgmDualChannel ? '#f59e0b' : 'var(--text-secondary)', borderRadius: '14px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
            >
              <div style={{ width: '24px', height: '24px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: bgmDualChannel ? '24px' : '2px', transition: 'left 0.3s' }}></div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
