import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

const AvailableAssessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const res = await api.get('/assessments');
        setAssessments(res.data);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchAssessments();
  }, []);

  if (loading) return <div>Loading assessments...</div>;

  const now = new Date();

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Available Mock Tests</h2>
      <p className="text-gray-600">These assessments have been tailored for your enrolled category.</p>

      {assessments.length === 0 ? (
        <div className="bg-gray-50 border p-8 text-center rounded-xl text-gray-500">
          No assessments are currently active for your category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assessments.map(a => {
            const hasStarted = !a.startDate || new Date(a.startDate) <= now;
            const hasEnded = a.endDate && new Date(a.endDate) < now;
            const isBlocked = a.blocked;
            const canTake = hasStarted && !hasEnded && !isBlocked;

            return (
              <div key={a._id} className={`bg-white border p-6 rounded-xl shadow-sm hover:shadow-md transition flex flex-col ${!canTake ? 'opacity-70' : ''}`}>
                <h3 className="text-xl font-bold mb-2 text-indigo-700">{a.title}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{a.description}</p>
                <div className="flex justify-between items-center bg-gray-50 p-3 rounded mb-3 text-sm">
                  <span className="font-semibold text-gray-700">⏱ {a.duration} Minutes</span>
                  <span className="text-gray-500">Auto-Submit</span>
                </div>

                {a.startDate && (
                  <div className="text-xs text-gray-500 mb-1">📅 Starts: {new Date(a.startDate).toLocaleString()}</div>
                )}
                {a.endDate && (
                  <div className="text-xs text-gray-500 mb-3">📅 Ends: {new Date(a.endDate).toLocaleString()}</div>
                )}

                {isBlocked ? (
                  <div className="w-full text-center bg-red-100 text-red-700 py-3 rounded-lg font-bold">🚫 Blocked by Admin</div>
                ) : hasEnded ? (
                  <div className="w-full text-center bg-gray-200 text-gray-600 py-3 rounded-lg font-bold">⏰ Exam Ended</div>
                ) : !hasStarted ? (
                  <div className="w-full text-center bg-yellow-100 text-yellow-800 py-3 rounded-lg font-bold">⏳ Not Started Yet</div>
                ) : (
                  <Link 
                    to={`/dashboard/take-assessment/${a._id}`}
                    className="w-full text-center bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
                  >
                    Start Assessment
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AvailableAssessments;
