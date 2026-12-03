import React from "react";
import SettingButton from "./components/SettingButton";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./page/Home";
import Orders from "./page/Orders";
import Customers from "./page/Customers";
import Sidebar from "./components/Sidebar";
import PieChart from "./components/Charts/Pie";

export default function App() {

  return (
    <div className={`flex relative dark:bg-main-dark-bg ml-[250px]`}>
      <SettingButton />
        <Sidebar />
      <div className={`dark:bg-main-bg bg-main-bg min-h-screen w-full md:ml-72`}>
        Main Content
      </div>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/pie" element={<PieChart />} />
        </Routes>
      </div>
    </div>
  );
}
