import React, { useState } from 'react';

function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);

  function handleAddOrUpdate() {
    if (!text.trim()) return;

    if (editId !== null) {
      // Update note
      setNotes((prev) =>
        prev.map((note) => (note.id === editId ? { ...note, text } : note))
      );
      setEditId(null);
    } else {
      // Add note
      setNotes((prev) => [...prev, { id: Date.now(), text }]);
    }

    setText('');
  }

  function handleEdit(note) {
    setText(note.text);
    setEditId(note.id);
  }

  function handleDelete(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  return (
    <div style={{ maxWidth: 400, margin: '20px auto' }}>
      <h2>Notes</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a note..."
      />

      <button onClick={handleAddOrUpdate}>{editId ? 'Update' : 'Add'}</button>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.text}
            <button onClick={() => handleEdit(note)}>Edit</button>
            <button onClick={() => handleDelete(note.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesApp;
