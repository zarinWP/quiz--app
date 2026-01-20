import React from 'react';
import QuizCard from '../components/QuizCard';
import '../styles/HomePage.css';

function HomePage({ quizzes, currentUser, onSelectQuiz, onCreateQuiz, onGiveQuiz, onLogout }) {
  const userQuizzes = quizzes.filter(q => q.creatorId === currentUser.id);
  
  return (
    <div className="home-page">
      <div className="hero-section">
        <h2>Welcome, {currentUser.name}! 👋</h2>
        <p>Create amazing quizzes and test your knowledge with quizzes from other users</p>
        
        <div className="action-buttons">
          <button className="btn btn-primary btn-lg" onClick={onCreateQuiz}>
            ✏️ Create Quiz (Max 10 Questions)
          </button>
          <button className="btn btn-secondary btn-lg" onClick={onGiveQuiz}>
            🎯 Give a Quiz Test
          </button>
          <button className="btn btn-outline btn-lg" onClick={onLogout}>
            🚪 Sign Out
          </button>
        </div>
      </div>

      {userQuizzes.length > 0 && (
        <div className="my-quizzes-section">
          <h3>📚 Your Quizzes ({userQuizzes.length})</h3>
          <div className="quiz-grid">
            {userQuizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                isCreator={true}
                onSelect={onSelectQuiz}
                isMyQuiz={true}
              />
            ))}
          </div>
        </div>
      )}

      <div className="quizzes-section">
        <h3>📖 All Available Quizzes ({quizzes.length})</h3>
        {quizzes.length === 0 ? (
          <div className="empty-state">
            <p>No quizzes available yet. Be the first to create one!</p>
          </div>
        ) : (
          <div className="quiz-grid">
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                isCreator={quiz.creatorId === currentUser.id}
                onSelect={onSelectQuiz}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
