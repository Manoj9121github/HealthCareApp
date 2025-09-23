import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Navbar'; // Navbar globally included
import App from './App';
import DoctorsList from './components/DoctorsList';
import Clients from './pages/Clients';
import LoginForm from './pages/LoginForm';
import RegForm from './pages/regForm'; 
import PatientRegForm from './pages/PatientRegForm';

import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <div className="bg-gradient-to-b from-white to-blue-50 min-h-screen">
      <Navbar /> {/* Navbar displayed on all pages */}

      <Routes>
        {/* Home */}
        <Route path="/" element={<App />} />

        {/* Doctors */}
        <Route path="/doctors" element={<DoctorsList />} />

        {/* Clients */}
        <Route path="/clients" element={<Clients />} />

        {/* Login */}
        <Route path="/login" element={<LoginForm />} />

        {/* Register */}
        <Route path="/register" element={<RegForm />} />

        {/* Patient Registration */}
        <Route path="/PatientRegForm" element={<PatientRegForm />} />
      </Routes>
    </div>
  </BrowserRouter>
);
