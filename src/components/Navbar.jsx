import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';

export default function TopNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container fluid>
        <Navbar.Brand href="#">React Dashboard</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#profile">Profile</Nav.Link>
          <Nav.Link href="#settings">Settings</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}
