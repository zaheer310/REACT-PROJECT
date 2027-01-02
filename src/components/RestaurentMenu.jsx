import RestaurantMenuInfoCard from "./RestaurantMenuInfoCard"
import RestaurantCategory from "./RestaurantCategory"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
const RestaurentMenu = () => {
    const { resId } = useParams()
    const [menu, setMenu] = useState(null)
    // console.log(resId)
    async function fetchRestaurentMenu() {
        const response = await fetch("https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.3843&lng=78.4583&restaurantId=" + resId)
        const data = await response.json()

        setMenu(data?.data?.cards)
    }
    useEffect(() => {
        fetchRestaurentMenu()
    }, [])
    if (menu == null) {
        return <h1>Loading...</h1>
    }
    // console.log(menu)
    let itemCategoryArray =
        menu[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((cardObj) => {
            if (
                cardObj.card.card["@type"] ===
                "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
            ) {
                return true;
            } else {
                return false;
            }
        });
    console.log(itemCategoryArray)
    return (
        <div>
            <RestaurantMenuInfoCard infoData={menu[2].card.card.info} />
            {itemCategoryArray.map((itemCategoryObj) => {
            return <RestaurantCategory key={itemCategoryObj.card.card.categoryId} menuDetails={itemCategoryObj.card.card} />
            })}
        </div>
    )
}
export default RestaurentMenu