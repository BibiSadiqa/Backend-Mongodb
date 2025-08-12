// src/Home.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {
    axios.get('http://localhost:3001/todos')
      .then(res => setItems(res.data))
      .catch(err => console.error('Fetch error:', err));
  };

  const handleAddOrUpdate = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (editId) {
      axios.put(`http://localhost:3001/todos/${editId}`, { text: trimmed })
        .then(() => {
          fetchItems();
          setEditId(null);
          setText('');
        })
        .catch(err => console.error('Update error:', err));
    } else {
      axios.post('http://localhost:3001/todos', { text: trimmed })
        .then(() => {
          fetchItems();
          setText('');
        })
        .catch(err => console.error('Add error:', err));
    }
  };

  const handleEdit = (item) => {
    setText(item.text);
    setEditId(item._id);
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3001/todos/${id}`)
      .then(() => fetchItems())
      .catch(err => console.error('Delete error:', err));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>To-Do List</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter item"
      />
      <button onClick={handleAddOrUpdate}>
        {editId ? 'Update' : 'Add'}
      </button>
      <ul>
        {items.map(item => (
          <li key={item._id}>
            {item.text}
            <button onClick={() => handleEdit(item)}>Edit</button>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
