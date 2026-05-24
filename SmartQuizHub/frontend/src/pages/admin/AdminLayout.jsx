import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Navbar from '../../components/Navbar';

export default function AdminLayout() {
  return (
    <>
      <Navbar />
      <div className="layout">
        <aside className="sidebar">
          <div className="sidebar-title">Admin Menu</div>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/admin/question-bank">🏦 Question Bank</NavLink>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/admin/my-questions">📋 My Questions</NavLink>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/admin/add-question">➕ Add Question</NavLink>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/admin/bulk-upload">📤 Bulk Upload</NavLink>
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            to="/admin/pending-reviews">🔍 Pending Reviews</NavLink>
        </aside>
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </>
  );
}
