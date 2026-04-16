import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await api.get('/results');
        setResults(res.data);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchResults();
  }, []);

  if (loading) return <div>Loading results...</div>;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">All Student Results</h2>

      {results.length === 0 ? (
        <div className="bg-white p-8 text-center rounded-xl border text-gray-500">No exam results recorded yet.</div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="p-4">#</th>
                  <th className="p-4">Student</th>
                  <th className="p-4">Assessment</th>
                  <th className="p-4">Score</th>
                  <th className="p-4">Accuracy</th>
                  <th className="p-4">Weak Topics</th>
                  <th className="p-4">Strong Topics</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>
              <tbody>
                {[...results].reverse().map((r, i) => {
                  const pct = r.totalQuestions > 0 ? ((r.score / r.totalQuestions) * 100).toFixed(1) : 0;
                  return (
                    <tr key={r._id} className="border-b hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-400">{i + 1}</td>
                      <td className="p-4">
                        <div className="font-semibold">{r.student?.name || 'Unknown'}</div>
                        <div className="text-xs text-gray-500">{r.student?.email}</div>
                      </td>
                      <td className="p-4 font-medium">{r.assessment?.title || 'Unknown'}</td>
                      <td className="p-4 font-bold">{r.score} / {r.totalQuestions}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${pct >= 70 ? 'bg-green-500' : pct >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                              style={{ width: `${Math.min(pct, 100)}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold">{pct}%</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {r.feedback?.weakTopics?.map((t, idx) => (
                            <span key={idx} className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded">{t}</span>
                          ))}
                          {(!r.feedback?.weakTopics || r.feedback.weakTopics.length === 0) && <span className="text-gray-400 text-xs">—</span>}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {r.feedback?.strongTopics?.map((t, idx) => (
                            <span key={idx} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">{t}</span>
                          ))}
                          {(!r.feedback?.strongTopics || r.feedback.strongTopics.length === 0) && <span className="text-gray-400 text-xs">—</span>}
                        </div>
                      </td>
                      <td className="p-4 text-sm text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminResults;
