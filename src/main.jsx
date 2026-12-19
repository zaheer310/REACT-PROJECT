import react from "react"
import ReactDOM from "react-dom/client"
import "./App.css"

const Header = () =>{
    return (
        <div className = "header-container">
            <div className ="header-logo">
                <img className ="header-logo-image" src ="https://ik.imagekit.io/acrrubsd0/Untitled%20design.png?updatedAt=1770381393453"/>
            </div>
            <div className = "search-bar">
                <input className ="search-bar input" type ="text" placeholder ="Search for Restaurents,Cuisines..."/>
            </div>
            <div className = "nav-items">
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}

const Body = () =>{
    return <div className ="res-container"></div>
}

const Footer =() =>{
    return (
        <div className ="footer">
            <h3>© 2026 Restaurnt app. All rights reserved.</h3>
        </div>
    )
}

const AppLayout = () =>{
    return <>
    <Header/>
    <Body/>
    <Footer />
    </>
}

ReactDOM.createRoot(document.querySelector("#root")).render(<AppLayout />)