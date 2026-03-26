import { createBrowserRouter } from "react-router-dom";

import Layout from "../Component/NavbarComp/Layout";

import Login from "../Component/NavbarComp/Pages/Auth/Login";
import Register from "../Component/NavbarComp/Pages/Auth/Register";
import Home from "../Component/HomeContainer/Home";
import ProductDetails from "../Component/NavbarComp/Pages/Auth/ProductDetails";
import Cart from "../Component/Carts/Cart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home/> },
      {path:"productDetails/:id",element:<ProductDetails/>},
      {path:"/cart",element:<Cart/>},
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> }
    ]
  }
]);

export default router;