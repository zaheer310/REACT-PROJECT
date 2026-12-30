import React from "react"
import ReactDOM from "react-dom/client"
import "./App.css"
import AppLayout from "./AppLayout"
import Contact from "./components/Contact"
import About from "./components/About"
import Cart from "./components/Cart"
import Body from "./components/Body"
// import createBrowserRouter 
import { createBrowserRouter, RouterProvider } from "react-router-dom"

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                path:"/",
                element:<Body/>
            },
            {
                path: "/Contact",
                element: <Contact />
            },
            {
                path: "/About",
                element: <About />
            },
            {
                path: "/Cart",
                element: <Cart />
            }
        ]
    }
])


ReactDOM.createRoot(document.querySelector("#root")).render(<RouterProvider router={appRouter} />)