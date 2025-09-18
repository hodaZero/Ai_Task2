// Prompt: Create a NotesList component that maps through notes array
// Render each note using NoteCard and pass delete function by index
import React from "react";
import NoteCard from "./NoteCard";

function NotesList({ notes, deleteNote }) {
  if (notes.length === 0) {
    return <p className="text-center text-muted">No notes yet. Add one above 👆</p>;
  }

  return (
    <div className="row">
      {notes.map((note, index) => (
        <div className="col-md-4 mb-4" key={index}>
          <NoteCard note={note} onDelete={() => deleteNote(index)} />
        </div>
      ))}
    </div>
  );
}

export default NotesList;
