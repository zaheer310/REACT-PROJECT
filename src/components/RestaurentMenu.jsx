import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
const RestaurentMenu = () => {
    const { resId } = useParams()
    const [menu,setMenu ]= useState(null)
    console.log(resId)
    async function fetchRestaurentMenu() {
        const response = await fetch("https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.3843&lng=78.4583&restaurantId=" + resId)
        const data = await response.json()
        console.log(data)
        setMenu(data?.data?.cards[2]?.card?.card?.info?.name)
    }
useEffect(()=>{
    fetchRestaurentMenu()
})
    return (
        <div><h1>{menu}</h1></div>  
    )
}
export default RestaurentMenu