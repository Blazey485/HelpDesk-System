import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Forum from "./forum.jsx";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import App from "./App.jsx";
import AdminPanel from "./Admin.jsx";
import ContactUs from "./Component/ContactUs";
import TicketCard from "./Component/TicketCard.jsx";

const RootApp = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <Outlet />
      </main>
      <ContactUs />
    </div>
  );
};

const routing = createBrowserRouter([
  {
    element: <RootApp />,
    children: [
      {
        path: "/",
        element: <Forum />,
      },
      {
        path: "/Admin",
        element: <AdminPanel />,
      },
      {
        path: "/login",
        element: <App />,
      },
    ],
  },
]);

const root = createRoot(document.getElementById("root"));

root.render(<RouterProvider router={routing}></RouterProvider>);
