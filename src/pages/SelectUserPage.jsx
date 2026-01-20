import React from 'react';
import '../styles/SelectUserPage.css';

function SelectUserPage({ users, quizzes, currentUser, onSelectUser, onCancel }) {
  // Get all users who have created quizzes
  const usersWithQuizzes = users.filter(user => 
    quizzes.some(quiz => quiz.creatorId === user.id) && user.id !== currentUser.id
  );

  return (
    <div className="select-user-page">
      <div className="select-user-container">
        <div className="select-header">
          <h2>📝 Select a User's Quiz</h2>
          <p>Choose from quizzes created by other users</p>
        </div>

        {usersWithQuizzes.length === 0 ? (
          <div className="no-quizzes">
            <p>No other users have created quizzes yet.</p>
            <p>Be the first to create a quiz or wait for others to create one!</p>
          </div>
        ) : (
          <div className="users-grid">
            {usersWithQuizzes.map((user) => {
              const userQuizzes = quizzes.filter(q => q.creatorId === user.id);
              return (
                <div key={user.id} className="user-card">
                  <div className="user-avatar">
                    <span>{user.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="user-details">
                    <h3>{user.name}</h3>
                    <p className="user-email">{user.email}</p>
                    <p className="quiz-count">📚 {userQuizzes.length} quiz{userQuizzes.length !== 1 ? 'zes' : ''}</p>
                    <div className="quiz-list">
                      {userQuizzes.map((quiz) => (
                        <div key={quiz.id} className="quiz-item">
                          <span className="quiz-title">{quiz.title}</span>
                          <span className="question-count">{quiz.questions.length} Q</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button 
                    className="btn btn-primary"
                    onClick={() => onSelectUser(user)}
                  >
                    View Quizzes →
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <button className="btn btn-outline" onClick={onCancel}>
          ← Back
        </button>
      </div>
    </div>
  );
}

export default SelectUserPage;
