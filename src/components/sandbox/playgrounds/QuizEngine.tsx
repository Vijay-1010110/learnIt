'use client';
import { useState, useMemo } from 'react';
import MarkdownRenderer from '../MarkdownRenderer';
import styles from './QuizEngine.module.css';

export default function QuizEngine({ config }: { config: any }) {
  const quiz = config.quiz;
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!quiz) return <div className="card">Invalid Quiz Configuration</div>;

  const isMultipleChoice = quiz.type === 'MULTIPLE_CHOICE';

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

  const checkAnswer = () => {
    const correctIds = quiz.options.filter((o: any) => o.isCorrect).map((o: any) => o.id);
    if (selectedIds.length !== correctIds.length) return false;
    return selectedIds.every(id => correctIds.includes(id));
  };

  const isCorrect = isSubmitted ? checkAnswer() : null;

  return (
    <div className={styles.quizWrapper}>
      <div className={styles.questionContainer}>
        <MarkdownRenderer content={quiz.question} />
      </div>

      <div className={styles.optionsList}>
        {quiz.options.map((option: any) => {
          const isSelected = selectedIds.includes(option.id);
          let optionClass = styles.optionCard;
          
          if (isSelected) optionClass += ` ${styles.selected}`;
          if (isSubmitted) {
            if (option.isCorrect) {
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
              {isCorrect ? '🎉 You got it right!' : '🤔 Let\'s review and try again.'}
            </div>
            {!isCorrect && (
              <button className="btn btn-secondary" onClick={handleRetry}>
                Try Again
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
