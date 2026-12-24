import restaurentArr from "../utils/mockData"
import RestaurentCard  from "./RestaurentCard"
const Body = () => {
  return (
    <div className="res-container">
      {restaurentArr.map((resObj)=>{
      return  <RestaurentCard key ={resObj.id} resDetails ={resObj}/>
      })}
    </div>
  )
}

export default Body