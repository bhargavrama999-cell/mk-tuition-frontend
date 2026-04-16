import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const StudentQueries = () => {
  const [queries, setQueries] = useState([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchQueries = async () => {
    try {
      const res = await api.get('/queries');
      setQueries(res.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { fetchQueries(); }, []);

  const submitQuery = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    try {
      await api.post('/queries', { question });
      setQuestion('');
      fetchQueries();
    } catch (err) { alert(err.response?.data?.message || 'Error submitting query'); }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Ask a Question</h2>

      {/* Submit Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-4 text-blue-600">Post a New Question to Admin</h3>
        <form onSubmit={submitQuery} className="flex gap-4">
          <input
            type="text"
            placeholder="Type your question here…"
            className="flex-1 border p-3 rounded-lg"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            required
          />
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow">Submit</button>
        </form>
      </div>

      {/* Previous Queries */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800">My Previous Questions</h3>
        {queries.length === 0 ? (
          <p className="text-gray-500">You haven't asked any questions yet.</p>
        ) : (
          queries.map(q => (
            <div key={q._id} className={`bg-white rounded-xl shadow-sm border p-5 ${q.status === 'Replied' ? 'border-green-200' : 'border-yellow-200'}`}>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-gray-400">{new Date(q.createdAt).toLocaleString()}</span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${q.status === 'Replied' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {q.status}
                </span>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg mb-3 border-l-4 border-blue-400">
                <p className="text-gray-800 font-medium">{q.question}</p>
              </div>
              {q.reply && (
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                  <p className="text-sm font-semibold text-green-700 mb-1">Admin Reply:</p>
                  <p className="text-gray-700">{q.reply}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentQueries;
