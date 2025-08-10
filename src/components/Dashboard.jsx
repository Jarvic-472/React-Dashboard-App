import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import Charts from './Charts';

export default function Dashboard() {
  return (
    <Container fluid className="p-4">
      <Row xs={1} md={2} lg={3} className="g-4 mb-4">
        {['Primary', 'Info', 'Warning'].map((bg, idx) => (
          <Col key={idx}>
            <Card bg={bg.toLowerCase()} text="white">
              <Card.Body>
                <Card.Title>{bg} Card</Card.Title>
                <Card.Text>Some quick example text.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <Charts />
    </Container>
  );
}
