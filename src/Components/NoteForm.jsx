// Prompt: Create a form component with fields for title and content
// It should validate inputs, clear after submit, and call addNote function from props
import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      addNote({ title, content });
      setTitle("");
      setContent("");
    }
  };

  return (
    <Card className="shadow-sm mb-4">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              placeholder="Enter note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter note content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </Form.Group>
          <div className="text-end">
            <Button type="submit" variant="success">
              ➕ Add Note
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default NoteForm;
