import React from "react";
import MenuItem from "./MenuItem"
import "../App.css"

const RestaurantCategory = ({ menuDetails }) => {
  const { title, itemCards } = menuDetails;
  return (
    <div className="category-accordian">
      <div className="category-header">
        <span>
          {title} ({itemCards.length})
        </span>{" "}
        <span>⬇️</span>
      </div>

      <div className="category-body">
        {itemCards.map((elem) => {
          return <MenuItem singleMenuDetail={elem.card.info} />;
        })}
      </div>
    </div>
  );
};

export default RestaurantCategory;