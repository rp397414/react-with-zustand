
import React, { useState } from 'react';
import { useItemStore, type Item } from './store';

export default function App() {
  const items = useItemStore((state) => state.items);
  const addItem = useItemStore((state) => state.addItem);
  const updateItem = useItemStore((state) => state.updateItem);
  const deleteItem = useItemStore((state) => state.deleteItem);

  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    if (editingId) {
      updateItem(editingId, { title, description });
      setEditingId(null);
    } else {
      addItem({ title, description });
    }

    setTitle('');
    setDescription('');
  };


  const handleEdit = (item: Item) => {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
  };

  const handleCancel = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Zustand CRUD with TypeScript</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ padding: '8px' }}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{ padding: '8px' }}
        />
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
            {editingId ? 'Update Item' : 'Add Item'}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} style={{ padding: '8px 16px', cursor: 'pointer' }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div>
        <h2>Item List</h2>
        {items.length === 0 ? (
          <p>No items yet. Create one above!</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {items.map((item) => (
              <li key={item.id} style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' }}>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.title}</h3>
                <p style={{ margin: '0 0 1rem 0' }}>{item.description}</p>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => handleEdit(item)} style={{ cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => deleteItem(item.id)} style={{ color: 'red', cursor: 'pointer' }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}