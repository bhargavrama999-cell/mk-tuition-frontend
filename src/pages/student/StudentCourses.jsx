import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const StudentCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        setCourses(res.data);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchCourses();
  }, []);

  if (loading) return <div>Loading courses...</div>;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Study Material & Question Papers</h2>
      <p className="text-gray-600">View and download uploaded course materials and exam papers.</p>

      {courses.length === 0 ? (
        <div className="bg-white p-8 text-center rounded-xl border text-gray-500">
          No course materials have been uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(c => (
            <div key={c._id} className="bg-white border p-6 rounded-xl shadow-sm hover:shadow-md transition flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">📚</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{c.title}</h3>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{c.category?.name}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-6 flex-grow">{c.description}</p>
              <div className="flex gap-3">
                <a href={`http://localhost:5000/${c.pdfFile}`} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-medium">
                  View PDF
                </a>
                <a href={`http://localhost:5000/${c.pdfFile}`} download className="flex-1 text-center bg-gray-800 text-white py-2 rounded hover:bg-gray-900 transition font-medium">
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentCourses;
