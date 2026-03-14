import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppProvider } from './contexts/AppContext';
import EnhancedHome from './pages/EnhancedHome';
import './App.css';

function App() {
  return (
    <HelmetProvider>
      <AppProvider>
        <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<EnhancedHome />} />
            <Route path="*" element={<EnhancedHome />} />
          </Routes>
        </div>
        </Router>
      </AppProvider>
    </HelmetProvider>
  );
}

export default App;
