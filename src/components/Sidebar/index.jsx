import React from "react";
import { Link, NavLink } from "react-router-dom";
import { SiShopware } from "react-icons/si";
import { links } from "../../data/dummy"; 

export default function Sidebar() {
  const activeLink =
    "flex items-center bg-blue-500 text-white gap-5 pl-4 pt-3 pb-2.5 rounded-lg text-gray-700 text-md m-2";
  const normalLink =
    "flex items-center gap-5 hover:bg-gray-300 pl-4 pt-3 pb-2.5 rounded-lg text-gray-700 text-md dark:text-gray-200 dark:hover:text-black hover:bg-light-gray m-2";
  return (
    <div className="ml-3 top-0 shadow h-screen md:overflow-hidden overflow-auto md:hover:overflow-auto pb-10 w-[250px] fixed left-0 z-[1000]">
        <>
          <div className="flex relative justify-content-between items-center">
            <Link to="/">
              <SiShopware /> <span>Shoppy</span>
            </Link>
          </div>
          <div className="mt-10">
            {links.map((item) => (
              <div key={item.title}>
                <p className="text-gray-400 m-3 mt-4 uppercase">{item.title}</p>
                {item.links.map((link) => (
                  <NavLink
                    to={`/${link.name}`}
                    key={link.name}
                    className={({ isActive }) => isActive ? activeLink : normalLink}
                  >
                    {link.icon}
                    <span className="capitalize">{link.name}</span>
                  </NavLink>
                ))}
              </div>
            ))}
          </div>
        </>
    </div>
  );
}
