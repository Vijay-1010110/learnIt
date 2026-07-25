'use client';
import { useState, useMemo, useEffect } from 'react';
import MarkdownRenderer from '../MarkdownRenderer';
import { useAudio } from '@/hooks/useAudio';
import styles from './QuizEngine.module.css';
import confetti from 'canvas-confetti';
import { CheckCircle2 } from 'lucide-react';

export default function QuizEngine({ config }: { config: any }) {
  // Support both single quiz (legacy) and multiple quizzes
  const quizzes = useMemo(() => {
    if (config.quizzes && Array.isArray(config.quizzes)) return config.quizzes;
    if (config.quiz) return [config.quiz];
    return [];
  }, [config]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const { playSuccess, playError } = useAudio();

  // Reset state when config changes
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedIds([]);
    setIsSubmitted(false);
    setIsQuizComplete(false);
  }, [config]);

  if (!quizzes || quizzes.length === 0) return <div className="card">Invalid Quiz Configuration</div>;

  const currentQuiz = quizzes[currentIndex];
  const isMultipleChoice = currentQuiz.type === 'MULTIPLE_CHOICE';

  const handleSelect = (id: string) => {
    if (isSubmitted) return; // Prevent changing answer after submit

    if (isMultipleChoice) {
      setSelectedIds([id]);
    } else {
      setSelectedIds(prev => 
        prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      );
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const handleRetry = () => {
    setIsSubmitted(false);
    setSelectedIds([]);
  };

  const handleNext = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsSubmitted(false);
      setSelectedIds([]);
    } else {
      setIsQuizComplete(true);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#3b82f6', '#a855f7']
      });
      playSuccess();
    }
  };

  const checkAnswer = () => {
    const correctIds = currentQuiz.options.filter((o: any) => o.isCorrect).map((o: any) => o.id);
    if (selectedIds.length !== correctIds.length) return false;
    return selectedIds.every(id => correctIds.includes(id));
  };

  // Only calculate isCorrect if submitted, to avoid premature evaluation
  const isCorrect = isSubmitted ? checkAnswer() : null;

  useEffect(() => {
    if (isSubmitted) {
      if (isCorrect) {
        playSuccess();
      } else {
        playError();
      }
    }
  }, [isSubmitted, isCorrect, playSuccess, playError]);

  if (isQuizComplete) {
    return (
      <div className={styles.quizWrapper} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', textAlign: 'center' }}>
        <CheckCircle2 size={64} color="#22c55e" style={{ marginBottom: '1rem' }} />
        <h2 style={{ color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>Quiz Complete!</h2>
        <p style={{ color: '#94a3b8', margin: 0 }}>Excellent work. You nailed every question.</p>
        <button 
          className="btn btn-primary" 
          style={{ marginTop: '2rem' }}
          onClick={() => {
            setCurrentIndex(0);
            setIsQuizComplete(false);
            setIsSubmitted(false);
            setSelectedIds([]);
          }}
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className={styles.quizWrapper}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Question {currentIndex + 1} of {quizzes.length}
        </span>
      </div>

      <div className={styles.questionContainer}>
        <MarkdownRenderer content={currentQuiz.question} />
      </div>

      <div className={styles.optionsList}>
        {currentQuiz.options.map((option: any) => {
          const isSelected = selectedIds.includes(option.id);
          let optionClass = styles.optionCard;
          
          if (isSelected) optionClass += ` ${styles.selected}`;
          if (isSubmitted) {
            if (isSelected && option.isCorrect) {
              optionClass += ` ${styles.correctOption}`;
            } else if (isSelected && !option.isCorrect) {
              optionClass += ` ${styles.wrongOption}`;
            }
          }

          return (
            <div key={option.id} className={styles.optionWrapper}>
              <button 
                className={optionClass}
                onClick={() => handleSelect(option.id)}
                disabled={isSubmitted}
              >
                <div className={styles.inputIndicator}>
                  {isMultipleChoice ? (
                    <div className={styles.radio}>
                      {isSelected && <div className={styles.radioInner} />}
                    </div>
                  ) : (
                    <div className={styles.checkbox}>
                      {isSelected && <span className={styles.checkboxInner}>✓</span>}
                    </div>
                  )}
                </div>
                <div className={styles.optionContent}>
                  <MarkdownRenderer content={option.text} />
                </div>
              </button>
              
              {/* Explanation Dropdown if submitted and selected */}
              {isSubmitted && isSelected && option.explanation && (
                <div className={`${styles.explanation} ${option.isCorrect ? styles.explanationCorrect : styles.explanationWrong}`}>
                  <strong>{option.isCorrect ? 'Correct!' : 'Not quite.'}</strong> <MarkdownRenderer content={option.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.footer}>
        {!isSubmitted ? (
          <button 
            className={`btn btn-primary ${styles.submitButton}`} 
            onClick={handleSubmit}
            disabled={selectedIds.length === 0}
          >
            Submit Answer
          </button>
        ) : (
          <div className={styles.resultArea}>
            <div className={isCorrect ? styles.successMessage : styles.errorMessage}>
              {isCorrect ? '🎉 You got it right!' : "🤔 Let's review and try again."}
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              {!isCorrect && (
                <button className="btn btn-secondary" onClick={handleRetry} style={{ flex: 1 }}>
                  Try Again
                </button>
              )}
              {isCorrect && (
                <button className="btn btn-primary" onClick={handleNext} style={{ flex: 1 }}>
                  {currentIndex < quizzes.length - 1 ? 'Next Question ➔' : 'Finish Quiz ➔'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
