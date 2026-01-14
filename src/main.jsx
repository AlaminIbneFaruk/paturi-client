import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./Routes/Router.jsx";
import { Provider } from "react-redux";
import { store } from "./Store/Store.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import Authprovider from "./Context/AuthContext/Authprovider.jsx";

// Initialize AOS once
AOS.init({
  // Global settings:
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <Authprovider>
        <RouterProvider router={router} />
      </Authprovider>
    </Provider>
  </StrictMode>
);
