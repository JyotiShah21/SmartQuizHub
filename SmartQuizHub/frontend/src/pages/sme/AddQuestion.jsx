import React, { useState } from 'react';
import { createQuestion } from '../../api/api';
import QuestionForm from '../../components/QuestionForm';

export default function AddQuestion() {
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState('success');
  const [loading, setLoading] = useState(false);
  const [key, setKey] = useState(0); // reset form

  const handleSave = async (payload) => {
    setLoading(true);
    try {
      const res = await createQuestion(payload);
      setMsg(`Question #${res.data.questionId} saved as Draft.`);
      setMsgType('success');
      setKey(k => k + 1);
    } catch (e) {
      setMsg(e.response?.data || 'Error creating question.');
      setMsgType('error');
    } finally { setLoading(false); }
  };

  const handleSaveAndSend = async (payload) => {
    setLoading(true);
    try {
      const res = await createQuestion({ ...payload, sendForReview: true });
      setMsg(`Question #${res.data.questionId} submitted for review.`);
      setMsgType('success');
      setKey(k => k + 1);
    } catch (e) {
      setMsg(e.response?.data || 'Error submitting question.');
      setMsgType('error');
    } finally { setLoading(false); }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Add New Question</h2>
        <p>Create a single MCQ. Save as draft or submit directly for review.</p>
      </div>

      {msg && (
        <div className={`alert ${msgType === 'error' ? 'alert-error' : 'alert-success'}`}>
          {msg}
        </div>
      )}

      <div className="card">
        <QuestionForm key={key} onSave={handleSave} onSaveAndSend={handleSaveAndSend} loading={loading} />
      </div>
    </div>
  );
}
