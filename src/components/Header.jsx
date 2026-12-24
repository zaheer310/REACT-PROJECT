import {headerLogoURL} from "../utils/constants"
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
        <li>Home</li>
        <li>About US</li>
        <li>Contact US</li>
        <li>Cart</li>
      </ul>
    </div>
  </div>)
}

export default Header;