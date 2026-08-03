'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MarkdownRenderer from '@/components/sandbox/MarkdownRenderer';
import DynamicSandboxLoader from '@/components/sandbox/DynamicSandboxLoader';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { completeLesson } from '@/actions/student';
import { useAudio } from '@/hooks/useAudio';
import { useSandboxStore } from '@/store/sandboxStore';
import styles from './LessonPlayer.module.css';

// Minimal type definition based on Prisma schema
type Slide = {
  id: string;
  title: string;
  content: string;
  sandboxConfigJson: string;
};

type Lesson = {
  id: string;
  title: string;
  chapter: {
    title: string;
    course: { id: string; title: string; language?: string };
  };
  slides: Slide[];
};

export default function LessonPlayer({ lesson, nextLessonId, prevLessonId, isNextChapter = false, alternateLessons = {} }: { lesson: Lesson, nextLessonId?: string | null, prevLessonId?: string | null, isNextChapter?: boolean, alternateLessons?: Record<string, string> }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const router = useRouter();
  const { playComplete } = useAudio();

  const slides = lesson.slides;
  const currentSlide = slides[currentIndex];
  
  // Progress calculation
  const progressPercent = ((currentIndex + 1) / slides.length) * 100;
  const isLastSlide = currentIndex === slides.length - 1;
  const isQuizCompleted = useSandboxStore(state => state.isQuizCompleted);

  const handleNext = async () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Last slide -> Complete lesson
      setIsCompleting(true);
      
      try {
        if (localStorage.getItem('learnit_haptics') !== 'false') {
          await Haptics.impact({ style: ImpactStyle.Heavy });
        }
      } catch (e) {
        // Ignored on web
      }

      playComplete();

      // Fire confetti!
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3182ce', '#10b981', '#f59e0b']
      });

      const res = await completeLesson(lesson.chapter.course.id, lesson.id);
      
      setTimeout(() => {
        setIsCompleting(false);
        setShowCompletion(true);
        router.refresh(); // Force Next.js to flush client router cache so progress reflects immediately
      }, 2000);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else if (prevLessonId) {
      router.push(`/lessons/${prevLessonId}`);
    } else {
      router.push(`/courses/${lesson.chapter.course.id}`);
    }
  };

  // Scroll to top when slide changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIndex]);

  if (!currentSlide) return null;

  const hasSandbox = !!currentSlide.sandboxConfigJson && currentSlide.sandboxConfigJson.length > 5;

  let layoutStyles: React.CSSProperties = {};
  let isQuiz = false;
  if (hasSandbox) {
    try {
      const config = JSON.parse(currentSlide.sandboxConfigJson);
      isQuiz = config.playgroundType === 'QUIZ' || config.requireCompletion === true;
      const rl = config.responsiveLayout;
      if (rl) {
        if (rl.desktop) {
          if (rl.desktop.flexDirection) (layoutStyles as any)['--mcp-desktop-flex-dir'] = rl.desktop.flexDirection;
          if (rl.desktop.visualWidth) (layoutStyles as any)['--mcp-desktop-visual-width'] = rl.desktop.visualWidth;
          if (rl.desktop.textWidth) (layoutStyles as any)['--mcp-desktop-text-width'] = rl.desktop.textWidth;
          if (rl.desktop.textFontSize) (layoutStyles as any)['--mcp-desktop-font-size'] = rl.desktop.textFontSize;
          if (rl.desktop.textAlignment) (layoutStyles as any)['--mcp-desktop-text-align'] = rl.desktop.textAlignment;
        }
        if (rl.mobile) {
          if (rl.mobile.flexDirection) (layoutStyles as any)['--mcp-mobile-flex-dir'] = rl.mobile.flexDirection;
          if (rl.mobile.visualHeight) (layoutStyles as any)['--mcp-mobile-visual-height'] = rl.mobile.visualHeight;
          if (rl.mobile.textFontSize) (layoutStyles as any)['--mcp-mobile-font-size'] = rl.mobile.textFontSize;
          if (rl.mobile.textAlignment) (layoutStyles as any)['--mcp-mobile-text-align'] = rl.mobile.textAlignment;
        }
      }
    } catch(e) {}
  }

  return (
    <div className={styles.playerWrapper}>
      
      {/* Top Header & Progress Bar */}
      <header className={`app-header ${styles.header}`}>
        <div className={styles.headerContent}>
          <Link 
            href={`/courses/${lesson.chapter.course.id}`}
            className={styles.closeButton}
          >
            &larr; <span className={styles.hideMobile}>Back to Course</span>
          </Link>
          <div className={styles.headerTitle}>
            <h2 style={{ fontSize: '1rem', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lesson.chapter.title}</h2>
            <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lesson.title}</p>
          </div>
        </div>

        {/* Segmented Progress Bar */}
        <div className={styles.progressContainer}>
          {slides.map((s, idx) => (
            <div 
              key={s.id} 
              style={{
                height: '8px',
                flex: 1,
                borderRadius: '4px',
                backgroundColor: idx <= currentIndex ? 'var(--accent-blue)' : 'rgba(100, 116, 139, 0.25)',
                transition: 'background-color 0.3s'
              }}
            />
          ))}
        </div>

        <div style={{ flex: 1, textAlign: 'right', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap', flexShrink: 0 }}>
          {Object.keys(alternateLessons).length > 0 && (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }} className={styles.hideMobile}>Language:</span>
              <select 
                value="current"
                onChange={(e) => {
                  const val = e.target.value;
                  if (val && val !== 'current') {
                    window.location.href = `/lessons/${val}`;
                  }
                }}
                style={{
                  padding: '0.2rem 0.5rem', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '4px', 
                  fontSize: '0.75rem', 
                  textTransform: 'uppercase', 
                  color: 'var(--text-primary)',
                  background: 'var(--bg-card)',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                <option value="current">
                  {lesson.chapter.course.language || 'EN'}
                </option>
                {Object.entries(alternateLessons).map(([lang, altLessonId]) => (
                  <option key={lang} value={altLessonId}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
            {currentIndex + 1} / {slides.length}
          </div>
        </div>
      </header>

      {/* Main Content Area (Split Screen) */}
      <main className={`container ${styles.mainContent}`} style={layoutStyles}>
        
        {/* Left: Theory/Markdown */}
        <div className={hasSandbox ? styles.theoryPanel : styles.theoryPanelFull}>
          <div style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            <MarkdownRenderer content={currentSlide.content} language={lesson.chapter.course.language} />
          </div>
        </div>

        {/* Right: Sandbox Area */}
        {hasSandbox && (
          <div className={styles.sandboxPanel}>
             {/* Key trick: we use a React key based on slide ID to force remount the sandbox config. */}
            <div key={currentSlide.id} style={{ width: '100%' }}>
               <DynamicSandboxLoader configJson={currentSlide.sandboxConfigJson} />
            </div>
          </div>
        )}
      </main>

      {/* Sticky Bottom Navigation Bar */}
      <div className={styles.bottomNav}>
        <div className={styles.bottomNavContent}>
          
          <button 
            onClick={handlePrev}
            className={styles.backButton}
            style={{
              cursor: 'pointer',
              color: 'var(--text-primary)',
              opacity: 1,
            }}
          >
            &larr; Back
          </button>

          <button 
          className={`btn ${isLastSlide ? 'btn-primary' : 'btn-outline'}`}
          onClick={handleNext}
          disabled={isCompleting || (hasSandbox && isQuiz && !isQuizCompleted)}
          style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}
        >
          {isCompleting ? 'Completing...' : (isLastSlide ? 'Complete Lesson 🎉' : 'Continue ➔')}
        </button>

        </div>
      </div>

      {/* Completion Overlay */}
      {showCompletion && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(5px)'
        }}>
          <div className={`card ${styles.completionModal}`}>
            <div className={styles.completionEmoji}>🎓</div>
            <h2 className={styles.completionTitle}>Lesson Completed!</h2>
            <p className={styles.completionText}>
              Great job! You've successfully finished this lesson.
            </p>
            
            <div className={styles.completionButtonGroup}>
              {nextLessonId ? (
                <button 
                  onClick={() => router.push(`/lessons/${nextLessonId}`)}
                  className={`btn btn-primary ${styles.completionButton}`}
                >
                  {isNextChapter ? 'Continue to Next Chapter' : 'Continue to Next Lesson'}
                </button>
              ) : (
                <button 
                  onClick={() => router.push(`/courses/${lesson.chapter.course.id}`)}
                  className={`btn btn-primary ${styles.completionButton}`}
                >
                  Return to Course
                </button>
              )}
              
              {nextLessonId && (
                <button 
                  onClick={() => router.push(`/courses/${lesson.chapter.course.id}`)}
                  className={`btn ${styles.completionButton}`}
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Back to Course Syllabus
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
}
