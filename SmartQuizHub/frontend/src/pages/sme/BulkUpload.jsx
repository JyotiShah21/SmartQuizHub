import React, { useState } from 'react';
import { bulkUpload } from '../../api/api';

export default function BulkUpload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState('success');
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) { setMsg('Please select an Excel file.'); setMsgType('error'); return; }
    setLoading(true);
    try {
      const res = await bulkUpload(file);
      setMsg(res.data);
      setMsgType('success');
      setFile(null);
      document.getElementById('fileInput').value = '';
    } catch (e) {
      setMsg(e.response?.data || 'Upload failed. Check your file format.');
      setMsgType('error');
    } finally { setLoading(false); }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Bulk Upload MCQs</h2>
        <p>Upload multiple questions at once using the Excel template.</p>
      </div>

      {msg && <div className={`alert ${msgType === 'error' ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div className="card">
        <h3 className="card-title">Upload Excel File</h3>

        <div style={{ background: '#f0f9ff', border: '2px dashed #bae6fd', borderRadius: 10, padding: 32, textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>📊</div>
          <p style={{ color: '#0369a1', fontWeight: 600 }}>Select your MCQ Excel file (.xlsx)</p>
          <p style={{ color: '#64748b', fontSize: 13, margin: '8px 0 16px' }}>File must follow the Template_MCQs.xlsx format</p>
          <input id="fileInput" type="file" accept=".xlsx,.xls"
            onChange={e => setFile(e.target.files[0])}
            style={{ display: 'block', margin: '0 auto', fontSize: 14 }} />
        </div>

        <button className="btn btn-primary" onClick={handleUpload} disabled={loading || !file}>
          {loading ? '⏳ Uploading…' : '📤 Upload Questions'}
        </button>
      </div>

      <div className="card">
        <h3 className="card-title">Excel Template Format</h3>
        <p style={{ fontSize: 14, color: '#475569', marginBottom: 16 }}>
          Your Excel file must have the following columns in order (Row 1 = headers, data starts from Row 2):
        </p>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Column</th><th>Field</th><th>Example</th><th>Required</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['A', 'Question Stem', 'What is Spring Boot?', 'Yes'],
                ['B', 'Option A', 'A framework', 'Yes'],
                ['C', 'Option B', 'A database', 'Yes'],
                ['D', 'Option C', 'A language', 'Yes'],
                ['E', 'Option D', 'A server', 'Yes'],
                ['F', 'Correct Answer', 'A', 'Yes'],
                ['G', 'Difficulty', 'Medium', 'Yes'],
                ['H', 'Stack ID', '1002', 'Yes'],
                ['I', 'Topic ID', '1009', 'Yes'],
              ].map(([col, field, ex, req]) => (
                <tr key={col}>
                  <td><strong>{col}</strong></td>
                  <td>{field}</td>
                  <td><code style={{ fontSize: 12 }}>{ex}</code></td>
                  <td style={{ color: req === 'Yes' ? '#16a34a' : '#94a3b8' }}>{req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 13, color: '#64748b', marginTop: 12 }}>
          ⚠️ Correct Answer must be A, B, C, or D. Difficulty must be Easy, Medium, or Hard. Stack ID and Topic ID must match values from the master list.
        </p>
      </div>
    </div>
  );
}
