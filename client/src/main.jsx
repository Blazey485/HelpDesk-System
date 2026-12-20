import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Forum from "./forum.jsx";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import App from "./App.jsx";
import AdminPanel from "./Admin.jsx";

const RootApp = () => {
  return <div></div>;
};

const routing = createBrowserRouter([
  {
    path: "/",
    element: <Forum></Forum>,
  },
  {
    path: "/Admin",
    element: <AdminPanel></AdminPanel>,
  },
  {
    path: "/login",
    element: <App></App>,
  },
]);

const rootLayout = createRoot(document.getElementById("root"));

rootLayout.render(<RouterProvider router={routing}></RouterProvider>);
