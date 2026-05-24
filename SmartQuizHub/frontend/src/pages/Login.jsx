import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ enterpriseId: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login(form.enterpriseId, form.password);
      loginUser({
        enterpriseId: res.data.enterpriseId,
        name: res.data.name,
        role: res.data.role,
      }, res.data.token);
      navigate(res.data.role === 'ADMIN' ? '/admin/question-bank' : '/sme/my-questions');
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <h1>🎯 Smart<span>Quiz</span>Hub</h1>
          <p>Centralized MCQ Management Platform</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">Enterprise ID</label>
            <input className="form-control" name="enterpriseId" value={form.enterpriseId}
              onChange={handle} placeholder="e.g. birendra.kumar.singh" required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" name="password" value={form.password}
              onChange={handle} placeholder="••••••••" required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>
        </form>

        <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 8, fontSize: 12, color: '#475569' }}>
          <strong>Demo Credentials</strong> (password: <code>password123</code>)<br />
          Admin: <code>admin.user</code><br />
          SME: <code>birendra.kumar.singh</code>, <code>gaurav.a.bhola</code>, <code>divya.madhanasekar</code>
        </div>
      </div>
    </div>
  );
}
