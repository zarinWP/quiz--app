import React, { useState } from 'react';
import '../styles/LoginSignupPage.css';

function LoginSignupPage({ onLoginSuccess, users, setUsers }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!validateEmail(email)) newErrors.email = 'Invalid email format';

    if (!password.trim()) newErrors.password = 'Password is required';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Find user by email
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        onLoginSuccess(user);
      } else {
        setErrors({ email: 'Invalid email or password' });
      }
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!validateEmail(email)) newErrors.email = 'Invalid email format';
    else if (users.some(u => u.email === email)) newErrors.email = 'Email already exists';

    if (!password.trim()) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Create new user
      const newUser = {
        id: Math.max(...users.map(u => u.id), 0) + 1,
        name: name.trim(),
        email: email.trim(),
        password: password,
        joinedAt: new Date().toLocaleDateString()
      };
      setUsers([...users, newUser]);
      onLoginSuccess(newUser);
    }
  };

  return (
    <div className="login-signup-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>📚 Quiz Seeds</h1>
            <p>{isLogin ? 'Welcome Back!' : 'Join Quiz Seeds'}</p>
          </div>

          <form onSubmit={isLogin ? handleLogin : handleSignup} className="auth-form">
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={errors.password ? 'input-error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className={errors.confirmPassword ? 'input-error' : ''}
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                type="button"
                className="toggle-btn"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrors({});
                  setName('');
                  setEmail('');
                  setPassword('');
                  setConfirmPassword('');
                }}
              >
                {isLogin ? ' Sign Up' : ' Sign In'}
              </button>
            </p>
          </div>

          <div className="demo-section">
            <p>📝 Demo Credentials:</p>
            <div className="demo-user">
              <strong>User 1:</strong>
              <div>Email: zarin@example.com | Pass: 123456</div>
            </div>
            <div className="demo-user">
              <strong>User 2:</strong>
              <div>Email: mehu@example.com | Pass: 123456</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginSignupPage;
