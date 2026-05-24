import React, { useEffect, useState } from 'react';
import { getStacks, getTopics } from '../api/api';

export default function QuestionForm({ initial = {}, onSave, onSaveAndSend, loading }) {
  const [stacks, setStacks] = useState([]);
  const [topics, setTopics] = useState([]);
  const [form, setForm] = useState({
    questionStem: '', optionA: '', optionB: '', optionC: '', optionD: '',
    correctAnswer: 'A', difficulty: 'Medium', stackId: '', topicId: '',
    ...initial,
  });

  useEffect(() => {
    getStacks().then(r => setStacks(r.data));
  }, []);

  useEffect(() => {
    if (form.stackId) {
      getTopics(form.stackId).then(r => setTopics(r.data));
    }
  }, [form.stackId]);

  // Pre-fill topics when editing
  useEffect(() => {
    if (initial.stackId) {
      getTopics(initial.stackId).then(r => setTopics(r.data));
    }
  }, [initial.stackId]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handle = (e) => set(e.target.name, e.target.value);

  const buildPayload = (send) => ({ ...form, sendForReview: send });

  return (
    <div>
      <div className="form-group">
        <label className="form-label">Question Stem *</label>
        <textarea className="form-control" name="questionStem" value={form.questionStem}
          onChange={handle} placeholder="Enter the question..." rows={3} />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Option A *</label>
          <input className="form-control" name="optionA" value={form.optionA} onChange={handle} placeholder="Option A" />
        </div>
        <div className="form-group">
          <label className="form-label">Option B *</label>
          <input className="form-control" name="optionB" value={form.optionB} onChange={handle} placeholder="Option B" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Option C *</label>
          <input className="form-control" name="optionC" value={form.optionC} onChange={handle} placeholder="Option C" />
        </div>
        <div className="form-group">
          <label className="form-label">Option D *</label>
          <input className="form-control" name="optionD" value={form.optionD} onChange={handle} placeholder="Option D" />
        </div>
      </div>

      <div className="form-row-3">
        <div className="form-group">
          <label className="form-label">Correct Answer *</label>
          <select className="form-control" name="correctAnswer" value={form.correctAnswer} onChange={handle}>
            {['A', 'B', 'C', 'D'].map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Difficulty *</label>
          <select className="form-control" name="difficulty" value={form.difficulty} onChange={handle}>
            {['Easy', 'Medium', 'Hard'].map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Technology Stack *</label>
          <select className="form-control" name="stackId" value={form.stackId}
            onChange={e => { set('stackId', e.target.value); set('topicId', ''); }}>
            <option value="">-- Select Stack --</option>
            {stacks.map(s => <option key={s.stackId} value={s.stackId}>{s.stackName}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Topic *</label>
          <select className="form-control" name="topicId" value={form.topicId} onChange={handle}
            disabled={!form.stackId}>
            <option value="">-- Select Topic --</option>
            {topics.map(t => <option key={t.topicId} value={t.topicId}>{t.topicName}</option>)}
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn btn-secondary" disabled={loading}
          onClick={() => onSave(buildPayload(false))}>
          💾 Save as Draft
        </button>
        <button className="btn btn-primary" disabled={loading}
          onClick={() => onSaveAndSend(buildPayload(true))}>
          🚀 Save & Send for Review
        </button>
      </div>
    </div>
  );
}
