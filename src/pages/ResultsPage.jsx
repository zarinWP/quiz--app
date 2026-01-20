import React from 'react';
import '../styles/ResultsPage.css';

function ResultsPage({ results, onBackHome }) {
  const percentage = results.score;
  let resultMessage = '';
  let resultClass = '';

  if (percentage >= 90) {
    resultMessage = '🌟 Outstanding!';
    resultClass = 'excellent';
  } else if (percentage >= 80) {
    resultMessage = '👏 Great Job!';
    resultClass = 'good';
  } else if (percentage >= 70) {
    resultMessage = '✓ Good Work!';
    resultClass = 'decent';
  } else if (percentage >= 60) {
    resultMessage = '📚 Keep Learning!';
    resultClass = 'fair';
  } else {
    resultMessage = '💪 Try Again!';
    resultClass = 'poor';
  }

  return (
    <div className="results-page">
      <div className={`results-container ${resultClass}`}>
        <div className="results-header">
          <h2>Quiz Complete!</h2>
          <h3 className="quiz-title">{results.quizTitle}</h3>
          <p className="creator">By {results.creatorName}</p>
        </div>

        <div className="score-section">
          <div className={`score-circle ${resultClass}`}>
            <div className="score-value">{results.score}%</div>
          </div>

          <h3 className={`result-message ${resultClass}`}>{resultMessage}</h3>

          <div className="score-details">
            <div className="detail-item">
              <span className="detail-label">Correct Answers:</span>
              <span className="detail-value">{results.correctAnswers}/{results.totalQuestions}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Total Questions:</span>
              <span className="detail-value">{results.totalQuestions}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Accuracy:</span>
              <span className="detail-value">{results.score}%</span>
            </div>
          </div>
        </div>

        <div className="progress-bar-results">
          <div className="progress-fill-results" style={{ width: `${results.score}%` }}></div>
        </div>

        <div className="results-actions">
          <button className="btn btn-primary btn-lg" onClick={onBackHome}>
            Take Another Quiz
          </button>
          <button className="btn btn-secondary btn-lg" onClick={onBackHome}>
            Create a Quiz
          </button>
        </div>

        <div className="feedback-section">
          <h4>Quiz Information</h4>
          <p>Created by: <strong>{results.creatorName}</strong></p>
          <p>Total Questions: <strong>{results.totalQuestions}</strong></p>
          
          <div className="encouragement">
            {percentage >= 80 ? (
              <>
                <p>🎉 Excellent performance! You clearly have a strong understanding of this topic.</p>
                <p>Share your success and challenge your friends to take the same quiz!</p>
              </>
            ) : percentage >= 60 ? (
              <>
                <p>📖 Good effort! Review the material and try the quiz again to improve your score.</p>
                <p>Each attempt helps strengthen your knowledge!</p>
              </>
            ) : (
              <>
                <p>💡 Don't give up! This is a learning opportunity. Review the topics and try again.</p>
                <p>Every great learner stumbles before they soar!</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;
