import {headerLogoURL} from "../utils/constants"
import { Link } from "react-router-dom";
const Header = () => {
  return (<div className="header-container">
    <div className="header-logo">
      <img className="header-logo-image" src={headerLogoURL} alt="" />
    </div>
    <div className="search-bar">
      <input type="text" placeholder="Search for restaurents,cuisines..." />
    </div>
    <div className="nav-items">
      <ul>
        <li><Link to ="/restaurent">Home</Link></li>
        <li><Link to ="/restaurent/About">About US</Link></li>
        <li><Link to ="/restaurent/Contact">Contact US</Link></li>
        <li><Link to ="/restaurent/Cart">Cart</Link></li>
      </ul>
    </div>
  </div>)
}

export default Header;