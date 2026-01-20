import React, { useState } from 'react';
import '../styles/TakeQuizPage.css';

function TakeQuizPage({ quiz, onSubmit }) {
  const [answers, setAnswers] = useState(new Array(quiz.questions.length).fill(null));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleAnswerSelect = (optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const goToNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSubmit = () => {
    const unanswered = answers.filter(a => a === null).length;
    if (unanswered > 0) {
      alert(`You have ${unanswered} unanswered question(s). Please answer all questions before submitting.`);
      return;
    }
    setShowConfirmation(true);
  };

  const confirmSubmit = () => {
    onSubmit(answers);
  };

  const question = quiz.questions[currentQuestion];
  const answered = answers[currentQuestion] !== null;

  return (
    <div className="take-quiz-page">
      <div className="quiz-header">
        <h2>{quiz.title}</h2>
        <p>By {quiz.creatorName}</p>
      </div>

      <div className="quiz-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}></div>
        </div>
        <p className="progress-text">Question {currentQuestion + 1} of {quiz.questions.length}</p>

        <div className="question-content">
          <h3>{question.question}</h3>

          <div className="options">
            {question.options.map((option, index) => (
              <label key={index} className={`option ${answers[currentQuestion] === index ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="answer"
                  value={index}
                  checked={answers[currentQuestion] === index}
                  onChange={() => handleAnswerSelect(index)}
                />
                <span className="option-text">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="navigation-buttons">
          <button
            className="btn btn-outline"
            onClick={goToPrevious}
            disabled={currentQuestion === 0}
          >
            ← Previous
          </button>

          <div className="answer-status">
            {answered ? (
              <span className="answered">✓ Answered</span>
            ) : (
              <span className="not-answered">○ Not Answered</span>
            )}
          </div>

          {currentQuestion < quiz.questions.length - 1 ? (
            <button className="btn btn-secondary" onClick={goToNext}>
              Next →
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleSubmit}>
              Submit Quiz
            </button>
          )}
        </div>

        <div className="question-overview">
          <h4>Question Overview</h4>
          <div className="question-dots">
            {quiz.questions.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentQuestion ? 'active' : ''} ${answers[index] !== null ? 'answered' : ''}`}
                onClick={() => setCurrentQuestion(index)}
                title={`Question ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {showConfirmation && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Confirm Submission</h3>
            <p>Are you sure you want to submit your answers?</p>
            <p className="unanswered-count">You have answered all {quiz.questions.length} questions.</p>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={confirmSubmit}>
                Yes, Submit
              </button>
              <button className="btn btn-outline" onClick={() => setShowConfirmation(false)}>
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TakeQuizPage;
