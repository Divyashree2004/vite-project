import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./Map/Map";
import AuthuseContext from "./Contextapi/AuthuseContext";
import "./index.css";
import CartProvider from "./Contextapi/CartContext";

createRoot(document.getElementById("root")).render(
  <AuthuseContext>
    <CartProvider>
      <RouterProvider router={router} />
      </CartProvider>
    </AuthuseContext>
);