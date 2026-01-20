import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JobList from './components/JobList';
import JobDetail from './components/JobDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1a365d 0%, #2d5aa0 100%)', color: 'white', padding: '2rem' }}>
        <h1 style={{ textAlign: 'center', fontSize: '2.5rem' }}>🏛️ Job Board EIT ISEP</h1>
        <p style={{ textAlign: 'center' }}>Offres pour devs à Dakar et Sénégal</p>
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/job/:id" element={<JobDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
