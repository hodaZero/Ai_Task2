// Prompt: Create the main App component that manages state for notes
// It should include NoteForm for adding new notes and NotesList for displaying and deleting them
import React, { useState } from "react";
import NoteForm from "./Components/NoteForm";
import NotesList from "./Components/NotesList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [notes, setNotes] = useState([]);

  const addNote = (note) => {
    setNotes([...notes, note]);
  };

  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">📝 Notes App</h1>
        <p className="text-muted">Take notes quickly and keep them organized</p>
      </div>
      <NoteForm addNote={addNote} />
      <NotesList notes={notes} deleteNote={deleteNote} />
    </div>
  );
}

export default App;
