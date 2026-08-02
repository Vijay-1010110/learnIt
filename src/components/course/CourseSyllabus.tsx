'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronDown, 
  ChevronRight, 
  CheckCircle2, 
  PlayCircle, 
  Circle, 
  Clock, 
  Layers, 
  Sparkles 
} from 'lucide-react';
import styles from '@/app/(user)/courses/page.module.css';

interface LessonData {
  id: string;
  title: string;
  order: number;
  _count?: {
    slides: number;
  };
}

interface ChapterData {
  id: string;
  title: string;
  order: number;
  lessons: LessonData[];
}

interface CourseSyllabusProps {
  courseId: string;
  chapters: ChapterData[];
  isEnrolled: boolean;
  progressData: Record<string, any>;
  firstUncompletedLessonId: string | null;
  lastVisitedLessonId: string | null;
}

export default function CourseSyllabus({
  courseId,
  chapters,
  isEnrolled,
  progressData,
  firstUncompletedLessonId,
  lastVisitedLessonId,
}: CourseSyllabusProps) {
  const STORAGE_KEY = `learnit_syllabus_open_${courseId}`;

  // Determine which chapters contain the current or active lesson so they can be expanded by default
  const getInitialOpenChapters = () => {
    const openState: Record<string, boolean> = {};
    chapters.forEach((chap) => {
      const hasActive = chap.lessons.some(
        (l) => l.id === firstUncompletedLessonId || l.id === lastVisitedLessonId
      );
      // Default open if it contains the active/next lesson, or default open the first chapter if non-enrolled
      openState[chap.id] = hasActive || chapters.length === 1;
    });
    // If no active chapter found, open the first chapter by default
    if (Object.keys(openState).length === 0 || !Object.values(openState).some(Boolean)) {
      if (chapters[0]) {
        openState[chapters[0].id] = true;
      }
    }
    return openState;
  };

  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(getInitialOpenChapters);

  // Load saved expand/collapse preference from localStorage after initial render
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setOpenChapters((prev) => ({
            ...prev,
            ...parsed,
          }));
        }
      }
    } catch (e) {
      // Storage unavailable or disabled
    }
  }, [STORAGE_KEY]);

  const updateOpenChapters = (nextState: Record<string, boolean>) => {
    setOpenChapters(nextState);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (e) {
      // Storage unavailable
    }
  };

  const toggleChapter = (chapterId: string) => {
    const nextState = {
      ...openChapters,
      [chapterId]: !openChapters[chapterId],
    };
    updateOpenChapters(nextState);
  };

  const isAllExpanded = chapters.every((c) => openChapters[c.id]);

  const toggleAll = () => {
    const nextStateBool = !isAllExpanded;
    const nextState: Record<string, boolean> = {};
    chapters.forEach((c) => {
      nextState[c.id] = nextStateBool;
    });
    updateOpenChapters(nextState);
  };

  const totalLessons = chapters.reduce((acc, c) => acc + c.lessons.length, 0);
  const completedLessons = Object.values(progressData).filter(
    (v) => v === true || v?.completed === true
  ).length;

  return (
    <div className={styles.syllabusCard}>
      {/* Syllabus Header Bar */}
      <div className={styles.syllabusTopBar}>
        <div>
          <h2 className={styles.syllabusTitle} style={{ margin: 0 }}>
            Course Curriculum
          </h2>
          <p className={styles.syllabusSubtitle}>
            {chapters.length} Modules &bull; {totalLessons} Interactive Lessons
          </p>
        </div>

        <div className={styles.syllabusActions}>
          <button onClick={toggleAll} className={styles.expandAllBtn}>
            {isAllExpanded ? (
              <>
                <ChevronDown size={16} /> Collapse All
              </>
            ) : (
              <>
                <ChevronRight size={16} /> Expand All
              </>
            )}
          </button>
        </div>
      </div>

      {/* Chapters Accordions */}
      <div className={styles.chapterAccordionList}>
        {chapters.map((chapter, chapIdx) => {
          const isOpen = !!openChapters[chapter.id];
          const chapLessons = chapter.lessons;
          const chapCompleted = chapLessons.filter(
            (l) => progressData[l.id] === true || progressData[l.id]?.completed === true
          ).length;
          const chapTotal = chapLessons.length;
          const chapPercent = chapTotal === 0 ? 0 : Math.round((chapCompleted / chapTotal) * 100);
          const isChapDone = chapPercent === 100 && chapTotal > 0;
          const hasActiveLesson = chapLessons.some(
            (l) => l.id === firstUncompletedLessonId || l.id === lastVisitedLessonId
          );

          return (
            <div
              key={chapter.id}
              className={`${styles.chapterAccordionItem} ${
                hasActiveLesson ? styles.chapterAccordionActive : ''
              }`}
            >
              {/* Accordion Header Button */}
              <button
                onClick={() => toggleChapter(chapter.id)}
                className={styles.chapterHeaderBtn}
                aria-expanded={isOpen}
              >
                <div className={styles.chapterHeaderLeft}>
                  <div className={styles.chapterChevron}>
                    {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </div>
                  <div className={styles.chapterBadgeNumber}>
                    Module {chapIdx + 1}
                  </div>
                  <h3 className={styles.chapterTitleText}>{chapter.title}</h3>
                </div>

                <div className={styles.chapterHeaderRight}>
                  {isEnrolled && (
                    <div className={styles.chapterProgressPill}>
                      <span
                        className={
                          isChapDone
                            ? styles.progressTextGreen
                            : hasActiveLesson
                            ? styles.progressTextYellow
                            : styles.progressTextMuted
                        }
                      >
                        {chapCompleted}/{chapTotal} Done
                      </span>
                      <div className={styles.miniProgressBar}>
                        <div
                          className={styles.miniProgressFill}
                          style={{
                            width: `${chapPercent}%`,
                            backgroundColor: isChapDone
                              ? '#10b981'
                              : hasActiveLesson
                              ? '#f59e0b'
                              : '#64748b',
                          }}
                        />
                      </div>
                    </div>
                  )}
                  {!isEnrolled && (
                    <span className={styles.lessonCountText}>
                      {chapTotal} {chapTotal === 1 ? 'lesson' : 'lessons'}
                    </span>
                  )}
                  <span className={styles.chapterToggleBadge}>
                    {isOpen ? 'Collapse' : 'Expand'}
                  </span>
                </div>
              </button>

              {/* Accordion Body (Lessons List) */}
              {isOpen && (
                <div className={styles.chapterLessonsContainer}>
                  {chapLessons.map((lesson) => {
                    const isCompleted =
                      isEnrolled &&
                      (progressData[lesson.id] === true || progressData[lesson.id]?.completed === true);
                    const isFirstUncompleted =
                      isEnrolled && lesson.id === firstUncompletedLessonId;
                    const isLastVisited =
                      isEnrolled && lesson.id === lastVisitedLessonId;
                    const isActive = isFirstUncompleted || isLastVisited;

                    const slideCount = lesson._count?.slides || 0;
                    const timeEstimate = Math.max(1, slideCount) * 3;

                    return (
                      <Link
                        key={lesson.id}
                        href={`/lessons/${lesson.id}`}
                        className={`${styles.compactLessonRow} ${
                          isCompleted
                            ? styles.lessonRowCompleted
                            : isActive
                            ? styles.lessonRowActive
                            : ''
                        }`}
                      >
                        <div className={styles.lessonRowLeft}>
                          {/* Status Icon */}
                          <div className={styles.lessonStatusIcon}>
                            {isCompleted ? (
                              <CheckCircle2 size={18} className={styles.iconGreen} />
                            ) : isActive ? (
                              <PlayCircle size={18} className={styles.iconYellow} />
                            ) : (
                              <Circle size={18} className={styles.iconMuted} />
                            )}
                          </div>

                          <div className={styles.lessonTitleWrapper}>
                            <span className={styles.lessonRowTitle}>{lesson.title}</span>
                            {isActive && (
                              <span className={styles.upNextBadge}>
                                {isLastVisited ? 'LAST VISITED' : 'UP NEXT'}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className={styles.lessonRowRight}>
                          <div className={styles.lessonMetaItem}>
                            <Layers size={13} />
                            <span>{slideCount} slides</span>
                          </div>
                          <div className={styles.lessonMetaItem}>
                            <Clock size={13} />
                            <span>{timeEstimate}m</span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}

                  {chapLessons.length === 0 && (
                    <div className={styles.emptyLessonsText}>
                      No lessons in this module yet.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {chapters.length === 0 && (
          <div style={{ color: '#a1a1aa', padding: '2rem', textAlign: 'center' }}>
            Syllabus is currently being finalized.
          </div>
        )}
      </div>
    </div>
  );
}
