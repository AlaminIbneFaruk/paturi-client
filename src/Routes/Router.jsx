import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../Pages/Home/Home.jsx";
import Menu from "../Pages/Menu/Menu.jsx";
import Cart from "../Pages/Cart/Cart.jsx";
import Login from "../Pages/Login/Login.jsx";
import Register from "../Pages/Register/Register.jsx";
import About from "../Pages/About/About.jsx";
import ReservationForm from "../Pages/Reservation/ReservationForm.jsx";
import ContactUs from "../Pages/Contact/Contact.jsx";
import Order from "../Pages/Order/Order.jsx";
import AuthLayout from "../Layout/AuthLayout.jsx";
import Coverage from "../Pages/Coverage/Coverage.jsx";
import PrivateRoutes from "../Pages/PrivateRoutes/PrivateRoutes.jsx";
import AddFood from "../Pages/PrivateRoutes/Create/AddFood.jsx";
import UpdateFood from "../Pages/PrivateRoutes/Update/UpdateFood.jsx";
import DeleteFood from "../Pages/PrivateRoutes/Delete/DeleteFood.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/menu",
        element: <Menu />,
        loader: () => fetch("/foods.json"),
        hydrateFallbackElement: <>Loading.............</>,
      },
      {
        path: "/cart",
        element: <Cart />,
        hydrateFallbackElement: <>Loading.............</>,
      },
      {
        path: "/contact",
        element: <ContactUs></ContactUs>,
      },

      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/appointment",
        element: <ReservationForm />,
      },
      {
        path: "/order/:id",
        element: <Order />,
        loader: () => fetch("/foods.json"),
        hydrateFallbackElement: <>Loading.............</>,
      },
      {
        path:"/coverage",
        element:<Coverage></Coverage>
      },
      {path: "/addfood", element: <PrivateRoutes><AddFood></AddFood></PrivateRoutes>},
      {path: "/updatefood", element: <PrivateRoutes><UpdateFood></UpdateFood></PrivateRoutes>},
      {path: "/deletefood", element: <PrivateRoutes><DeleteFood></DeleteFood></PrivateRoutes>},
      {path: "*", element: <div>404 Not Found</div>},
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
]);
