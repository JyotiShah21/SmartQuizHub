import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        🎯 Smart<span>Quiz</span>Hub
      </div>
      <div className="navbar-right">
        <span className="navbar-user">
          👤 {user?.name} &nbsp;|&nbsp;
          <strong style={{ color: '#93c5fd' }}>{user?.role}</strong>
        </span>
        <button className="btn-logout" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
