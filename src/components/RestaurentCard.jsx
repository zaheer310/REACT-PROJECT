import { swiggyBaseURL } from "../utils/constants"
const RestaurentCard = ({resDetails}) => {
 
  const {name,cloudinaryImageId, areaName,costForTwo,cuisines,avgRating,sla}=resDetails
  // console.log(resName)
  return (
    <div className="res-card">
      <img className="res-logo " src={ swiggyBaseURL + cloudinaryImageId} />
      <div className="res-title">{name}</div>
      <div className="res-cuisines">{cuisines.join(", ")}</div>
      <div className="res-rating">⭐️ {avgRating} Stars | {sla.deliveryTime} mins</div>
      <div className="cost-Fot-Two">{costForTwo}</div>
      <div className="res-location">{areaName}</div>
    </div>
  )
}

export default RestaurentCard