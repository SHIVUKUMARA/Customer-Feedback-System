import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import SendIcon from "@mui/icons-material/Send";

export default function FeedbackForm({ addFeedback }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newFeedback = {
      id: Date.now(),
      name: name.trim(),
      rating: Number(rating),
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };

    addFeedback(newFeedback);
    setName("");
    setRating(5);
    setComment("");
  };

  return (
    <Card className="shadow card-full">
      <Card.Body>
        <h5 className="mb-3">📝 Add Feedback</h5>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Your name</Form.Label>
            <Form.Control
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="rating">
            <Form.Label>Rating</Form.Label>
            <Form.Select value={rating} onChange={(e) => setRating(e.target.value)}>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Star{r > 1 ? "s" : ""}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3" controlId="comment">
            <Form.Label>Comment</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write feedback..."
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Submit <SendIcon fontSize="small" className="ms-2" />
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
