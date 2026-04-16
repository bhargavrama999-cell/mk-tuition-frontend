import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const PerformanceDashboard = () => {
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

  if (loading) return <div>Loading performance data...</div>;

  // Aggregate: group by student, calculate total score and total questions
  const studentMap = {};
  results.forEach(r => {
    const stuId = r.student?._id || 'unknown';
    if (!studentMap[stuId]) {
      studentMap[stuId] = {
        name: r.student?.name || 'Unknown',
        email: r.student?.email || '',
        totalScore: 0,
        totalQuestions: 0,
        attempts: 0,
      };
    }
    studentMap[stuId].totalScore += r.score;
    studentMap[stuId].totalQuestions += r.totalQuestions;
    studentMap[stuId].attempts += 1;
  });

  const rankings = Object.values(studentMap)
    .map(s => ({
      ...s,
      percentage: s.totalQuestions > 0 ? ((s.totalScore / s.totalQuestions) * 100).toFixed(1) : 0,
    }))
    .sort((a, b) => b.percentage - a.percentage);

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Student Performance Rankings</h2>

      {rankings.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border text-center text-gray-500">No assessment data available yet.</div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-4">#</th>
                <th className="p-4">Student Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Attempts</th>
                <th className="p-4">Total Score</th>
                <th className="p-4">Accuracy %</th>
              </tr>
            </thead>
            <tbody>
              {rankings.map((s, i) => (
                <tr key={i} className={`border-b hover:bg-gray-50 ${i === 0 ? 'bg-yellow-50' : i === 1 ? 'bg-gray-50' : i === 2 ? 'bg-orange-50' : ''}`}>
                  <td className="p-4 font-bold text-lg">
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                  </td>
                  <td className="p-4 font-semibold">{s.name}</td>
                  <td className="p-4 text-gray-600">{s.email}</td>
                  <td className="p-4">{s.attempts}</td>
                  <td className="p-4">{s.totalScore} / {s.totalQuestions}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-gray-200 rounded-full h-2.5">
                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${Math.min(s.percentage, 100)}%` }}></div>
                      </div>
                      <span className="font-bold text-sm">{s.percentage}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PerformanceDashboard;
