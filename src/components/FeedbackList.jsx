import React from "react";
import { Card, ListGroup } from "react-bootstrap";
import StarIcon from "@mui/icons-material/Star";

export default function FeedbackList({ feedbacks }) {
  return (
    <Card className="shadow card-full">
      <Card.Body>
        <h5 className="mb-3">💬 User Feedback</h5>

        {feedbacks.length === 0 ? (
          <div>No feedbacks yet. Add one from the left panel.</div>
        ) : (
          <ListGroup variant="flush">
            {feedbacks.map((fb) => (
              <ListGroup.Item key={fb.id}>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <strong>{fb.name}</strong>
                    <div className="small text-muted">{new Date(fb.createdAt).toLocaleString()}</div>
                    <div className="mt-2">{fb.comment}</div>
                  </div>
                  <div className="ms-3 text-end">
                    <div>
                      {[...Array(fb.rating)].map((_, i) => (
                        <StarIcon key={i} style={{ color: "#f7c948", fontSize: 18 }} />
                      ))}
                    </div>
                  </div>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  );
}
