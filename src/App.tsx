import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Survey from './pages/Survey';
import Dashboard from './pages/Dashboard';
import { ClipboardList, BarChart3 } from 'lucide-react';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav>
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ClipboardList size={20} />
            <span>新增訪談紀錄</span>
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={20} />
            <span>數據分析儀表板</span>
          </NavLink>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Survey />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
