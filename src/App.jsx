
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./assets/Components/Layout/Layout";
import Home from "./assets/Components/Home/Home";
import Login from "./assets/Components/Login/Login";
import Register from "./assets/Components/Register/Register";
import NotFound from "./assets/Components/NotFound/NotFound";
import Profile from "./assets/Components/Profile/Profile";
import { HeroUIProvider } from "@heroui/react";
import AuthConTextProvider from "./assets/Components/AuthConText/AuthConText";
import ProtectRoute from "./assets/Components/ProtectRoute/ProtectRoute";
import RouteLogin from "./assets/Components/RouteLogin/RouteLogin";
  import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import GetSinglePost from "./assets/Components/GetSinglePost/GetSinglePost";

  

const query=new QueryClient()

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <ProtectRoute><Home /></ProtectRoute> },
      { path: "/home", element: <ProtectRoute><Home /></ProtectRoute> },
      { path: "profile", element: <ProtectRoute><Profile /></ProtectRoute> },
      { path: "GetSinglePost/:id", element: <ProtectRoute><GetSinglePost /></ProtectRoute> },
      { path: "login", element:<RouteLogin><Login /></RouteLogin>  },
      { path: "register", element: <RouteLogin><Register /></RouteLogin> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    <>
    <QueryClientProvider client={query}>
      <AuthConTextProvider>
        <HeroUIProvider>
          <RouterProvider router={router}></RouterProvider>
        </HeroUIProvider>
      </AuthConTextProvider>
    </QueryClientProvider>
    </>
  );
}
