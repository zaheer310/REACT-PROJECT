import React from "react"
import ReactDOM from "react-dom/client"
import "./App.css"
import AppLayout from "./AppLayout"
import Contact from "./components/Contact"
import About from "./components/About"
import Cart from "./components/Cart"
import Body from "./components/Body"
import RestaurentMenu from "./components/RestaurentMenu"
// import createBrowserRouter 
import { createBrowserRouter, RouterProvider } from "react-router-dom"

const appRouter = createBrowserRouter([
    {
        path: "/restaurent",
        element: <AppLayout />,
        children: [
            {
                path:"/restaurent",
                element:<Body/>
            },
            {
                path: "/restaurent/Contact",
                element: <Contact />
            },
            {
                path: "/restaurent/About",
                element: <About />
            },
            {
                path: "/restaurent/Cart",
                element: <Cart />
            },
            {
                path:"/restaurent/menu/:resId",
                element:<RestaurentMenu/>
            }
        ]
    }
])


ReactDOM.createRoot(document.querySelector("#root")).render(<RouterProvider router={appRouter} />)