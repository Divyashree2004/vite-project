import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import {Toaster} from 'react-hot-toast'
import { useState } from "react";

const Layout = () => {
  // let message = 'hello from React-developers'
  let [search,setSearch] = useState("")
  return (
    <main className="w-[100vw] h-[100vh]">
      <Navbar search={search} setSearch={setSearch}/>
      {/* <Outlet context={{message}} /> */}
      <Outlet context={{search}}/>
      <Toaster/>
    </main>
  );
};

export default Layout;