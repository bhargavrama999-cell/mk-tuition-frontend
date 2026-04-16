import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminQueries = () => {
  const [queries, setQueries] = useState([]);
  const [replyText, setReplyText] = useState({});

  const fetchQueries = async () => {
    try {
      const res = await api.get('/queries');
      setQueries(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchQueries(); }, []);

  const handleReply = async (id) => {
    const reply = replyText[id];
    if (!reply) return alert('Please type a reply');
    try {
      await api.post(`/queries/${id}/reply`, { reply });
      setReplyText(prev => ({ ...prev, [id]: '' }));
      fetchQueries();
    } catch (err) { alert(err.response?.data?.message || 'Error replying'); }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Student Queries</h2>

      {queries.length === 0 ? (
        <div className="bg-white p-8 text-center rounded-xl border text-gray-500">No queries received yet.</div>
      ) : (
        <div className="space-y-6">
          {queries.map(q => (
            <div key={q._id} className={`bg-white rounded-xl shadow-sm border p-6 ${q.status === 'Replied' ? 'border-green-200' : 'border-yellow-200'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="font-bold text-gray-800">{q.student?.name || 'Unknown Student'}</span>
                  <span className="text-xs ml-3 text-gray-400">{new Date(q.createdAt).toLocaleString()}</span>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${q.status === 'Replied' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {q.status}
                </span>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg mb-4 border-l-4 border-blue-400">
                <p className="text-gray-700">{q.question}</p>
              </div>

              {q.reply ? (
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                  <p className="text-sm font-semibold text-green-700 mb-1">Admin Reply:</p>
                  <p className="text-gray-700">{q.reply}</p>
                </div>
              ) : (
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Type your reply…"
                    className="flex-1 border p-2 rounded"
                    value={replyText[q._id] || ''}
                    onChange={e => setReplyText(prev => ({ ...prev, [q._id]: e.target.value }))}
                  />
                  <button onClick={() => handleReply(q._id)} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 shadow">Reply</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminQueries;
