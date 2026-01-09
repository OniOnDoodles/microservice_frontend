import { useState } from 'react';
import BooksPage from './pages/BooksPage';
import InventoryPage from './pages/InventoryPage';

function App() {
  const [activeTab, setActiveTab] = useState('books');

  return (
    <div style={{ minHeight: '100vh', padding: '3rem', background: 'linear-gradient(135deg, #E0C3FC 0%, #FFD6F0 50%, #C7E9FB 100%)' }}>
      {/* Header */}
      <header style={{ background: 'linear-gradient(to right, #C084FC, #F472B6, #60A5FA)', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', borderRadius: '1.5rem', marginBottom: '3rem', padding: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', textAlign: 'center', margin: 0 }}>
          ✨ Library Management System 📚
        </h1>
        <p style={{ textAlign: 'center', color: '#E9D5FF', marginTop: '0.5rem' }}>Manage your books beautifully</p>
      </header>

      {/* Navigation Tabs */}
      <div style={{ maxWidth: '80rem', margin: '0 auto', marginBottom: '3rem', display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
        <button
          onClick={() => setActiveTab('books')}
          style={{
            padding: '1rem 2.5rem',
            borderRadius: '9999px',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s',
            ...(activeTab === 'books' 
              ? { background: 'linear-gradient(to right, #C084FC, #F472B6)', color: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }
              : { background: 'white', color: '#9333EA' })
          }}
        >
          📖 Books
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          style={{
            padding: '1rem 2.5rem',
            borderRadius: '9999px',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s',
            ...(activeTab === 'inventory'
              ? { background: 'linear-gradient(to right, #F472B6, #60A5FA)', color: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }
              : { background: 'white', color: '#EC4899' })
          }}
        >
          📦 Inventory
        </button>
      </div>

      {/* Content */}
      <main style={{ maxWidth: '80rem', margin: '0 auto' }}>
        {activeTab === 'books' ? <BooksPage /> : <InventoryPage />}
      </main>
    </div>
  );
}

export default App;