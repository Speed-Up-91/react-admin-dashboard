import React, { act } from "react";
import SettingButton from "./components/SettingButton";

export default function App() {
  return (
    <div className="flex relative dark:bg-main-dark-bg">
      <SettingButton />
      {activMenu ? (
        <div className="w-72 fixed sidebar dark:bg-secondary-dark-bg bg-white" >
          Sidebar
        </div>
      ) : (
        <div>Sidebar</div>
      )}
      <div className={activMenu ? "dark:bg-main-bg bg-main-bg min-h-screen md:ml-72 w-full" : "dark:bg-main-bg bg-main-bg min-h-screen w-full flex-2"}>
        Main Content
      </div>
    </div>
  );
}
