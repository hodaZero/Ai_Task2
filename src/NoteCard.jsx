import React, { useState } from 'react';
import { Card, Button } from 'react-bootstrap';
import NoteForm from './NoteForm';

export default function NoteCard({ note, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);

  const handleSave = (title, content) => {
    onEdit(note.id, { title, content });
    setEditing(false);
  };

  return (
    <Card className="h-100">
      <Card.Body>
        {!editing ? (
          <>
            <Card.Title>{note.title}</Card.Title>
            <Card.Text>{note.content}</Card.Text>
          </>
        ) : (
          <NoteForm onAdd={handleSave} initialTitle={note.title} initialContent={note.content} onCancel={() => setEditing(false)} submitLabel="Save" />
        )}
      </Card.Body>

      <Card.Footer className="d-flex justify-content-between align-items-center">
        <div>
          <Button variant="outline-primary" size="sm" onClick={() => setEditing(prev => !prev)} className="me-2">
            {editing ? 'Cancel' : 'Edit'}
          </Button>
          <Button variant="outline-danger" size="sm" onClick={() => onDelete(note.id)}>Delete</Button>
        </div>
        <small className="text-muted">{new Date(note.createdAt).toLocaleString()}</small>
      </Card.Footer>
    </Card>
  );
}
