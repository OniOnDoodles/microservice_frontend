import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/books`;

function BooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    publication_year: ''
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setBooks(response.data.data);
    } catch (error) {
      alert('Error fetching books: ' + error.message);
    } finally {
      setLoading(false);
    }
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
      if (editingBook) {
        await axios.put(`${API_URL}/${editingBook._id}`, formData);
        alert('✨ Book updated successfully!');
      } else {
        await axios.post(API_URL, formData);
        alert('✨ Book created successfully!');
      }
      
      setFormData({ title: '', author: '', genre: '', publication_year: '' });
      setShowForm(false);
      setEditingBook(null);
      fetchBooks();
    } catch (error) {
      alert('Error saving book: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book? 🥺')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        alert('Book deleted successfully!');
        fetchBooks();
      } catch (error) {
        alert('Error deleting book: ' + error.message);
      }
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      genre: book.genre,
      publication_year: book.publication_year
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setFormData({ title: '', author: '', genre: '', publication_year: '' });
    setShowForm(false);
    setEditingBook(null);
  };

  if (loading) {
    return <div className="text-center py-8 text-purple-600">✨ Loading books...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Add Book Button */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            background: 'linear-gradient(to right, #C084FC, #F472B6)',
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
          {showForm ? '✖ Cancel' : '✨ Add New Book'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', padding: '2.5rem', borderRadius: '1.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', background: 'linear-gradient(to right, #9333EA, #DB2777)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {editingBook ? '✏️ Edit Book' : '✨ Add New Book'}
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem', color: '#7C3AED' }}>📖 Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                style={{ width: '100%', border: '2px solid #DDD6FE', borderRadius: '0.75rem', padding: '0.75rem 1rem', outline: 'none' }}
                placeholder="Enter book title"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem', color: '#7C3AED' }}>✍️ Author</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                style={{ width: '100%', border: '2px solid #DDD6FE', borderRadius: '0.75rem', padding: '0.75rem 1rem', outline: 'none' }}
                placeholder="Enter author name"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem', color: '#7C3AED' }}>🏷️ Genre</label>
              <input
                type="text"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                required
                style={{ width: '100%', border: '2px solid #DDD6FE', borderRadius: '0.75rem', padding: '0.75rem 1rem', outline: 'none' }}
                placeholder="Enter genre"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem', color: '#7C3AED' }}>📅 Publication Year</label>
              <input
                type="number"
                name="publication_year"
                value={formData.publication_year}
                onChange={handleChange}
                required
                style={{ width: '100%', border: '2px solid #DDD6FE', borderRadius: '0.75rem', padding: '0.75rem 1rem', outline: 'none' }}
                placeholder="Enter year"
              />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  background: 'linear-gradient(to right, #A855F7, #EC4899)',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '0.75rem',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              >
                {editingBook ? '💾 Update Book' : '✨ Create Book'}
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

      {/* Books Table */}
      <div style={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', borderRadius: '1.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'linear-gradient(to right, #D8B4FE, #F9A8D4)' }}>
              <tr>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>📖 Title</th>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>✍️ Author</th>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>🏷️ Genre</th>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>📅 Year</th>
                <th style={{ padding: '1.5rem 2rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}>⚡ Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: '3rem 2rem', textAlign: 'center', color: '#C084FC' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📚</div>
                    No books found. Add your first book! ✨
                  </td>
                </tr>
              ) : (
                books.map((book, index) => (
                  <tr key={book._id} style={{ background: index % 2 === 0 ? 'white' : 'rgba(243,232,255,0.3)' }}>
                    <td style={{ padding: '1.5rem 2rem', fontWeight: '500', color: '#581C87' }}>{book.title}</td>
                    <td style={{ padding: '1.5rem 2rem', color: '#7C3AED' }}>{book.author}</td>
                    <td style={{ padding: '1.5rem 2rem', color: '#7C3AED' }}>{book.genre}</td>
                    <td style={{ padding: '1.5rem 2rem', color: '#7C3AED' }}>{book.publication_year}</td>
                    <td style={{ padding: '1.5rem 2rem' }}>
                      <button
                        onClick={() => handleEdit(book)}
                        style={{ color: '#3B82F6', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', marginRight: '1rem' }}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(book._id)}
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

export default BooksPage;