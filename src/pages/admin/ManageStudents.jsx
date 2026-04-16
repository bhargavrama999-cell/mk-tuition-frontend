import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ManageStudents = () => {
  const [categories, setCategories] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Forms
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  const [stuName, setStuName] = useState('');
  const [stuEmail, setStuEmail] = useState('');
  const [stuPassword, setStuPassword] = useState('');
  const [stuCat, setStuCat] = useState('');

  const [csvFile, setCsvFile] = useState(null);

  const fetchData = async () => {
    try {
      const [catsRes, stdsRes] = await Promise.all([
        api.get('/students/categories'),
        api.get('/students')
      ]);
      setCategories(catsRes.data);
      setStudents(stdsRes.data);
      if(catsRes.data.length > 0 && !stuCat) setStuCat(catsRes.data[0]._id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/students/categories', { name: catName, description: catDesc });
      setCatName(''); setCatDesc('');
      fetchData();
    } catch(err) { alert(err.response?.data?.message || 'Error'); }
  };

  const addStudent = async (e) => {
    e.preventDefault();
    try {
      await api.post('/students', { name: stuName, email: stuEmail, password: stuPassword, categoryId: stuCat });
      setStuName(''); setStuEmail(''); setStuPassword('');
      fetchData();
    } catch(err) { alert(err.response?.data?.message || 'Error'); }
  };

  const uploadCSV = async (e) => {
    e.preventDefault();
    if (!csvFile) return alert('Select file');
    const formData = new FormData();
    formData.append('file', csvFile);
    try {
      await api.post('/students/upload-csv', formData, { headers: { 'Content-Type': 'multipart/form-data' }});
      setCsvFile(null);
      alert('Upload successful');
      fetchData();
    } catch(err) { alert(err.response?.data?.message || 'Error'); }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Manage Students & Groups</h2>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* Manage Categories */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-blue-600">Add Student Group / Category</h3>
          <form onSubmit={addCategory} className="space-y-4">
            <input type="text" placeholder="Category Name (e.g., Class 10)" className="w-full border p-2 rounded" value={catName} onChange={e=>setCatName(e.target.value)} required />
            <input type="text" placeholder="Description" className="w-full border p-2 rounded" value={catDesc} onChange={e=>setCatDesc(e.target.value)} />
            <button className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">Add Category</button>
          </form>
          
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Existing Categories:</h4>
            <ul className="space-y-2">
              {categories.map(c => <li key={c._id} className="bg-gray-50 p-2 rounded border">{c.name} <span className="text-sm text-gray-500">- {c.description}</span></li>)}
            </ul>
          </div>
        </div>

        {/* Add Student Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-green-600">Manual Student Entry</h3>
          <form onSubmit={addStudent} className="space-y-4">
            <input type="text" placeholder="Full Name" className="w-full border p-2 rounded" value={stuName} onChange={e=>setStuName(e.target.value)} required />
            <input type="email" placeholder="Email Address" className="w-full border p-2 rounded" value={stuEmail} onChange={e=>setStuEmail(e.target.value)} required />
            <input type="password" placeholder="Initial Password" className="w-full border p-2 rounded" value={stuPassword} onChange={e=>setStuPassword(e.target.value)} required />
            <select className="w-full border p-2 rounded" value={stuCat} onChange={e=>setStuCat(e.target.value)}>
              {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <button className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700">Add Student</button>
          </form>
        </div>

      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-purple-600">Bulk Upload Students via CSV</h3>
          <div className="flex gap-4 items-center">
            <input type="file" accept=".csv" onChange={e=>setCsvFile(e.target.files[0])} className="border p-2 rounded" />
            <button onClick={uploadCSV} className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700">Upload CSV</button>
          </div>
          <p className="text-sm text-gray-500 mt-2">CSV format: name, email, password, categoryName</p>
      </div>

      {/* Student List */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
          <h3 className="text-lg font-bold mb-4">Enrolled Students</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 border-b">Name</th>
                  <th className="p-3 border-b">Email</th>
                  <th className="p-3 border-b">Category / Group</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s._id} className="hover:bg-gray-50">
                    <td className="p-3 border-b">{s.name}</td>
                    <td className="p-3 border-b">{s.email}</td>
                    <td className="p-3 border-b">{s.category?.name || 'Unassigned'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      </div>

    </div>
  );
};

export default ManageStudents;
