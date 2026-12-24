import { swiggyBaseURL } from "../utils/constants"
const RestaurentCard = ({resDetails}) => {
 
  const {resName,delieveryTime,avgRating,location,imgId}=resDetails
  // console.log(resName)
  return (
    <div className="res-card">
      <img className="res-logo " src={ swiggyBaseURL + imgId} />
      <div className="res-title">{resName}</div>
      <div className="res-cuisines">Biryani,Fast Foods, Wraps</div>
      <div className="res-rating">⭐️ {avgRating} Stars | {delieveryTime} mins</div>
      <div className="res-location">{location}</div>
    </div>
  )
}

export default RestaurentCard