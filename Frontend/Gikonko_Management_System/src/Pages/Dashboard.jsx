import React from "react";
import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  
  return (
    <div className="flex">
      <div className="w-full bg-white p-2" >
      <nav className="flex flex-row gap-4 items-center w-full justify-between">
        <Link to="trainee-form" className="bg-blue-400 p-3 rounded hover:bg-blue-500 py-2 px-4">Trainees</Link>
        <Link to="mark-form"  className="bg-blue-400 p-3 rounded hover:bg-blue-500 py-2 px-4">Marks</Link>
        <Link to="mark-report"  className="bg-blue-400 p-3 rounded hover:bg-blue-500 py-2 px-4">Marks Report</Link>
        <Link to="trade"  className="bg-blue-400 p-3 rounded hover:bg-blue-500 py-2 px-4">Trade</Link>
        <Link to="about"  className="bg-blue-400 p-3 rounded hover:bg-blue-500 py-2 px-4">About Us</Link>
        <Link to="contact"  className="bg-blue-400 p-3 rounded hover:bg-blue-500 py-2 px-4">Contact Us</Link>
        <div className="ml-auto">
          <button className="bg-red-400 rounded hover:bg-red-600 py-2 px-4">Logout</button>
        </div>
      </nav>
        
      <Outlet />
      </div>
      

    </div>
  );
};

export default Dashboard;