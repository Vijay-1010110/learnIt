'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { Code, Users, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './page.module.css';

export default function RoadmapSwimlane({ roadmap, dict }: { roadmap: any, dict: any }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = (key: string) => dict?.explore?.[key] || key;

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      // Disable horizontal scroll hijacking on mobile/tablet views where phases are stacked vertically
      if (window.innerWidth <= 900) return;

      // If it's a horizontal scroll (e.g. trackpad), let it be
      if (e.deltaY === 0 || Math.abs(e.deltaX) > 0) return;

      const isAtLeft = el.scrollLeft === 0;
      const isAtRight = Math.abs(el.scrollWidth - el.scrollLeft - el.clientWidth) < 1;

      // If scrolling up and at the left edge, let the page scroll up
      if (e.deltaY < 0 && isAtLeft) return;
      
      // If scrolling down and at the right edge, let the page scroll down
      if (e.deltaY > 0 && isAtRight) return;

      // Convert vertical scroll to horizontal scroll
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.roadmapSwimlane}>
      <div className={styles.roadmapHeader}>
        <div>
          <h2 className={styles.roadmapTitle}>{roadmap.title}</h2>
          <p className={styles.roadmapDescription}>{roadmap.description}</p>
        </div>
        <div className={styles.scrollButtons}>
          <button onClick={scrollLeft} className={styles.scrollBtn} aria-label="Scroll left">
            <ChevronLeft size={24} />
          </button>
          <button onClick={scrollRight} className={styles.scrollBtn} aria-label="Scroll right">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
      
      <div className={styles.swimlaneScroll} ref={scrollRef}>
        {roadmap.levels.map((level: any, lvlIdx: number) => (
          <div key={level.id} className={styles.levelColumn}>
            <h3 className={styles.levelTitle}>
              <span className={styles.levelBadge}>{t('phase')} {lvlIdx + 1}</span>
              {level.title}
            </h3>
            
            <div className={styles.levelCourses}>
              {level.courses.map((course: any) => (
                <Link href={`/courses/${course.id}`} key={course.id} className={styles.courseSquareCard}>
                  <div className={styles.courseSquareHeader}>
                    <div className={styles.courseIconWrap}>
                      <Code size={20} className={styles.courseIcon} />
                    </div>
                    <span className={styles.courseStats}>
                      <Users size={14} /> {course.views}
                    </span>
                  </div>
                  <h4 className={styles.courseSquareTitle}>{course.title}</h4>
                  <p className={styles.courseSquareDesc}>{course.description}</p>
                  
                  <div className={styles.courseSquareFooter}>
                    <div className={styles.courseSquareMeta}>
                      <BookOpen size={14} />
                      <span>{course.totalChapters} {t('chapters')}</span>
                    </div>
                    <span className={styles.courseSquarePrice}>
                      {course.pricingType === 'FREE' ? t('free') : `$${course.price}`}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
