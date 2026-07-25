'use client';

import { useState, useTransition } from 'react';
import { createRoadmap, updateRoadmap, deleteRoadmap, updateRoadmapStructure } from '@/actions/roadmaps';

type LevelState = {
  id?: string;
  title: string;
  order: number;
  courseIds: string[];
};

export default function RoadmapManager({ initialRoadmaps, allCourses }: { initialRoadmaps: any[], allCourses: any[] }) {
  const [roadmaps, setRoadmaps] = useState(initialRoadmaps);
  const [isPending, startTransition] = useTransition();
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({ title: '', description: '', order: 0 });
  const [levels, setLevels] = useState<LevelState[]>([]);
  
  // A localized state for the dropdown of a specific level index
  const [selectedCourseForLevel, setSelectedCourseForLevel] = useState<Record<number, string>>({});

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const rm = await createRoadmap({ title: formData.title, description: formData.description, order: formData.order });
      setRoadmaps([...roadmaps, { ...rm, levels: [] }]);
      setFormData({ title: '', description: '', order: 0 });
    });
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;
    startTransition(async () => {
      await updateRoadmap(editingId, { title: formData.title, description: formData.description, order: formData.order });
      await updateRoadmapStructure(editingId, levels);
      
      // Opt. reload to get the newly generated nested IDs rather than manually mocking the complex tree
      window.location.reload(); 
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this roadmap?')) return;
    startTransition(async () => {
      await deleteRoadmap(id);
      setRoadmaps(roadmaps.filter(r => r.id !== id));
    });
  };

  const openEdit = (roadmap: any) => {
    setEditingId(roadmap.id);
    setFormData({ title: roadmap.title, description: roadmap.description, order: roadmap.order });
    
    const loadedLevels = (roadmap.levels || []).sort((a:any, b:any) => a.order - b.order).map((lvl: any) => ({
      title: lvl.title,
      order: lvl.order,
      courseIds: (lvl.courses || []).sort((a:any, b:any) => a.order - b.order).map((c:any) => c.courseId)
    }));
    setLevels(loadedLevels);
  };

  const addLevel = () => {
    setLevels([...levels, { title: `Level ${levels.length}`, order: levels.length + 1, courseIds: [] }]);
  };

  const updateLevelTitle = (index: number, title: string) => {
    const newLevels = [...levels];
    newLevels[index].title = title;
    setLevels(newLevels);
  };

  const removeLevel = (index: number) => {
    if(!confirm("Remove this entire level and detach its courses?")) return;
    setLevels(levels.filter((_, i) => i !== index));
  };

  const moveLevel = (index: number, dir: 'up' | 'down') => {
    const newLevels = [...levels];
    if (dir === 'up' && index > 0) {
      [newLevels[index - 1], newLevels[index]] = [newLevels[index], newLevels[index - 1]];
    } else if (dir === 'down' && index < newLevels.length - 1) {
      [newLevels[index + 1], newLevels[index]] = [newLevels[index], newLevels[index + 1]];
    }
    // Update order property to match new array index
    newLevels.forEach((l, i) => l.order = i + 1);
    setLevels(newLevels);
  };

  const addCourseToLevel = (levelIndex: number) => {
    const courseId = selectedCourseForLevel[levelIndex];
    if (!courseId) return;
    
    const newLevels = [...levels];
    if (!newLevels[levelIndex].courseIds.includes(courseId)) {
      newLevels[levelIndex].courseIds.push(courseId);
      setLevels(newLevels);
    }
    
    // Clear dropdown
    setSelectedCourseForLevel({ ...selectedCourseForLevel, [levelIndex]: '' });
  };

  const removeCourseFromLevel = (levelIndex: number, courseId: string) => {
    const newLevels = [...levels];
    newLevels[levelIndex].courseIds = newLevels[levelIndex].courseIds.filter(id => id !== courseId);
    setLevels(newLevels);
  };

  const moveCourseInLevel = (levelIndex: number, courseIndex: number, dir: 'left' | 'right') => {
    const newLevels = [...levels];
    const courses = newLevels[levelIndex].courseIds;
    
    if (dir === 'left' && courseIndex > 0) {
      [courses[courseIndex - 1], courses[courseIndex]] = [courses[courseIndex], courses[courseIndex - 1]];
    } else if (dir === 'right' && courseIndex < courses.length - 1) {
      [courses[courseIndex + 1], courses[courseIndex]] = [courses[courseIndex], courses[courseIndex + 1]];
    }
    setLevels(newLevels);
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Manage Roadmaps</h2>
      
      {/* Create New Form */}
      {!editingId && (
        <form onSubmit={handleCreate} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Create New Roadmap</h3>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <input type="text" placeholder="Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)' }} />
            <input type="number" placeholder="Order" value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} style={{ width: '100px', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)' }} />
          </div>
          <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)', marginBottom: '1rem', minHeight: '80px' }} />
          <button type="submit" disabled={isPending} style={{ padding: '0.75rem 1.5rem', background: 'var(--accent-blue)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
            {isPending ? 'Creating...' : 'Create Roadmap'}
          </button>
        </form>
      )}

      {/* Edit Form */}
      {editingId && (
        <div style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1rem', color: '#818cf8' }}>Edit Roadmap & Levels</h3>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <input type="text" placeholder="Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)' }} />
            <input type="number" placeholder="Order" value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} style={{ width: '100px', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)' }} />
          </div>
          <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)', marginBottom: '1rem', minHeight: '80px' }} />
          
          {/* Level Manager */}
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h4 style={{ margin: 0 }}>Swimlane Levels</h4>
              <button type="button" onClick={addLevel} style={{ padding: '0.5rem 1rem', background: 'var(--accent-blue)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>+ Add Level</button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {levels.map((level, lvlIdx) => (
                <div key={lvlIdx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  
                  {/* Level Header */}
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <input type="text" value={level.title} onChange={(e) => updateLevelTitle(lvlIdx, e.target.value)} style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)' }} />
                    <button type="button" onClick={() => moveLevel(lvlIdx, 'up')} disabled={lvlIdx === 0} style={{ padding: '0.5rem', background: '#4b5563', color: '#fff', border: 'none', borderRadius: '4px' }}>↑</button>
                    <button type="button" onClick={() => moveLevel(lvlIdx, 'down')} disabled={lvlIdx === levels.length - 1} style={{ padding: '0.5rem', background: '#4b5563', color: '#fff', border: 'none', borderRadius: '4px' }}>↓</button>
                    <button type="button" onClick={() => removeLevel(lvlIdx)} style={{ padding: '0.5rem', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px' }}>Delete Level</button>
                  </div>

                  {/* Course Adder for this level */}
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <select value={selectedCourseForLevel[lvlIdx] || ''} onChange={(e) => setSelectedCourseForLevel({...selectedCourseForLevel, [lvlIdx]: e.target.value})} style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', background: 'var(--bg-card)', color: '#fff' }}>
                      <option value="">-- Add course to this level --</option>
                      {allCourses.map(c => (
                        <option key={c.id} value={c.id} disabled={level.courseIds.includes(c.id)}>{c.title}</option>
                      ))}
                    </select>
                    <button onClick={() => addCourseToLevel(lvlIdx)} type="button" style={{ padding: '0.5rem 1rem', background: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Add</button>
                  </div>

                  {/* Horizontal Course List Display */}
                  <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                    {level.courseIds.map((cId, cIdx) => {
                      const c = allCourses.find(x => x.id === cId);
                      return (
                        <div key={cId} style={{ minWidth: '200px', background: 'var(--bg-card)', border: '1px solid rgba(99, 102, 241, 0.4)', borderRadius: '8px', padding: '0.75rem', position: 'relative' }}>
                          <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {c?.title || cId}
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <button type="button" onClick={() => moveCourseInLevel(lvlIdx, cIdx, 'left')} disabled={cIdx === 0} style={{ padding: '0.2rem 0.4rem', background: '#4b5563', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '0.75rem' }}>&larr;</button>
                            <button type="button" onClick={() => removeCourseFromLevel(lvlIdx, cId)} style={{ padding: '0.2rem 0.4rem', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '0.75rem' }}>X</button>
                            <button type="button" onClick={() => moveCourseInLevel(lvlIdx, cIdx, 'right')} disabled={cIdx === level.courseIds.length - 1} style={{ padding: '0.2rem 0.4rem', background: '#4b5563', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '0.75rem' }}>&rarr;</button>
                          </div>
                        </div>
                      )
                    })}
                    {level.courseIds.length === 0 && <span style={{ color: '#a1a1aa', fontSize: '0.9rem', padding: '0.5rem 0' }}>No courses in this level.</span>}
                  </div>
                  
                </div>
              ))}
              {levels.length === 0 && <p style={{ color: '#a1a1aa', textAlign: 'center' }}>No levels added yet. Start building your swimlane.</p>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={handleSaveEdit} disabled={isPending} style={{ padding: '0.75rem 1.5rem', background: 'var(--accent-blue)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
              {isPending ? 'Saving...' : 'Save Structure'}
            </button>
            <button onClick={() => setEditingId(null)} type="button" style={{ padding: '0.75rem 1.5rem', background: 'transparent', color: '#a1a1aa', border: '1px solid #a1a1aa', borderRadius: '8px', cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Roadmap List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {roadmaps.sort((a,b) => a.order - b.order).map(roadmap => (
          <div key={roadmap.id} style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>{roadmap.title} <span style={{ fontSize: '0.8rem', color: '#a1a1aa', background: 'rgba(255,255,255,0.1)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>Order: {roadmap.order}</span></h3>
              <p style={{ margin: 0, color: '#a1a1aa', fontSize: '0.95rem' }}>{roadmap.description}</p>
              <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: '#818cf8' }}>
                {roadmap.levels?.length || 0} Levels defined
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => openEdit(roadmap)} disabled={isPending} style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Edit Structure</button>
              <button onClick={() => handleDelete(roadmap.id)} disabled={isPending} style={{ padding: '0.5rem 1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
            </div>
          </div>
        ))}
        {roadmaps.length === 0 && <p style={{ color: '#a1a1aa' }}>No roadmaps found.</p>}
      </div>
    </div>
  );
}
