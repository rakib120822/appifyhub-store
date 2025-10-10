import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import MainLayout from "../Layouts/MainLayout";
import Products from "../Pages/Products/Products";
import InstallationPge from "../Pages/Installation/InstallationPage";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import AppErrorPage from "../Pages/ErrorPage/AppErrorPage";
import { Component } from "lucide-react";
import AppDetails from "../Pages/AppDetails/AppDetails";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout ,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/apps",
        Component: Products,
      },
      {
        path:"/appdetails/:id",
        Component: AppDetails,
      },
      {
        path: "/installation",
        Component: InstallationPge,
      },
      {
        path:"/noapps",
         Component: AppErrorPage ,
      },
      {
        path: "/*",
        Component: ErrorPage ,
      },
      
      
    ],
  },
]);
