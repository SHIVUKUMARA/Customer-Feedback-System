import React, { useMemo, useState } from "react";
import { Card, ButtonGroup, Button, Form } from "react-bootstrap";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function FeedbackChart({ feedbacks }) {
  const [chartType, setChartType] = useState("bar"); // "bar" | "line" | "pie"
  const [color, setColor] = useState("#0d6efd");

  // Always produce data for 1–5 so charts never get an empty array
  const ratingsCount = useMemo(
    () =>
      [1, 2, 3, 4, 5].map((r) => ({
        name: `${r} Star${r > 1 ? "s" : ""}`,
        count: (feedbacks || []).filter((f) => Number(f.rating) === r).length,
      })),
    [feedbacks]
  );

  // PieChart is picky: if everything is zero, give it a safe placeholder
  const pieSafeData = useMemo(
    () =>
      ratingsCount.some((d) => d.count > 0)
        ? ratingsCount
        : [{ name: "No Data", count: 1 }],
    [ratingsCount]
  );

  return (
    <Card className="shadow card-full">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
          <h5 className="mb-0">
            📊 Ratings Overview {chartType === "pie" ? "(Pie)" : chartType === "line" ? "(Line)" : "(Bar)"}
          </h5>

          {/* Controls */}
          <div className="d-flex align-items-center gap-2">
            <ButtonGroup>
              <Button
                variant={chartType === "bar" ? "primary" : "outline-primary"}
                onClick={() => setChartType("bar")}
              >
                Bar
              </Button>
              <Button
                variant={chartType === "line" ? "primary" : "outline-primary"}
                onClick={() => setChartType("line")}
              >
                Line
              </Button>
              <Button
                variant={chartType === "pie" ? "primary" : "outline-primary"}
                onClick={() => setChartType("pie")}
              >
                Pie
              </Button>
            </ButtonGroup>

            <Form.Control
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={{ width: 48, height: 38, padding: 4, cursor: "pointer" }}
              title="Pick chart color"
            />
          </div>
        </div>

        {/* Single, stable container size for all charts */}
        <div style={{ width: "100%", height: 280, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "bar" ? (
              <BarChart key="bar" data={ratingsCount}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill={color} radius={[8, 8, 0, 0]} />
              </BarChart>
            ) : chartType === "line" ? (
              <LineChart key="line" data={ratingsCount}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke={color} strokeWidth={3} dot />
              </LineChart>
            ) : (
              <PieChart key="pie">
                <Tooltip />
                <Pie
                  data={pieSafeData}
                  dataKey="count"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {pieSafeData.map((_, i) => (
                    <Cell key={i} fill={color} />
                  ))}
                </Pie>
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </Card.Body>
    </Card>
  );
}
