import React, { useEffect, useState } from 'react';
import { getQuestionBank, getEligibleReviewers, assignReviewer, updateQuestion } from '../../api/api';
import StatusBadge from '../../components/StatusBadge';
import QuestionForm from '../../components/QuestionForm';

export default function QuestionBankManagement() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(0);
  const [assignModal, setAssignModal] = useState(null);
  const [reviewers, setReviewers] = useState([]);
  const [selectedReviewer, setSelectedReviewer] = useState('');
  const [editingQ, setEditingQ] = useState(null);
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState('success');
  const [loading, setLoading] = useState(false);

  const load = () => getQuestionBank(page).then(r => setData(r.data));

  useEffect(() => { load(); }, [page]);

  const openAssign = async (q) => {
    setAssignModal(q);
    setSelectedReviewer('');
    const res = await getEligibleReviewers(q.questionId);
    setReviewers(res.data);
  };

  const handleAssign = async () => {
    if (!selectedReviewer) { setMsg('Please select a reviewer.'); setMsgType('error'); return; }
    setLoading(true);
    try {
      await assignReviewer(assignModal.questionId, selectedReviewer);
      setMsg(`Reviewer assigned to Question #${assignModal.questionId}`);
      setMsgType('success');
      setAssignModal(null);
      load();
    } catch (e) {
      setMsg(e.response?.data || 'Error assigning reviewer.');
      setMsgType('error');
    } finally { setLoading(false); }
  };

  const handleSave = async (payload) => {
    setLoading(true);
    try {
      await updateQuestion(editingQ.questionId, payload);
      setMsg(`Question #${editingQ.questionId} updated.`);
      setMsgType('success');
      setEditingQ(null);
      load();
    } catch (e) {
      setMsg(e.response?.data || 'Error updating question.');
      setMsgType('error');
    } finally { setLoading(false); }
  };

  const handleSaveAndSend = async (payload) => {
    setLoading(true);
    try {
      await updateQuestion(editingQ.questionId, { ...payload, sendForReview: true });
      setMsg(`Question #${editingQ.questionId} updated and sent for review.`);
      setMsgType('success');
      setEditingQ(null);
      load();
    } catch (e) {
      setMsg(e.response?.data || 'Error submitting question.');
      setMsgType('error');
    } finally { setLoading(false); }
  };

  if (editingQ) {
    return (
      <div>
        <div className="page-header">
          <h2>Edit Question #{editingQ.questionId}</h2>
          <p>Admin: You can edit this question regardless of its status.</p>
        </div>
        {msg && <div className={`alert ${msgType === 'error' ? 'alert-error' : 'alert-success'}`}>{msg}</div>}
        <div className="card">
          <QuestionForm
            initial={{ ...editingQ, stackId: editingQ.stackId?.toString(), topicId: editingQ.topicId?.toString() }}
            onSave={handleSave}
            onSaveAndSend={handleSaveAndSend}
            loading={loading}
          />
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-secondary" onClick={() => setEditingQ(null)}>← Back to Question Bank</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>Question Bank Management</h2>
        <p>View all questions, assign reviewers, and edit any MCQ as super-user.</p>
      </div>

      {msg && <div className={`alert ${msgType === 'error' ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Question Stem</th>
                <th>Creator</th>
                <th>Reviewer</th>
                <th>Stack</th>
                <th>Difficulty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.content?.length === 0 && (
                <tr>
                  <td colSpan={8}>
                    <div className="empty-state"><p>No questions in the bank yet.</p></div>
                  </td>
                </tr>
              )}
              {data?.content?.map(q => (
                <tr key={q.questionId}>
                  <td><strong>{q.questionId}</strong></td>
                  <td style={{ maxWidth: 260 }}>
                    <span title={q.questionStem}>
                      {q.questionStem.length > 65 ? q.questionStem.substring(0, 65) + '…' : q.questionStem}
                    </span>
                  </td>
                  <td><span className="info-tag">{q.creatorEnterpriseId}</span></td>
                  <td>
                    {q.reviewerEnterpriseId
                      ? <span className="info-tag">{q.reviewerEnterpriseId}</span>
                      : <span style={{ color: '#94a3b8', fontSize: 12 }}>Unassigned</span>}
                  </td>
                  <td>{q.stackId}</td>
                  <td><span className="info-tag">{q.difficulty}</span></td>
                  <td><StatusBadge status={q.status} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {/* Assign reviewer only for READY_FOR_REVIEW */}
                      {q.status === 'READY_FOR_REVIEW' && (
                        <button className="btn btn-primary btn-sm" onClick={() => openAssign(q)}>
                          👤 Assign
                        </button>
                      )}
                      {/* Admin can edit any non-DRAFT (others') question */}
                      {q.status !== 'DRAFT' && (
                        <button className="btn btn-warning btn-sm" onClick={() => setEditingQ(q)}>
                          ✏️ Edit
                        </button>
                      )}
                      {/* Admin can always edit their own DRAFT */}
                      {q.status === 'DRAFT' && (
                        <button className="btn btn-warning btn-sm" onClick={() => setEditingQ(q)}>
                          ✏️ Edit
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data && (
          <div className="pagination">
            <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>‹ Prev</button>
            <span style={{ fontSize: 13, color: '#64748b' }}>
              Page {page + 1} of {data.totalPages || 1} &nbsp;|&nbsp; Total: {data.totalElements} questions
            </span>
            <button disabled={page + 1 >= data.totalPages} onClick={() => setPage(p => p + 1)}>Next ›</button>
          </div>
        )}
      </div>

      {/* Assign Reviewer Modal */}
      {assignModal && (
        <div className="modal-overlay" onClick={() => setAssignModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-title">👤 Assign Reviewer</div>

            <div style={{ background: '#f8fafc', borderRadius: 8, padding: 14, marginBottom: 20, fontSize: 13 }}>
              <div><strong>Question #:</strong> {assignModal.questionId}</div>
              <div style={{ marginTop: 6 }}><strong>Stack ID:</strong> {assignModal.stackId}</div>
              <div style={{ marginTop: 4 }}><strong>Creator:</strong> {assignModal.creatorEnterpriseId}</div>
              <div style={{ marginTop: 6, color: '#64748b' }}>
                {assignModal.questionStem.substring(0, 100)}{assignModal.questionStem.length > 100 ? '…' : ''}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Select Reviewer SME</label>
              {reviewers.length === 0 ? (
                <div className="alert alert-error">
                  No eligible reviewers found for this technology stack (excluding creator).
                </div>
              ) : (
                <select className="form-control" value={selectedReviewer}
                  onChange={e => setSelectedReviewer(e.target.value)}>
                  <option value="">-- Select a Reviewer --</option>
                  {reviewers.map(r => (
                    <option key={r.enterpriseId} value={r.enterpriseId}>
                      {r.name} ({r.enterpriseId})
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setAssignModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAssign}
                disabled={loading || !selectedReviewer || reviewers.length === 0}>
                {loading ? 'Assigning…' : '✅ Assign'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
