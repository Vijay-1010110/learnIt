'use client';
import { useState, useMemo, useEffect } from 'react';
import MarkdownRenderer from '../MarkdownRenderer';
import { useAudio } from '@/hooks/useAudio';
import { useSandboxStore } from '@/store/sandboxStore';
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
  const [wrongGuessedIds, setWrongGuessedIds] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [hasSubmittedError, setHasSubmittedError] = useState(false);
  const { playSuccess, playError } = useAudio();
  const setQuizCompleted = useSandboxStore(state => state.setQuizCompleted);

  const configString = JSON.stringify(config);

  // Reset state when config changes
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedIds([]);
    setWrongGuessedIds([]);
    setIsSubmitted(false);
    setIsQuizFinished(false);
    setHasSubmittedError(false);
    setQuizCompleted(false);
  }, [configString, setQuizCompleted]);

  if (!quizzes || quizzes.length === 0) return <div className="card">Invalid Quiz Configuration</div>;

  const currentQuiz = quizzes[currentIndex];
  const isMultipleChoice = currentQuiz.type === 'MULTIPLE_CHOICE';

  const handleSelect = (id: string) => {
    if (isSubmitted) return; // Prevent changing answer after submit
    if (wrongGuessedIds.includes(id)) return; // Prevent re-selecting a known wrong answer

    setHasSubmittedError(false);

    if (isMultipleChoice) {
      setSelectedIds([id]);
    } else {
      setSelectedIds(prev => 
        prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      );
    }
  };

  const checkAnswer = () => {
    const correctIds = currentQuiz.options.filter((o: any) => o.isCorrect).map((o: any) => o.id);
    if (selectedIds.length !== correctIds.length) return false;
    return selectedIds.every(id => correctIds.includes(id));
  };

  const handleSubmit = () => {
    const isCorrect = checkAnswer();
    
    if (isCorrect) {
      setIsSubmitted(true);
      setQuizCompleted(true);
      setHasSubmittedError(false);
      playSuccess();
    } else {
      // Add only explicitly incorrect selections to wrong guesses
      const actuallyWrongIds = selectedIds.filter(id => {
        const opt = currentQuiz.options.find((o: any) => o.id === id);
        return opt && !opt.isCorrect;
      });
      setWrongGuessedIds(prev => [...new Set([...prev, ...actuallyWrongIds])]);
      setHasSubmittedError(true);
      if (isMultipleChoice) {
        setSelectedIds([]);
      }
      playError();
    }
  };

  const handleNext = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsSubmitted(false);
      setSelectedIds([]);
      setWrongGuessedIds([]);
      setHasSubmittedError(false);
      setQuizCompleted(false);
    } else {
      setIsQuizFinished(true);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#3b82f6', '#a855f7']
      });
      playSuccess();
    }
  };

  // Auto-reveal if only 1 option left (for MULTIPLE_CHOICE only)
  useEffect(() => {
    if (isMultipleChoice && !isSubmitted) {
      const remainingOptions = currentQuiz.options.filter((o: any) => !wrongGuessedIds.includes(o.id));
      if (remainingOptions.length === 1) {
         setSelectedIds([remainingOptions[0].id]);
         setIsSubmitted(true);
         setQuizCompleted(true);
         playSuccess();
      }
    }
  }, [wrongGuessedIds, isMultipleChoice, isSubmitted, currentQuiz, setQuizCompleted, playSuccess]);

  if (isQuizFinished) {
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
            setIsQuizFinished(false);
            setIsSubmitted(false);
            setSelectedIds([]);
            setQuizCompleted(false);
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
          const isWrongGuessed = wrongGuessedIds.includes(option.id);
          let optionClass = styles.optionCard;
          
          if (isSelected) optionClass += ` ${styles.selected}`;
          if (isWrongGuessed) optionClass += ` ${styles.wrongOption}`;
          
          if (isSubmitted) {
            if (option.isCorrect) {
              optionClass += ` ${styles.correctOption}`;
            }
          }

          return (
            <div key={option.id} className={optionClass}>
              <div 
                className={styles.optionClickArea}
                onClick={() => {
                  if (!isSubmitted) handleSelect(option.id);
                }}
                style={{ cursor: isSubmitted ? 'default' : 'pointer' }}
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
              </div>
              
              {/* Inline Explanation */}
              {((isSubmitted && option.isCorrect && option.explanation) || 
                (isWrongGuessed && option.explanation && !option.isCorrect)) && (
                <div className={styles.explanationInline}>
                  <MarkdownRenderer content={option.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.footer}>
        {!isSubmitted ? (
          <div style={{ width: '100%' }}>
            {hasSubmittedError && (
               <div className={styles.errorMessage} style={{ marginBottom: '1rem', textAlign: 'center' }}>
                 🤔 That wasn't it. Try another option!
               </div>
            )}
            <button 
              className={`btn btn-primary ${styles.submitButton}`} 
              onClick={handleSubmit}
              disabled={selectedIds.length === 0}
            >
              Submit Answer
            </button>
          </div>
        ) : (
          <div className={styles.resultArea}>
            <div className={styles.successMessage}>
              🎉 You got it right!
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button className="btn btn-primary" onClick={handleNext} style={{ flex: 1 }}>
                {currentIndex < quizzes.length - 1 ? 'Next Question ➔' : 'Finish Quiz ➔'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
