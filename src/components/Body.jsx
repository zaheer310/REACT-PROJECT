import { useState, useEffect } from "react"
import { swiggyBackendAPI } from "../utils/constants"
import RestaurentCard from "./RestaurentCard"
import { Link } from "react-router-dom"
const Body = () => {
  // initialization of state Vaable
  const [restaurantArr, setRestaurentArr] = useState(null)
  // Calling swiggy Backend usinf fetch()
  async function fetchResaturenApi() {
    const reponse = await fetch(swiggyBackendAPI)
    const data = await reponse.json()
    setRestaurentArr(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
  }
  // Conditional Renderring
  useEffect(() => {
    fetchResaturenApi()
  }, [])

  if (restaurantArr == null) {
    return <h1>Loading...</h1>
  }
  else {

    return (
      <div className="res-container">
        <div className="filter-controls">
           {/*Filter Button using useState Variable*/}
          <button className="filtr-btn" onClick={() => {
            const filteredArr = restaurantArr.filter((resObj) => {
              if (resObj.info.avgRating > 4)
                return true
              else
                return false
            })
            console.log(filteredArr)
            setRestaurentArr(filteredArr)
          }}>Filter Top Rated Restaurents</button>

        </div>
        {restaurantArr.map((resObj) => {
          return <Link key={resObj.info.id} to={`/menu/${resObj.info.id}`}>
              <RestaurentCard resDetails={resObj.info} />
            </Link>
        })}
      </div>
    )
  }
}

export default Body