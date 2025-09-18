// Prompt: Create a NoteCard component using react-bootstrap Card
// It should display title and content, and include a delete button
import React from "react";
import { Card, Button } from "react-bootstrap";

function NoteCard({ note, onDelete }) {
  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Body>
        <Card.Title className="fw-bold">{note.title}</Card.Title>
        <Card.Text>{note.content}</Card.Text>
        <div className="text-end">
          <Button variant="outline-danger" size="sm" onClick={onDelete}>
            🗑 Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default NoteCard;
