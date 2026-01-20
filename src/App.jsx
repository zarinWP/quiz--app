import React, { useState } from 'react';
import './App.css';
import LoginSignupPage from './pages/LoginSignupPage';
import HomePage from './pages/HomePage';
import CreateQuizPage from './pages/CreateQuizPage';
import SelectUserPage from './pages/SelectUserPage';
import TakeQuizPage from './pages/TakeQuizPage';
import ResultsPage from './pages/ResultsPage';

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Zarin Akter', email: 'zarin@example.com', password: '123456', joinedAt: '1/15/2026' },
    { id: 2, name: 'Mehu', email: 'mehu@example.com', password: '123456', joinedAt: '1/10/2026' },
    { id: 3, name: 'Munmun', email: 'munmun@example.com', password: '123456', joinedAt: '1/12/2026' },
    { id: 4, name: 'Sharmin Sheikh', email: 'sharmin@example.com', password: '123456', joinedAt: '1/14/2026' }
  ]);
  
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [quizResults, setQuizResults] = useState(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
    setSelectedQuiz(null);
    setSelectedUser(null);
    setQuizResults(null);
  };

  const handleCreateQuiz = (newQuiz) => {
    const quiz = {
      id: quizzes.length + 1,
      ...newQuiz,
      creatorId: currentUser.id,
      creatorName: currentUser.name,
      createdAt: new Date().toLocaleDateString()
    };
    setQuizzes([...quizzes, quiz]);
    setCurrentPage('home');
  };

  const handleGiveQuiz = () => {
    setCurrentPage('selectUser');
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setCurrentPage('selectQuiz');
  };

  const handleSelectQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentPage('takeQuiz');
  };

  const handleSubmitQuiz = (answers) => {
    const correctCount = selectedQuiz.questions.reduce((count, question, index) => {
      return answers[index] === question.correctAnswer ? count + 1 : count;
    }, 0);

    const results = {
      quizId: selectedQuiz.id,
      quizTitle: selectedQuiz.title,
      creatorName: selectedQuiz.creatorName,
      totalQuestions: selectedQuiz.questions.length,
      correctAnswers: correctCount,
      score: Math.round((correctCount / selectedQuiz.questions.length) * 100)
    };

    setQuizResults(results);
    setCurrentPage('results');
  };

  const goHome = () => {
    setCurrentPage('home');
    setSelectedQuiz(null);
    setSelectedUser(null);
    setQuizResults(null);
  };

  return (
    <div className="App">
      {currentUser && (
        <header className="navbar">
          <div className="navbar-container">
            <h1 className="logo" onClick={goHome}>📚 Quiz Seeds</h1>
            <div className="user-info">
              <span className="current-user">{currentUser.name}</span>
            </div>
          </div>
        </header>
      )}

      <main className="main-content">
        {currentPage === 'login' && (
          <LoginSignupPage
            onLoginSuccess={handleLogin}
            users={users}
            setUsers={setUsers}
          />
        )}
        {currentPage === 'home' && currentUser && (
          <HomePage
            quizzes={quizzes}
            currentUser={currentUser}
            onSelectQuiz={handleSelectQuiz}
            onCreateQuiz={() => setCurrentPage('createQuiz')}
            onGiveQuiz={handleGiveQuiz}
            onLogout={handleLogout}
          />
        )}
        {currentPage === 'createQuiz' && currentUser && (
          <CreateQuizPage
            onCreateQuiz={handleCreateQuiz}
            onCancel={goHome}
          />
        )}
        {currentPage === 'selectUser' && currentUser && (
          <SelectUserPage
            users={users}
            quizzes={quizzes}
            currentUser={currentUser}
            onSelectUser={handleSelectUser}
            onCancel={goHome}
          />
        )}
        {currentPage === 'selectQuiz' && currentUser && selectedUser && (
          <SelectUserPage
            users={[selectedUser]}
            quizzes={quizzes}
            currentUser={currentUser}
            onSelectUser={() => {}}
            onCancel={() => setCurrentPage('selectUser')}
          />
        )}
        {currentPage === 'takeQuiz' && selectedQuiz && (
          <TakeQuizPage
            quiz={selectedQuiz}
            onSubmit={handleSubmitQuiz}
            onCancel={goHome}
          />
        )}
        {currentPage === 'results' && quizResults && (
          <ResultsPage
            results={quizResults}
            onBackHome={goHome}
          />
        )}
      </main>

      {currentUser && (
        <footer className="footer">
          <p>&copy; 2026 Quiz Seeds - Learn Together, Grow Together</p>
        </footer>
      )}
    </div>
  );
}

export default App;
