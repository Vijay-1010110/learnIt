'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MarkdownRenderer from '@/components/sandbox/MarkdownRenderer';
import DynamicSandboxLoader from '@/components/sandbox/DynamicSandboxLoader';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { completeLesson } from '@/actions/student';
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
    course: { id: string; title: string };
  };
  slides: Slide[];
};

export default function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);
  const router = useRouter();

  const slides = lesson.slides;
  const currentSlide = slides[currentIndex];
  
  // Progress calculation
  const progressPercent = ((currentIndex + 1) / slides.length) * 100;
  const isLastSlide = currentIndex === slides.length - 1;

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
        router.push(`/courses/${lesson.chapter.course.id}`);
      }, 2000);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  // Scroll to top when slide changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIndex]);

  if (!currentSlide) return null;

  const hasSandbox = !!currentSlide.sandboxConfigJson && currentSlide.sandboxConfigJson.length > 5;

  return (
    <div className={styles.playerWrapper}>
      
      {/* Top Header & Progress Bar */}
      <header className={`app-header ${styles.header}`}>
        <div className={styles.headerContent}>
          <Link 
            href={`/courses/${lesson.chapter.course.id}`}
            className={styles.closeButton}
          >
            &times;
          </Link>
          <div className={styles.headerTitle}>
            <h2 style={{ fontSize: '1rem', margin: 0 }}>{lesson.chapter.title}</h2>
            <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>{lesson.title}</p>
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

        <div style={{ flex: 1, textAlign: 'right', fontWeight: 500, color: 'var(--text-secondary)' }}>
          {currentIndex + 1} / {slides.length}
        </div>
      </header>

      {/* Main Content Area (Split Screen) */}
      <main className={`container ${styles.mainContent}`}>
        
        {/* Left: Theory/Markdown */}
        <div className={hasSandbox ? styles.theoryPanel : styles.theoryPanelFull}>
          <div style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            <MarkdownRenderer content={currentSlide.content} />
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
        <div className={`container ${styles.bottomNavContent}`}>
          
          <button 
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={styles.backButton}
            style={{
              cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
              color: currentIndex === 0 ? 'var(--text-secondary)' : 'var(--text-primary)',
              opacity: currentIndex === 0 ? 0.5 : 1,
            }}
          >
            &larr; Back
          </button>

          <button 
          className={`btn ${isLastSlide ? 'btn-primary' : 'btn-outline'}`}
          onClick={handleNext}
          disabled={isCompleting}
          style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}
        >
          {isCompleting ? 'Completing...' : (isLastSlide ? 'Complete Lesson 🎉' : 'Continue ➔')}
        </button>

        </div>
      </div>
      
    </div>
  );
}
