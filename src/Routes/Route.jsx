import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root/Root";
import Home from "../Layouts/Home/Home";
import Login from "../Layouts/Login/Login";
import Register from "../Layouts/Register/Register";
import Orders from "../Layouts/Orders/Orders";
import Profile from "../Layouts/Profile/Profile";
import PrivetRoutes from "./PrivetRoutes";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "login",
                Component: Login
            },
            {
                path: "register",
                Component: Register,
            },
            {
                path: "orders",
                element: <PrivetRoutes><Orders></Orders></PrivetRoutes>
            },
            {
                path: "profile",
                element: <PrivetRoutes><Profile></Profile></PrivetRoutes>
            },
        ]
    }
])

