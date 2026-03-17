import React from 'react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="app-header">
      <div className="logo">CureWell</div>
      <nav className="main-nav">
        <Link to="/doctors">View Doctors</Link>
        <Link to="/specializations">View Specializations</Link>
        <Link to="/surgeries/today">View Today's Surgery</Link>
        <Link to="/doctors/add">Add Doctor</Link>
      </nav>
    </header>
  );
};
