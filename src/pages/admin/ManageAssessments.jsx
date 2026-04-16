import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

const ManageAssessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [categories, setCategories] = useState([]);
  
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  const [editingId, setEditingId] = useState(null);

  const fetchData = async () => {
    try {
      const [assRes, catRes] = await Promise.all([
        api.get('/assessments'),
        api.get('/students/categories')
      ]);
      setAssessments(assRes.data);
      setCategories(catRes.data);
      if (catRes.data.length > 0 && !category && !editingId) setCategory(catRes.data[0]._id);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchData(); }, []);

  const toDateTimeLocal = (date) => {
    if (!date) return '';
    const d = new Date(date);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0,16);
  };

  const handleEditClick = (assessment) => {
    setEditingId(assessment._id);
    setTitle(assessment.title);
    setDesc(assessment.description || '');
    setDuration(assessment.duration);
    setCategory(assessment.category?._id || '');
    setStartDate(toDateTimeLocal(assessment.startDate));
    setEndDate(toDateTimeLocal(assessment.endDate));
    
    // scroll to top smoothly to see the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDesc('');
    setDuration('');
    setStartDate('');
    setEndDate('');
    if (categories.length > 0) setCategory(categories[0]._id);
  };

  const createOrUpdateAssessment = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title,
        description: desc,
        duration: Number(duration),
        category,
        active: true,
        startDate: startDate || null,
        endDate: endDate || null,
      };

      if (editingId) {
        await api.put(`/assessments/${editingId}`, payload);
        alert('Assessment updated successfully');
      } else {
        await api.post('/assessments', payload);
      }
      
      resetForm();
      fetchData();
    } catch (err) { alert(err.response?.data?.message || 'Error saving assessment'); }
  };

  const deleteAssessment = async (id) => {
    if (!window.confirm("Are you sure you want to completely delete this assessment? All of its questions will also be lost forever!")) return;
    try {
      await api.delete(`/assessments/${id}`);
      fetchData();
    } catch (err) { alert(err.response?.data?.message || 'Error deleting'); }
  };

  const toggleBlock = async (id) => {
    try {
      await api.put(`/assessments/${id}/block`);
      fetchData();
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Not Set';
    return new Date(dateStr).toLocaleString();
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Assessment Manager</h2>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-indigo-600">
            {editingId ? 'Editing Assessment' : 'Create New Assessment'}
          </h3>
          {editingId && (
            <button onClick={resetForm} className="text-sm bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300">
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={createOrUpdateAssessment} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Assessment Title" className="border p-2 rounded" value={title} onChange={e => setTitle(e.target.value)} required />
          <input type="number" placeholder="Duration (Minutes)" className="border p-2 rounded" value={duration} onChange={e => setDuration(e.target.value)} required />
          <input type="text" placeholder="Short Description" className="border p-2 rounded md:col-span-2" value={desc} onChange={e => setDesc(e.target.value)} />
          <select className="border p-2 rounded" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="" disabled>Select Student Category</option>
            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <div></div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Exam Start Date & Time</label>
            <input type="datetime-local" className="border p-2 rounded w-full" value={startDate} onChange={e => setStartDate(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Exam End Date & Time</label>
            <input type="datetime-local" className="border p-2 rounded w-full" value={endDate} onChange={e => setEndDate(e.target.value)} />
          </div>
          <button className={`text-white px-4 py-2 rounded shadow md:col-span-2 ${editingId ? 'bg-orange-500 hover:bg-orange-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
            {editingId ? 'Update Assessment Details' : 'Create Assessment Container'}
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-4">Existing Assessments</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assessments.map(a => (
            <div key={a._id} className={`border p-5 rounded-lg shadow-sm hover:shadow relative flex flex-col ${a.blocked ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-bold">{a.category?.name}</span>
                {a.blocked && <span className="text-xs bg-red-600 text-white px-2 py-1 rounded-full font-bold">🚫 BLOCKED</span>}
              </div>
              <h4 className="font-bold text-xl mb-1">{a.title}</h4>
              <p className="text-sm text-gray-600 mb-1">⏱ {a.duration} mins timer</p>
              <p className="text-gray-500 text-sm mb-2">{a.description}</p>
              
              <div className="text-xs text-gray-500 space-y-1 mb-4 bg-white p-2 rounded border">
                <div>📅 Start: <strong>{formatDate(a.startDate)}</strong></div>
                <div>📅 End: <strong>{formatDate(a.endDate)}</strong></div>
              </div>
              
              <div className="mt-auto space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => handleEditClick(a)} className="bg-orange-100 text-orange-700 py-2 rounded font-semibold hover:bg-orange-200 transition">
                    ✏️ Edit
                  </button>
                  <button onClick={() => deleteAssessment(a._id)} className="bg-gray-200 text-gray-700 py-2 rounded font-semibold hover:bg-gray-300 transition">
                    🗑️ Delete
                  </button>
                </div>
                <Link 
                  to={`/dashboard/assessments/${a._id}/questions`} 
                  className="block bg-gray-800 text-white text-center py-2 rounded font-semibold hover:bg-gray-900 transition"
                >
                  Manage MCQs
                </Link>
                <button 
                  onClick={() => toggleBlock(a._id)}
                  className={`w-full py-2 rounded font-semibold transition ${a.blocked ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}
                >
                  {a.blocked ? '✅ Unblock Exam' : '🚫 Block Exam'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageAssessments;
