import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useParams, Link } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';

const ManageQuestions = () => {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [csvFile, setCsvFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // MCQ Form
  const [qText, setQText] = useState('');
  const [topic, setTopic] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correct, setCorrect] = useState('A');

  const fetchQuestions = async () => {
    try {
      const res = await api.get(`/assessments/${id}/questions`);
      setQuestions(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchQuestions(); }, [id]);

  const addQuestion = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/assessments/${id}/questions`, {
        assessment: id,
        questionText: qText,
        topic,
        options: { A: optA, B: optB, C: optC, D: optD },
        correctAnswer: correct
      });
      setQText(''); setTopic(''); setOptA(''); setOptB(''); setOptC(''); setOptD(''); setCorrect('A');
      fetchQuestions();
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleCSVUpload = async () => {
    if (!csvFile) return alert('Select a CSV file');
    setUploading(true);
    const formData = new FormData();
    formData.append('file', csvFile);
    try {
      const res = await api.post(`/assessments/${id}/questions/upload-csv`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert(res.data.message);
      setCsvFile(null);
      fetchQuestions();
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    } finally { setUploading(false); }
  };

  const renderTextContent = (text) => {
    if (!text) return '';
    if (text.includes('$')) {
      const parts = text.split('$');
      return parts.map((part, i) => i % 2 !== 0 ? <InlineMath key={i} math={part} /> : part);
    }
    return text;
  };

  return (
    <div className="space-y-8">
      <Link to="/dashboard/assessments" className="text-blue-600 hover:underline">&larr; Back to Assessments</Link>
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Manage Questions Bank</h2>

      {/* Bulk CSV or Excel Upload Section */}
      <div className="bg-yellow-50 p-6 rounded-xl shadow-sm border border-yellow-200">
        <h3 className="text-lg font-bold mb-2 text-yellow-800">📤 Bulk Upload Questions via CSV / Excel (.xlsx)</h3>
        <p className="text-sm text-yellow-700 mb-4">
          Columns required: <code className="bg-yellow-100 px-2 py-1 rounded text-xs">questionText, optionA, optionB, optionC, optionD, correctAnswer, topic</code>
        </p>
        <p className="text-xs text-yellow-600 mb-4">
          A sample file is available at: <code>backend/sample_mcq_upload.csv</code>
        </p>
        <div className="flex gap-4 items-center">
          <input type="file" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" onChange={e => setCsvFile(e.target.files[0])} className="border border-yellow-300 p-2 rounded bg-white" />
          <button
            onClick={handleCSVUpload}
            disabled={uploading}
            className="bg-yellow-600 text-white px-6 py-2 rounded hover:bg-yellow-700 disabled:opacity-50 font-semibold"
          >
            {uploading ? 'Uploading...' : 'Upload File'}
          </button>
        </div>
      </div>

      <div className="flex gap-8 flex-col xl:flex-row">
        {/* MCQ Builder */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex-1">
          <h3 className="text-lg font-bold mb-4 text-purple-600">Add Single MCQ Question</h3>
          <p className="text-xs text-gray-500 mb-4">Tip: Wrap math equations in $ symbol. Example: Find the value of $x^2 + y^2$</p>
          <form onSubmit={addQuestion} className="space-y-4">
            <textarea placeholder="Question Text" className="w-full border p-2 rounded" rows="3" value={qText} onChange={e => setQText(e.target.value)} required />
            <input type="text" placeholder="Topic Tag (e.g. Algebra)" className="w-full border p-2 rounded" value={topic} onChange={e => setTopic(e.target.value)} required />
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold block mb-1">Option A</label>
                <input type="text" className="w-full border p-2 rounded" value={optA} onChange={e => setOptA(e.target.value)} required />
              </div>
              <div>
                <label className="text-sm font-bold block mb-1">Option B</label>
                <input type="text" className="w-full border p-2 rounded" value={optB} onChange={e => setOptB(e.target.value)} required />
              </div>
              <div>
                <label className="text-sm font-bold block mb-1">Option C</label>
                <input type="text" className="w-full border p-2 rounded" value={optC} onChange={e => setOptC(e.target.value)} required />
              </div>
              <div>
                <label className="text-sm font-bold block mb-1">Option D</label>
                <input type="text" className="w-full border p-2 rounded" value={optD} onChange={e => setOptD(e.target.value)} required />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold block mb-1">Correct Option</label>
              <select className="border p-2 rounded w-full" value={correct} onChange={e => setCorrect(e.target.value)}>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>

            <button className="w-full bg-purple-600 text-white px-4 py-2 rounded shadow hover:bg-purple-700">Add Question to DB</button>
          </form>
        </div>

        {/* Existing Questions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex-1">
          <h3 className="text-lg font-bold mb-4">Current Bank ({questions.length})</h3>
          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {questions.map((q, idx) => (
              <div key={q._id} className="border p-4 rounded bg-gray-50">
                <div className="font-bold mb-2">Q{idx + 1}. {renderTextContent(q.questionText)}</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className={`p-2 rounded ${q.correctAnswer === 'A' ? 'bg-green-100 border border-green-300' : 'bg-white border text-gray-600'}`}>A) {renderTextContent(q.options.A)}</div>
                  <div className={`p-2 rounded ${q.correctAnswer === 'B' ? 'bg-green-100 border border-green-300' : 'bg-white border text-gray-600'}`}>B) {renderTextContent(q.options.B)}</div>
                  <div className={`p-2 rounded ${q.correctAnswer === 'C' ? 'bg-green-100 border border-green-300' : 'bg-white border text-gray-600'}`}>C) {renderTextContent(q.options.C)}</div>
                  <div className={`p-2 rounded ${q.correctAnswer === 'D' ? 'bg-green-100 border border-green-300' : 'bg-white border text-gray-600'}`}>D) {renderTextContent(q.options.D)}</div>
                </div>
                <div className="mt-2 text-xs text-blue-600 bg-blue-100 inline-block px-2 py-1 rounded">Topic: {q.topic}</div>
              </div>
            ))}
            {questions.length === 0 && <p className="text-gray-500">No questions added yet. Add manually or upload a CSV above.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageQuestions;
