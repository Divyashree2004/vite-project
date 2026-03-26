import { Link } from "react-router-dom";
import Logo from "./Pages/Logo";
import Menu from "./Pages/Menu";

const Navbar = ({search,setSearch}) => {
  return (
    <nav className="w-full h-[75px] bg-black text-white flex justify-between items-center px-12 border-b-2 border-blue-600 shadow-md">
      
      <Logo/>
      <Menu search={search} setSearch={setSearch}/>
      
    </nav>
  );
};

export default Navbar;