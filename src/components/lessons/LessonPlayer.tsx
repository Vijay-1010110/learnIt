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
      {/* Background Decorative Light SVG Shapes */}
      <div className={styles.bgShapesWrapper}>
        {/* Top-Right Orbit Ring */}
        <svg className={styles.bgShapeTopRight} width="400" height="400" viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="160" stroke="rgba(99, 102, 241, 0.12)" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="100" stroke="rgba(168, 85, 247, 0.15)" strokeWidth="1" />
          <circle cx="340" cy="200" r="6" fill="rgba(99, 102, 241, 0.3)" />
          <polygon points="200,90 210,105 190,105" fill="rgba(56, 189, 248, 0.25)" />
        </svg>

        {/* Bottom-Left Geometry Grid */}
        <svg className={styles.bgShapeBottomLeft} width="450" height="450" viewBox="0 0 450 450" fill="none">
          <circle cx="150" cy="300" r="220" stroke="rgba(56, 189, 248, 0.08)" strokeWidth="1.5" />
          <path d="M50 400 L250 200 M50 200 L250 400" stroke="rgba(99, 102, 241, 0.08)" strokeWidth="1" strokeDasharray="4 4" />
          <rect x="235" y="185" width="30" height="30" rx="6" stroke="rgba(236, 72, 153, 0.15)" strokeWidth="1.5" transform="rotate(45 250 200)" />
        </svg>
      </div>

      {/* Top Header & Progress Bar */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          {/* Left: Back Button & Lesson Info */}
          <div className={styles.headerLeft}>
            <Link 
              href={`/courses/${lesson.chapter.course.id}`}
              className={styles.closeButton}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              <span className={styles.hideMobile}>Back to Course</span>
            </Link>
            <div className={styles.headerTitle}>
              <div className={styles.titleRow}>
                <span className={styles.chapterBadge}>{lesson.chapter.title}</span>
                <h2 className={styles.lessonHeading}>{lesson.title}</h2>
              </div>
            </div>
          </div>

          {/* Center: Segmented Progress Bar */}
          <div className={styles.progressContainer}>
            {slides.map((s, idx) => (
              <div 
                key={s.id} 
                className={`${styles.progressTrack} ${idx <= currentIndex ? styles.progressTrackActive : ''}`}
              />
            ))}
          </div>

          {/* Right: Language Selector & Slide Counter */}
          <div className={styles.headerRight}>
            {Object.keys(alternateLessons).length > 0 && (
              <div className={styles.langSelectorContainer}>
                <span className={styles.langLabel}>Language:</span>
                <select 
                  value="current"
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val && val !== 'current') {
                      window.location.href = `/lessons/${val}`;
                    }
                  }}
                  className={styles.langSelect}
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
            <div className={styles.slideCounterPill}>
              {currentIndex + 1} / {slides.length}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area (Split Screen) */}
      <main className={`container ${styles.mainContent}`} style={layoutStyles}>
        
        {/* Left: Theory/Markdown Panel */}
        <div className={hasSandbox ? styles.theoryPanel : styles.theoryPanelFull}>
          <svg className={styles.cardCornerShape} width="100" height="100" viewBox="0 0 100 100" fill="none">
            <path d="M100 0 L100 100 L0 100" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="80" cy="20" r="14" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1" />
            <circle cx="80" cy="20" r="3" fill="#6366f1" opacity="0.5" />
          </svg>
          <div className={styles.cardHeaderTag}>
            <span className={styles.cardDotTheory} />
            <span>LEARNING CONCEPT</span>
          </div>
          <div style={{ fontSize: '1.05rem', lineHeight: '1.85', position: 'relative', zIndex: 2 }}>
            <MarkdownRenderer content={currentSlide.content} language={lesson.chapter.course.language} />
          </div>
        </div>

        {/* Right: Interactive Sandbox Panel */}
        {hasSandbox && (
          <div className={styles.sandboxPanel}>
            <svg className={styles.cardCornerShape} width="100" height="100" viewBox="0 0 100 100" fill="none">
              <rect x="55" y="10" width="35" height="35" rx="6" stroke="rgba(56, 189, 248, 0.18)" strokeWidth="1" transform="rotate(15 72 27)" />
              <circle cx="72" cy="27" r="3.5" fill="#38bdf8" opacity="0.6" />
            </svg>
            <div className={styles.cardHeaderTag}>
              <span className={styles.cardDotInteractive} />
              <span>INTERACTIVE PLAYGROUND</span>
            </div>
            {/* Key trick: we use a React key based on slide ID to force remount the sandbox config. */}
            <div key={currentSlide.id} style={{ width: '100%', position: 'relative', zIndex: 2 }}>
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
