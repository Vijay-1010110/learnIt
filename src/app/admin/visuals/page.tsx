import { prisma } from '@/lib/prisma';
import styles from '../admin.module.css';

export const dynamic = 'force-dynamic';

export default async function VisualsCatalogPage() {
  const slides = await prisma.slide.findMany({
    where: {
      sandboxConfigJson: {
        not: ''
      }
    },
    include: {
      lesson: {
        include: {
          chapter: {
            include: {
              course: true
            }
          }
        }
      }
    },
    orderBy: {
      updatedAt: 'desc'
    }
  });

  const validVisuals = slides.filter(s => s.sandboxConfigJson && s.sandboxConfigJson !== '{}' && s.sandboxConfigJson.trim() !== '');

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
          Global Visuals Catalog
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          A centralized reference list of all interactive Sandbox visual scenes across the platform. Use this to locate complex visual code for reuse.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
        {validVisuals.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-secondary)' }}>No interactive visuals found in the database.</p>
          </div>
        ) : (
          validVisuals.map(slide => {
            let config;
            try {
              config = JSON.parse(slide.sandboxConfigJson);
            } catch (e) {
              config = { playgroundType: 'INVALID_JSON' };
            }

            return (
              <div key={slide.id} style={{ padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-primary)', margin: 0 }}>
                      {slide.title}
                    </h2>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span style={{ background: 'var(--accent-blue)', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '4px', fontWeight: 'bold' }}>
                        {config.playgroundType || 'UNKNOWN_ENGINE'}
                      </span>
                      <span>v{config.schemaVersion || 1}</span>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.1)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <strong>Location:</strong> {slide.lesson.chapter.course.title} &rarr; {slide.lesson.chapter.title} &rarr; {slide.lesson.title}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
