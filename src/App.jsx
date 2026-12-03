import React from "react";
import SettingButton from "./components/SettingButton";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./page/Home";
import Orders from "./page/Orders";
import Customers from "./page/Customers";
import Sidebar from "./components/Sidebar";
import PieChart from "./components/Charts/Pie";
import LineChart from "./components/Charts/Line";
import BarChart from "./components/Charts/Bar";
import FinancialChart from "./components/Charts/Financial";
import StackedChart from "./components/Charts/Stacked";

export default function App() {

  return (
    <div className={`mt-16 flex relative dark:bg-main-dark-bg ml-[250px]`}>
      <SettingButton />
        <Sidebar />
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/pie" element={<PieChart />} />
          <Route path="/line" element={<LineChart />} />
          <Route path="/bar" element={<BarChart />} />
          <Route path="/financial" element={<FinancialChart />} />
          <Route path="/stacked" element={<StackedChart />} />
        </Routes>
      </div>
    </div>
  );
}
