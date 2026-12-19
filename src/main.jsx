import Reacr from "react"
import ReactDOM from "react-dom/client"
import "./App.css";
const Header = () => {
    return <div id="Header-Container">
        <div id="web-logo">
            <img src="https://ik.imagekit.io/visionx/restaurant-tasty-food-logo-design_460848-10307.jpg_semt=ais_hybrid&w=740&q=80" alt="Web Logo" />
        </div>

        <div id="Search-Bar">

        </div>
        <div id="Nav-Links"></div>
    </div>
}

const Body = () => {
    return <div>
        Body
    </div>
}

const Footer = () => {
    return <div>
        Footer
    </div>
}

const AppLayout = () => {
    return <>
        <Header />
        <Body />
        <Footer />
    </>
}
ReactDOM.createRoot(document.querySelector("#root"))
    .render(<AppLayout />)