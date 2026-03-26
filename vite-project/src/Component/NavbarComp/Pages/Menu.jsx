import React, { useContext } from 'react';
import { Link,NavLink } from 'react-router-dom';
import { CiSearch } from 'react-icons/ci';
import { authUser } from '../../../Contextapi/AuthuseContext';
import { MyCart } from '../../../Contextapi/CartContext';

import { FaShoppingCart } from "react-icons/fa";


const Menu = ({search,setSearch}) => {

  let {userData,logout} = useContext(authUser)
  console.log(userData)
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log(e.target.value)
  // };
const { cart, clearCart } = useContext(MyCart);
const cartCount = cart.reduce((total, item) => {
  return total + (item.quantity || 1);
}, 0);


const handleLogout = () => {
  logout();
  clearCart();
};


  function validuser(){
    return (
      <div className='flex items-center gap-10'>
      <section className='flex cursor-pointer gap-2 items-center'>
            <img className='w-8 rounded-full cursor-pointer' src={userData?.photoURL}/>
            <p>{userData?.displayName}</p>
      </section>
        <Link to="/cart" className="relative">
  <FaShoppingCart size={22} />

  {cartCount > 0 && (
    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-[2px] rounded-full">
      {cartCount}
    </span>
  )}
</Link>
    <button onClick={handleLogout} className='text-white cursor-pointer'>Logout</button>
    </div>
    )
  }

  function invaliduser(){
    return(
      <>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
      <Link to="/cart" className="relative">
  <FaShoppingCart size={22} />

  {cartCount > 0 && (
    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-[2px] rounded-full">
      {cartCount}
    </span>
  )}
</Link>
      </>
    )
  }

  return (
    <div className="flex justify-end gap-10 items-center">
      <form  className="relative">
        <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />

        <input
          type="search"
          placeholder="Search"
          aria-label="Search"
          className="bg-gray-800 text-white pl-10 pr-4 py-2 rounded-full outline-none"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />
      </form>

      <div className="flex gap-8 items-center">
        <Link to="/" className="hover:text-blue-500">Home</Link>
        {/* <Link to="/login" className="hover:text-blue-500">Login</Link>
        <Link to="/register" className="hover:text-blue-500">Register</Link> */}
      </div>
      {
        userData?.emailVerified === true ? validuser() : invaliduser() 

      }
    </div>
  );
};

export default Menu;








// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { CiSearch } from 'react-icons/ci';
// import { authUser } from '../../../Contextapi/AuthuseContext';
// import { getAuth, signOut } from "firebase/auth";

// const Menu = ({search,setSearch}) => {

//   let userData = useContext(authUser)
//   console.log(userData)

//   const auth = getAuth()

//   // logout function
//   const handleLogout = async () => {
//     await signOut(auth)
//   }

//   function validuser(){
//     return (
//       <button onClick={handleLogout}>
//         Logout
//       </button>
//     )
//   }

//   function invaliduser(){
//     return(
//       <>
//       <Link to="/login">Login</Link>
//       <Link to="/register">Register</Link>
//       </>
//     )
//   }

//   return (
//     <div className="flex justify-end gap-10 items-center">

//       <form className="relative">
//         <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />

//         <input
//           type="search"
//           placeholder="Search"
//           aria-label="Search"
//           className="bg-gray-800 text-white pl-10 pr-4 py-2 rounded-full outline-none"
//           value={search}
//           onChange={(e)=>setSearch(e.target.value)}
//         />
//       </form>

//       <div className="flex gap-8 items-center">
//         <Link to="/" className="hover:text-blue-500">Home</Link>
//       </div>

//       {
//         userData?.emailVerified === true ? validuser() : invaliduser()
//       }

//     </div>
//   );
// };

// export default Menu;