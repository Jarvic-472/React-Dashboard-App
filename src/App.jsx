
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import TopNavbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="d-flex flex-column vh-100">
      <TopNavbar />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <Dashboard />
      </div>
      <Footer />
    </div>
  );
}
