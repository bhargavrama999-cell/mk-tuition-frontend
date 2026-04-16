import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const MyResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await api.get('/results');
        setResults(res.data);
      } catch(err) { console.error(err); } finally { setLoading(false); }
    };
    fetchResults();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">My Performance & AI Feedback</h2>
      
      {results.length === 0 ? (
        <div className="bg-white p-8 text-center rounded-xl border border-gray-200 text-gray-500">
          You haven't completed any assessments yet.
        </div>
      ) : (
        <div className="grid gap-8">
          {/* Reverse array to show latest first */}
          {[...results].reverse().map(r => (
            <div key={r._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              
              {/* Header Box */}
              <div className="bg-indigo-900 text-white p-6 flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{r.assessment?.title || 'Unknown Assessment'}</h3>
                  <p className="text-indigo-200 text-sm">Completed on {new Date(r.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-extrabold text-green-400">{r.score} <span className="text-2xl text-white opacity-50">/ {r.totalQuestions}</span></div>
                  <div className="text-sm font-semibold text-indigo-200 uppercase tracking-widest mt-1">Score</div>
                </div>
              </div>

              {/* Body */}
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                 
                 {/* Topics Feedback */}
                 <div>
                    <h4 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Topic Mastery</h4>
                    
                    <div className="mb-4">
                      <strong className="text-green-600 flex items-center gap-2 mb-2">🟢 Strong Topics</strong>
                      <div className="flex flex-wrap gap-2">
                        {r.feedback.strongTopics.length > 0 ? r.feedback.strongTopics.map((t, idx) => (
                           <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">{t}</span>
                        )) : <span className="text-gray-400 text-sm italic">Need more data</span>}
                      </div>
                    </div>

                    <div>
                      <strong className="text-red-600 flex items-center gap-2 mb-2">🔴 Focus Areas (Weaknesses)</strong>
                      <div className="flex flex-wrap gap-2">
                        {r.feedback.weakTopics.length > 0 ? r.feedback.weakTopics.map((t, idx) => (
                           <span key={idx} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm border border-red-200">{t}</span>
                        )) : <span className="text-gray-400 text-sm italic">None detected!</span>}
                      </div>
                    </div>
                 </div>

                 {/* AI Suggestions Box */}
                 <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl relative">
                    <div className="absolute -top-3 -left-3 bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow">
                      AI
                    </div>
                    <h4 className="font-bold text-blue-900 mb-2 ml-4">Smart Suggestions</h4>
                    <p className="text-blue-800 leading-relaxed italic ml-4"> "{r.feedback.suggestions}" </p>
                    
                    <div className="mt-8 pt-4 border-t border-blue-200 text-sm text-blue-600">
                      <strong>Analysis Strategy:</strong> Based on the topics mapping of your incorrect vs correct answers.
                    </div>
                 </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyResults;
