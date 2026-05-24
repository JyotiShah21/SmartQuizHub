import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Navbar from '../../components/Navbar';

export default function SMELayout() {
  return (
    <>
      <Navbar />
      <div className="layout">
        <aside className="sidebar">
          <div className="sidebar-title">SME Menu</div>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/sme/my-questions">📋 My Questions</NavLink>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/sme/add-question">➕ Add Question</NavLink>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/sme/bulk-upload">📤 Bulk Upload</NavLink>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/sme/pending-reviews">🔍 My Pending Reviews</NavLink>
        </aside>
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </>
  );
}
