import React from 'react';
import '../styles/QuizCard.css';

function QuizCard({ quiz, isCreator, onSelect }) {
  return (
    <div className="quiz-card">
      <div className="quiz-card-header">
        <h3>{quiz.title}</h3>
        {isCreator && <span className="creator-badge">👤 Your Quiz</span>}
      </div>

      <p className="quiz-description">{quiz.description}</p>

      <div className="quiz-meta">
        <div className="meta-item">
          <span className="meta-label">📝 Questions:</span>
          <span className="meta-value">{quiz.questions.length}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">👤 Creator:</span>
          <span className="meta-value">{quiz.creatorName}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">📅 Created:</span>
          <span className="meta-value">{quiz.createdAt}</span>
        </div>
      </div>

      <button 
        className="btn btn-primary btn-block"
        onClick={() => onSelect(quiz)}
      >
        Take Quiz →
      </button>
    </div>
  );
}

export default QuizCard;
