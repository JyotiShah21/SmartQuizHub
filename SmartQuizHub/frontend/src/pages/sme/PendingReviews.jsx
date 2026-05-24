import React, { useEffect, useState } from 'react';
import { getPendingReviews, reviewQuestion, getQuestion } from '../../api/api';
import StatusBadge from '../../components/StatusBadge';

export default function PendingReviews() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const [fullQ, setFullQ] = useState(null);
  const [comments, setComments] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const load = () => getPendingReviews(page).then(r => setData(r.data));

  useEffect(() => { load(); }, [page]);

  const viewFull = async (q) => {
    setSelected(q);
    const res = await getQuestion(q.questionId);
    setFullQ(res.data);
    setComments('');
    setMsg('');
  };

  const doReview = async (action) => {
    if (action === 'REJECT' && !comments.trim()) {
      setMsg('Comments are mandatory for rejection.');
      return;
    }
    setLoading(true);
    try {
      await reviewQuestion(selected.questionId, action, comments);
      setMsg(`Question ${action === 'APPROVE' ? 'approved' : 'rejected'} successfully.`);
      setSelected(null);
      load();
    } catch (e) {
      setMsg(e.response?.data || 'Error reviewing question.');
    } finally { setLoading(false); }
  };

  if (selected && fullQ) {
    return (
      <div>
        <div className="page-header">
          <h2>Review Question #{fullQ.questionId}</h2>
        </div>

        {msg && <div className={`alert ${msg.includes('Error') || msg.includes('mandatory') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

        <div className="card">
          <p style={{ fontWeight: 600, marginBottom: 16 }}>{fullQ.questionStem}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
            {['A', 'B', 'C', 'D'].map(opt => (
              <div key={opt} style={{
                padding: '10px 14px', borderRadius: 8,
                background: fullQ.correctAnswer === opt ? '#dcfce7' : '#f8fafc',
                border: `1px solid ${fullQ.correctAnswer === opt ? '#86efac' : '#e2e8f0'}`,
                fontSize: 14
              }}>
                <strong>{opt}.</strong> {fullQ[`option${opt}`]}
                {fullQ.correctAnswer === opt && <span style={{ color: '#16a34a', fontSize: 12 }}> ✓ Correct</span>}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 13, color: '#475569', marginBottom: 20 }}>
            <span>Stack ID: <strong>{fullQ.stackId}</strong></span>
            <span>Topic ID: <strong>{fullQ.topicId}</strong></span>
            <span>Difficulty: <strong>{fullQ.difficulty}</strong></span>
            <span>Creator: <strong>{fullQ.creatorEnterpriseId}</strong></span>
          </div>

          <div className="form-group">
            <label className="form-label">Review Comments (mandatory for rejection)</label>
            <textarea className="form-control" value={comments} onChange={e => setComments(e.target.value)}
              placeholder="Enter your feedback..." rows={3} />
          </div>

          <div className="form-actions">
            <button className="btn btn-success" onClick={() => doReview('APPROVE')} disabled={loading}>✅ Approve</button>
            <button className="btn btn-danger" onClick={() => doReview('REJECT')} disabled={loading}>❌ Reject</button>
            <button className="btn btn-secondary" onClick={() => { setSelected(null); setFullQ(null); }}>← Back</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>My Pending Reviews</h2>
        <p>Questions assigned to you for review</p>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th><th>Question Stem</th><th>Creator</th><th>Difficulty</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.content?.length === 0 && (
                <tr><td colSpan={6}><div className="empty-state"><p>No questions pending your review.</p></div></td></tr>
              )}
              {data?.content?.map(q => (
                <tr key={q.questionId}>
                  <td>{q.questionId}</td>
                  <td style={{ maxWidth: 280 }}>
                    {q.questionStem.length > 70 ? q.questionStem.substring(0, 70) + '…' : q.questionStem}
                  </td>
                  <td>{q.creatorEnterpriseId}</td>
                  <td><span className="info-tag">{q.difficulty}</span></td>
                  <td><StatusBadge status={q.status} /></td>
                  <td>
                    <button className="btn btn-primary btn-sm" onClick={() => viewFull(q)}>🔎 View & Review</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data && (
          <div className="pagination">
            <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>‹ Prev</button>
            <span style={{ fontSize: 13, color: '#64748b' }}>Page {page + 1} of {data.totalPages || 1}</span>
            <button disabled={page + 1 >= data.totalPages} onClick={() => setPage(p => p + 1)}>Next ›</button>
          </div>
        )}
      </div>
    </div>
  );
}
