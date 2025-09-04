import React, { useState } from "react";
import AppNavbar from "./components/Navbar.jsx";
import FeedbackForm from "./components/FeedbackForm.jsx";
import FeedbackList from "./components/FeedbackList.jsx";
import FeedbackChart from "./components/FeedbackChart.jsx";
import { Row, Col } from "react-bootstrap";

const styles = {
  appWrapper: {
    width: "100vw",
    maxWidth: "100%",
    boxSizing: "border-box",
    padding: "16px",
    margin: 0,
  },
};

function App() {
  // ✅ Default feedback so chart never errors
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      name: "Demo User",
      rating: 5,
      comment: "Great experience!",
      createdAt: new Date().toISOString(),
    },
  ]);

  const addFeedback = (newFeedback) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  return (
    <>
      <style>{`
        html, body, #root { height: 100%; width: 100%; margin: 0; padding: 0; }
        .app-navbar { width: 100vw; max-width: 100vw; box-sizing: border-box; }
        .fullwidth-row { width: 100%; max-width: 100%; margin: 0; }
        .col-pad { padding-left: 12px; padding-right: 12px; box-sizing: border-box; }
        .card-full { width: 100%; height: 100%; display: flex; flex-direction: column; }
        .chart-wrapper { width: 100%; height: 280px; } /* reduced height */
        @media (min-width: 1200px) {
          .chart-wrapper { height: 340px; }
        }
      `}</style>

      <AppNavbar />

      <div style={styles.appWrapper}>
        {/* First Row */}
        <Row className="g-4 fullwidth-row align-items-stretch">
          <Col lg={4} md={12} className="col-pad">
            <div className="card-full">
              <FeedbackForm addFeedback={addFeedback} />
            </div>
          </Col>

          <Col lg={8} md={12} className="col-pad">
            <div className="card-full">
              <FeedbackChart feedbacks={feedbacks} />
            </div>
          </Col>
        </Row>

        {/* Second Row */}
        <Row className="g-4 mt-4 fullwidth-row">
          <Col className="col-pad">
            <FeedbackList feedbacks={feedbacks} />
          </Col>
        </Row>
      </div>
    </>
  );
}

export default App;
