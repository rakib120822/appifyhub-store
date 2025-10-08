import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import MainLayout from "../Layouts/MainLayout"
import Products from "../Pages/Products/Products";
import InstallationPge from "../Pages/Installation/InstallationPage"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children:[
        {
            index:true,
            Component:Home,
        },
        {
            path: "/apps",
            Component: Products,
        },
        {
            path: '/installation',
            Component: InstallationPge,
        }

    ]
  },
]);