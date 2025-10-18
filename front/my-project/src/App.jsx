import React, { useState, useEffect } from 'react';
import './App.css';

// Mock API call for login and signup
const apiUrl = 'http://localhost:8081/auth';  // Adjust if needed

const App = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [isLogin, setIsLogin] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = isLogin ? '/login' : '/signup';
    const requestBody = isLogin
      ? { username: formData.username, password: formData.password }
      : formData;  // Signup data includes email, username, and password

    try {
      const response = await fetch(`${apiUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });
      const data = await response.json();

      if (response.ok) {
        setUser(data);
        setErrorMessage('');
      } else {
        setErrorMessage(data.message || 'Something went wrong');
      }
    } catch (error) {
      setErrorMessage('Network error. Please try again later.');
    }
  };

  useEffect(() => {
    if (user) {
      // After successful login, redirect to dashboard or show welcome message
      console.log('User authenticated:', user);
    }
  }, [user]);

  return (
    <div className="App">
      <div className="background-overlay">
        <div className="auth-container">
          <h2>{isLogin ? 'Login' : 'Signup'}</h2>
          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </>
            )}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
            <button type="submit">{isLogin ? 'Login' : 'Signup'}</button>
          </form>
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          <p>
            {isLogin ? 'Don’t have an account?' : 'Already have an account?'}
            <span className="toggle-form" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Signup' : 'Login'}
            </span>
          </p>
        </div>

        {user && (
          <div className="profile-dashboard">
            <div className="profile">
              <h2>Welcome, {user.username}!</h2>
              <div className="profile-details">
                <p>Email: {user.email}</p>
                <button className="logout-btn" onClick={() => setUser(null)}>Logout</button>
              </div>
            </div>
            <div className="dashboard-links">
              <button>Doctors</button>
              <button>Patients</button>
              <button>Appointments</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
