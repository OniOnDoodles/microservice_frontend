import { useState, useEffect } from 'react';
import axios from 'axios';

const INVENTORY_API = `${import.meta.env.VITE_INVENTORY_API_URL}/api/inventory`;
const BOOKS_API = `${import.meta.env.VITE_API_URL}/api/books`;

function InventoryPage() {
  const [inventory, setInventory] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    bookId: '',
    quantity: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [inventoryRes, booksRes] = await Promise.all([
        axios.get(INVENTORY_API),
        axios.get(BOOKS_API)
      ]);
      setInventory(inventoryRes.data.data);
      setBooks(booksRes.data.data);
    } catch (error) {
      alert('Error fetching data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getBookTitle = (bookId) => {
    const book = books.find(b => b._id === bookId);
    return book ? book.title : 'Unknown Book';
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await axios.put(`${INVENTORY_API}/${editingItem.bookId}`, { quantity: formData.quantity });
        alert('✨ Inventory updated successfully!');
      } else {
        await axios.post(INVENTORY_API, formData);
        alert('✨ Inventory created successfully!');
      }
      
      setFormData({ bookId: '', quantity: '' });
      setShowForm(false);
      setEditingItem(null);
      fetchData();
    } catch (error) {
      alert('Error saving inventory: ' + error.message);
    }
  };

  const handleDelete = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this inventory? 🥺')) {
      try {
        await axios.delete(`${INVENTORY_API}/${bookId}`);
        alert('Inventory deleted successfully!');
        fetchData();
      } catch (error) {
        alert('Error deleting inventory: ' + error.message);
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      bookId: item.bookId,
      quantity: item.quantity
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setFormData({ bookId: '', quantity: '' });
    setShowForm(false);
    setEditingItem(null);
  };

  if (loading) {
    return <div className="text-center py-8 text-pink-600">✨ Loading inventory...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Add Inventory Button */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            background: 'linear-gradient(to right, #F472B6, #60A5FA)',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '9999px',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'all 0.3s'
          }}
        >
          {showForm ? '✖ Cancel' : '✨ Add New Inventory'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', padding: '2.5rem', borderRadius: '1.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', background: 'linear-gradient(to right, #DB2777, #2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {editingItem ? '✏️ Edit Inventory' : '✨ Add New Inventory'}
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem', color: '#BE185D' }}>📚 Select Book</label>
              <select
                name="bookId"
                value={formData.bookId}
                onChange={handleChange}
                required
                disabled={editingItem}
                style={{ width: '100%', border: '2px solid #FBCFE8', borderRadius: '0.75rem', padding: '0.75rem 1rem', outline: 'none', background: editingItem ? '#F3F4F6' : 'white' }}
              >
                <option value="">-- Select a Book --</option>
                {books.map((book) => (
                  <option key={book._id} value={book._id}>
                    {book.title} by {book.author}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem', color: '#BE185D' }}>📦 Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
                min="0"
                style={{ width: '100%', border: '2px solid #FBCFE8', borderRadius: '0.75rem', padding: '0.75rem 1rem', outline: 'none' }}
                placeholder="Enter quantity"
              />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  background: 'linear-gradient(to right, #EC4899, #3B82F6)',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '0.75rem',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              >
                {editingItem ? '💾 Update Inventory' : '✨ Create Inventory'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                style={{
                  flex: 1,
                  background: '#E5E7EB',
                  color: '#374151',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '0.75rem',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Inventory Table */}
      <div style={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', borderRadius: '1.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'linear-gradient(to right, #F9A8D4, #BFDBFE)' }}>
              <tr>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>📚 Book Title</th>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>📦 Quantity</th>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>🕐 Last Updated</th>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>⚡ Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '3rem 2rem', textAlign: 'center', color: '#F472B6' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📦</div>
                    No inventory found. Add your first inventory! ✨
                  </td>
                </tr>
              ) : (
                inventory.map((item, index) => (
                  <tr key={item._id} style={{ background: index % 2 === 0 ? 'white' : 'rgba(252,231,243,0.3)' }}>
                    <td style={{ padding: '1.5rem 2rem', fontWeight: '500', color: '#831843' }}>
                      {getBookTitle(item.bookId)}
                    </td>
                    <td style={{ padding: '1.5rem 2rem', color: '#BE185D' }}>{item.quantity}</td>
                    <td style={{ padding: '1.5rem 2rem', fontSize: '0.875rem', color: '#DB2777' }}>
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '1.5rem 2rem' }}>
                      <button
                        onClick={() => handleEdit(item)}
                        style={{ color: '#3B82F6', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', marginRight: '1rem' }}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.bookId)}
                        style={{ color: '#EC4899', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default InventoryPage;