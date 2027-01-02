import { restaurentMenuApiURL } from "../utils/constants";
import "../App.css"
const RestaurantMenuInfoCard = ({ infoData }) => {
    const {
        name,
        cloudinaryImageId,
        costForTwoMessage,
        cuisines,
        areaName,
        avgRating,
        availability,
        sla,
        totalRatingsString,
    } = infoData;
    return (
        <div className="menu-info-div">
            <h1>{name}</h1>
            <img className="menu-info-img" src={restaurentMenuApiURL + cloudinaryImageId} />
            <p>
                ⭐️ {avgRating}({totalRatingsString}) • {costForTwoMessage}
            </p>
            <p>{cuisines.join(", ")}</p>
            <p>
                {areaName} | {availability.opened == true ? "Opened ✅" : "Closed 🚨"}
            </p>
            <p>
                {sla.maxDeliveryTime}mins to {sla.minDeliveryTime}mins
            </p>
        </div>
    );
};

export default RestaurantMenuInfoCard;