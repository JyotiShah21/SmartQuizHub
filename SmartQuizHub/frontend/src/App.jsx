import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import Login from './pages/Login';

// SME
import SMELayout from './pages/sme/SMELayout';
import MyQuestions from './pages/sme/MyQuestions';
import AddQuestion from './pages/sme/AddQuestion';
import BulkUpload from './pages/sme/BulkUpload';
import PendingReviews from './pages/sme/PendingReviews';

// Admin
import AdminLayout from './pages/admin/AdminLayout';
import QuestionBankManagement from './pages/admin/QuestionBankManagement';
import AdminMyQuestions from './pages/admin/AdminMyQuestions';
import AdminAddQuestion from './pages/admin/AdminAddQuestion';
import AdminBulkUpload from './pages/admin/AdminBulkUpload';
import AdminPendingReviews from './pages/admin/AdminPendingReviews';

// Route guards
function RequireAuth({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'ADMIN' ? '/admin/question-bank' : '/sme/my-questions'} replace />;
  }
  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user
        ? <Navigate to={user.role === 'ADMIN' ? '/admin/question-bank' : '/sme/my-questions'} replace />
        : <Login />}
      />

      {/* SME Routes */}
      <Route path="/sme" element={
        <RequireAuth role="SME"><SMELayout /></RequireAuth>
      }>
        <Route index element={<Navigate to="my-questions" replace />} />
        <Route path="my-questions" element={<MyQuestions />} />
        <Route path="add-question" element={<AddQuestion />} />
        <Route path="bulk-upload" element={<BulkUpload />} />
        <Route path="pending-reviews" element={<PendingReviews />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={
        <RequireAuth role="ADMIN"><AdminLayout /></RequireAuth>
      }>
        <Route index element={<Navigate to="question-bank" replace />} />
        <Route path="question-bank" element={<QuestionBankManagement />} />
        <Route path="my-questions" element={<AdminMyQuestions />} />
        <Route path="add-question" element={<AdminAddQuestion />} />
        <Route path="bulk-upload" element={<AdminBulkUpload />} />
        <Route path="pending-reviews" element={<AdminPendingReviews />} />
      </Route>

      {/* Default redirect */}
      <Route path="/" element={
        user
          ? <Navigate to={user.role === 'ADMIN' ? '/admin/question-bank' : '/sme/my-questions'} replace />
          : <Navigate to="/login" replace />
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
