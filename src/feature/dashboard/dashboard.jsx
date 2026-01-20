import React from "react";
import Sidebar from "./components/sidebar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <>
      <div>
        <h1>Dashoard</h1>
        <Outlet/>
      </div>
    </>
  );
};

export default Dashboard;
