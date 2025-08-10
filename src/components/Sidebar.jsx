import React from 'react';
import { Nav } from 'react-bootstrap';

export default function Sidebar() {
  return (
    <Nav className="col-md-2 d-none d-md-block bg-light sidebar flex-column vh-100">
      <Nav.Link href="#dashboard">Dashboard</Nav.Link>
      <Nav.Link href="#charts">Charts</Nav.Link>
      <Nav.Link href="#reports">Reports</Nav.Link>
    </Nav>
  );
}
