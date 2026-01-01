import { useState, useEffect } from 'react';
import { getAllEvents, createEvent, updateEvent, deleteEvent } from './api';

function App() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ name: '', date: '', location: '' });
  const [editId, setEditId] = useState(null);
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEvents();
  }, [sortBy, sortDir, page, size]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getAllEvents(page, size, sortBy, sortDir);
      setEvents(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error loading events:', error);
      console.error('Error response:', error.response);
      setError(`Failed to load events: ${error.message}. Response: ${error.response?.status} ${error.response?.statusText}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      if (editId) {
        await updateEvent(editId, form);
        setEditId(null);
      } else {
        await createEvent(form);
      }
      setForm({ name: '', date: '', location: '' });
      loadEvents();
    } catch (error) {
      console.error('Error saving event:', error);
      setError('Failed to save event');
    }
  };

  const handleEdit = (event) => {
    setForm({ name: event.name, date: event.date, location: event.location });
    setEditId(event.id);
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await deleteEvent(id);
      loadEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
      setError('Failed to delete event');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Event Management</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">{editId ? 'Edit Event' : 'Create Event'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Event Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
                {editId ? 'Update' : 'Create'}
              </button>
              {editId && (
                <button type="button" onClick={() => { setEditId(null); setForm({ name: '', date: '', location: '' }); }} className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Filters & Sorting</h3>
          <div className="flex gap-4 mb-4">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border rounded">
              <option value="id">Sort by ID</option>
              <option value="name">Sort by Name</option>
              <option value="date">Sort by Date</option>
              <option value="location">Sort by Location</option>
            </select>
            <select value={sortDir} onChange={(e) => setSortDir(e.target.value)} className="px-4 py-2 border rounded">
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
            <select value={size} onChange={(e) => setSize(Number(e.target.value))} className="px-4 py-2 border rounded">
              <option value="5">5 per page</option>
              <option value="10">10 per page</option>
              <option value="20">20 per page</option>
            </select>
          </div>
          
          <div className="flex gap-4 items-center">
            <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50">Previous</button>
            <span>Page {page + 1} of {totalPages || 1}</span>
            <button onClick={() => setPage(page + 1)} disabled={page >= totalPages - 1} className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50">Next</button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">Loading...</div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {events.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No events found</td>
                  </tr>
                ) : (
                  events.map((event) => (
                    <tr key={event.id}>
                      <td className="px-6 py-4">{event.id}</td>
                      <td className="px-6 py-4">{event.name}</td>
                      <td className="px-6 py-4">{event.date}</td>
                      <td className="px-6 py-4">{event.location || 'N/A'}</td>
                      <td className="px-6 py-4 space-x-2">
                        <button onClick={() => handleEdit(event)} className="text-blue-600 hover:text-blue-800">Edit</button>
                        <button onClick={() => handleDelete(event.id)} className="text-red-600 hover:text-red-800">Delete</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
