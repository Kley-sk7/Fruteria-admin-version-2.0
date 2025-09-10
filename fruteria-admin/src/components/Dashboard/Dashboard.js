import React, { useState } from 'react';
import Header from '../Header/Header';
import Sidebar from '../Sidebar/Sidebar';
import SalesForm from '../SalesForm/SalesForm';
import './Dashboard.css';

const Dashboard = ({ user, onLogout, onChangeVista, isOpen }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="dashboard-container">
      <Sidebar onLogout={onLogout} isOpen={isOpen} onChangeVista={onChangeVista} />
      <div className="main-content">
        <Header user={user} onToggleSidebar={toggleSidebar} />
        <div className="content-area">
          <SalesForm />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;