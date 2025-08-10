import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  PointElement, LineElement, BarElement, Title,
} from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title);

const data = {
  labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
  datasets: [
    { label: 'Visits', backgroundColor: 'rgba(75,192,192,0.4)', data: [12,19,3,5,2,3,9] },
  ],
};

export default function Charts() {
  return (
    <Row className="g-4">
      <Col md={6}>
        <Card><Card.Body><Line data={data} /></Card.Body></Card>
      </Col>
      <Col md={6}>
        <Card><Card.Body><Bar data={data} /></Card.Body></Card>
      </Col>
    </Row>
  );
}
