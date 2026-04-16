import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ManageCarousel = () => {
  const [carousels, setCarousels] = useState([]);
  const [title, setTitle] = useState('');
  const [image, setImage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editImage, setEditImage] = useState(null);

  const fetchCarousels = async () => {
    try {
      const res = await api.get('/carousel');
      setCarousels(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchCarousels(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!image) return alert('Please select an image');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('image', image);
    try {
      await api.post('/carousel', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setTitle(''); setImage(null);
      fetchCarousels();
    } catch (err) { alert(err.response?.data?.message || 'Error adding carousel'); }
  };

  const handleUpdate = async (id) => {
    const formData = new FormData();
    formData.append('title', editTitle);
    if (editImage) formData.append('image', editImage);
    try {
      await api.put(`/carousel/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setEditingId(null); setEditTitle(''); setEditImage(null);
      fetchCarousels();
    } catch (err) { alert(err.response?.data?.message || 'Error updating'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this carousel item?')) return;
    try {
      await api.delete(`/carousel/${id}`);
      fetchCarousels();
    } catch (err) { alert(err.response?.data?.message || 'Error deleting'); }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Manage Carousel</h2>

      {/* Add New */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-2 text-blue-600">Add New Carousel Slide</h3>
        <p className="text-xs text-gray-600 mb-4 bg-blue-50 inline-block px-3 py-1 rounded border border-blue-100">
          💡 <span className="font-semibold text-gray-800">Note:</span> For the best display quality, we recommend uploading images with dimensions of <strong>1920x1080 pixels</strong> (or any 16:9 aspect ratio).
        </p>
        <form onSubmit={handleAdd} className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input type="text" className="w-full border p-2 rounded" placeholder="Slide Title" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <input type="file" accept="image/*" className="w-full border p-2 rounded bg-white" onChange={e => setImage(e.target.files[0])} required />
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 h-10">Add Slide</button>
        </form>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {carousels.map(c => (
          <div key={c._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <img src={`http://localhost:5000/${c.image}`} alt={c.title} className="w-full h-48 object-cover" />
            
            {editingId === c._id ? (
              <div className="p-4 space-y-3">
                <input type="text" className="w-full border p-2 rounded" value={editTitle} onChange={e => setEditTitle(e.target.value)} />
                <input type="file" accept="image/*" className="w-full border p-2 rounded bg-white" onChange={e => setEditImage(e.target.files[0])} />
                <div className="flex gap-2">
                  <button onClick={() => handleUpdate(c._id)} className="bg-green-600 text-white px-4 py-1 rounded text-sm hover:bg-green-700">Save</button>
                  <button onClick={() => setEditingId(null)} className="bg-gray-400 text-white px-4 py-1 rounded text-sm hover:bg-gray-500">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="p-4">
                <h4 className="font-bold text-lg mb-3">{c.title}</h4>
                <div className="flex gap-2">
                  <button onClick={() => { setEditingId(c._id); setEditTitle(c.title); }} className="bg-yellow-500 text-white px-4 py-1 rounded text-sm hover:bg-yellow-600">Edit</button>
                  <button onClick={() => handleDelete(c._id)} className="bg-red-500 text-white px-4 py-1 rounded text-sm hover:bg-red-600">Delete</button>
                </div>
              </div>
            )}
          </div>
        ))}
        {carousels.length === 0 && <p className="text-gray-500 col-span-full text-center py-8">No carousel slides yet. Add one above!</p>}
      </div>
    </div>
  );
};

export default ManageCarousel;
