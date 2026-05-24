import React, { useEffect, useState } from 'react';
import { getMyQuestions, updateQuestion } from '../../api/api';
import StatusBadge from '../../components/StatusBadge';
import QuestionForm from '../../components/QuestionForm';

export default function MyQuestions() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const load = () => {
    getMyQuestions(page).then(r => setData(r.data));
  };

  useEffect(() => { load(); }, [page]);

  const startEdit = (q) => setEditing(q);
  const cancelEdit = () => setEditing(null);

  const handleSave = async (payload) => {
    setLoading(true);
    try {
      await updateQuestion(editing.questionId, payload);
      setMsg('Question saved successfully.');
      setEditing(null);
      load();
    } catch (e) {
      setMsg(e.response?.data || 'Error saving question.');
    } finally { setLoading(false); }
  };

  const handleSaveAndSend = async (payload) => {
    setLoading(true);
    try {
      await updateQuestion(editing.questionId, { ...payload, sendForReview: true });
      setMsg('Question submitted for review.');
      setEditing(null);
      load();
    } catch (e) {
      setMsg(e.response?.data || 'Error submitting question.');
    } finally { setLoading(false); }
  };

  if (editing) {
    return (
      <div>
        <div className="page-header">
          <h2>Edit Question #{editing.questionId}</h2>
          <p>Update question details. Status: <StatusBadge status={editing.status} /></p>
        </div>

        {msg && <div className={`alert ${msg.includes('Error') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

        {editing.status === 'REJECTED' && editing.reviewerComments && (
          <div className="alert alert-error" style={{ marginBottom: 16 }}>
            <strong>Reviewer Comments:</strong> {editing.reviewerComments}
          </div>
        )}

        <div className="card">
          <QuestionForm
            initial={{ ...editing, stackId: editing.stackId?.toString(), topicId: editing.topicId?.toString() }}
            onSave={handleSave}
            onSaveAndSend={handleSaveAndSend}
            loading={loading}
          />
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-secondary" onClick={cancelEdit}>← Back</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>My Questions</h2>
        <p>All MCQs created by you, with their current status</p>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Question Stem</th>
                <th>Stack</th>
                <th>Difficulty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.content?.length === 0 && (
                <tr><td colSpan={6}><div className="empty-state"><p>No questions found. Add your first question!</p></div></td></tr>
              )}
              {data?.content?.map(q => (
                <tr key={q.questionId}>
                  <td>{q.questionId}</td>
                  <td style={{ maxWidth: 300 }}>
                    <span title={q.questionStem}>
                      {q.questionStem.length > 80 ? q.questionStem.substring(0, 80) + '…' : q.questionStem}
                    </span>
                  </td>
                  <td>{q.stackId}</td>
                  <td><span className={`info-tag`}>{q.difficulty}</span></td>
                  <td><StatusBadge status={q.status} /></td>
                  <td>
                    {(q.status === 'DRAFT' || q.status === 'REJECTED') && (
                      <button className="btn btn-warning btn-sm" onClick={() => startEdit(q)}>✏️ Edit</button>
                    )}
                    {q.status !== 'DRAFT' && q.status !== 'REJECTED' && (
                      <span style={{ fontSize: 12, color: '#94a3b8' }}>—</span>
                    )}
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
