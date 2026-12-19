import react from "react"
import ReactDOM from "react-dom/client"
import "./App.css"

const Header = () => {
    return (
        <div className="header-container">
            <div className="header-logo">
                <img className="header-logo-image" src="https://ik.imagekit.io/acrrubsd0/Untitled%20design.png?updatedAt=1770381393453" />
            </div>
            <div className="search-bar">
                <input className="search-bar input" type="text" placeholder="Search for Restaurents,Cuisines..." />
            </div>
            <div className="nav-items">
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

const RestaurentCard = () => {
    return (
        <div className="res-card">
            <img className="res-logo" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/11/9/2ef41043-e529-4922-9e3b-14c7a6d1869d_140117.jpg" alt="" />
            <h3 className="Res-title">Imperial Multicuisine Restaurant</h3>
            <h4 className = "res-cuisines">Biryani, Chinese, Indian, Kebabs, Tandoor</h4>
            <h4 className ="res-rating">⭐️ 4.2 Stars</h4>
            <h4 className="res-delivery">38 mins | ₹300 for two</h4>
            <h4 className="res-location">Saroor Nagar West</h4>
        </div>
    )
}

const Body = () => {
    return <div className="res-container">
        <RestaurentCard />
    </div>
}

const Footer = () => {
    return (
        <div className="footer">
            <h3>© 2026 Restaurnt app. All rights reserved.</h3>
        </div>
    )
}

const AppLayout = () => {
    return <>
        <Header />
        <Body />
        <Footer />
    </>
}

ReactDOM.createRoot(document.querySelector("#root")).render(<AppLayout />)