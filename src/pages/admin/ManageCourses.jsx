import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('');
  const [pdfFile, setPdfFile] = useState(null);

  const fetchData = async () => {
    try {
      const [cRes, catRes] = await Promise.all([
        api.get('/courses'),
        api.get('/students/categories'),
      ]);
      setCourses(cRes.data);
      setCategories(catRes.data);
      if (catRes.data.length > 0 && !category) setCategory(catRes.data[0]._id);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!pdfFile) return alert('Please select a PDF file');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', desc);
    formData.append('category', category);
    formData.append('pdf', pdfFile);
    try {
      await api.post('/courses', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setTitle(''); setDesc(''); setPdfFile(null);
      fetchData();
    } catch (err) { alert(err.response?.data?.message || 'Error uploading course'); }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Courses & Question Papers</h2>

      {/* Upload Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-4 text-teal-600">Upload New Course / Question Paper (PDF)</h3>
        <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Course / Paper Title" className="border p-2 rounded" value={title} onChange={e => setTitle(e.target.value)} required />
          <select className="border p-2 rounded" value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <input type="text" placeholder="Short Description" className="border p-2 rounded md:col-span-2" value={desc} onChange={e => setDesc(e.target.value)} />
          <input type="file" accept=".pdf" className="border p-2 rounded bg-white md:col-span-2" onChange={e => setPdfFile(e.target.files[0])} required />
          <button className="bg-teal-600 text-white px-6 py-2 rounded shadow hover:bg-teal-700 md:col-span-2">Upload PDF Course</button>
        </form>
      </div>

      {/* List Courses */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(c => (
          <div key={c._id} className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">📄</span>
              <div>
                <h4 className="font-bold text-lg">{c.title}</h4>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">{c.category?.name}</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4 flex-grow">{c.description}</p>
            <a href={`http://localhost:5000/${c.pdfFile}`} target="_blank" rel="noopener noreferrer" className="text-center bg-gray-800 text-white py-2 rounded hover:bg-gray-900 transition">
              View / Download PDF
            </a>
          </div>
        ))}
        {courses.length === 0 && <p className="text-gray-500 col-span-full text-center py-8">No courses uploaded yet.</p>}
      </div>
    </div>
  );
};

export default ManageCourses;
