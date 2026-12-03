import React from "react";
import SettingButton from "./components/SettingButton";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./page/Home";
import Orders from "./page/Orders";
import Customers from "./page/Customers";
import Sidebar from "./components/Sidebar";

export default function App() {
  const activMenu = true;
  return (
    <div className="flex relative dark:bg-main-dark-bg">
      <SettingButton />
      {activMenu ? (
        <Sidebar activMenu={activMenu} />
      ) : (
        <div>Sidebar</div>
      )}
      <div className={`dark:bg-main-bg bg-main-bg min-h-screen w-full ${activMenu ? "md:ml-72" : "flex-2"}`}>
        Main Content
      </div>
      <div>
        <Navbar />
        <Routes>
          {/* pages */}
          <Route path="/" element={<Home />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
        </Routes>
      </div>
    </div>
  );
}
