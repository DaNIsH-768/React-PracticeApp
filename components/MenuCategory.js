import MenuItem from "./MenuItem";
import { useState } from "react";

const MenuCategory = ({ data, showCategory, setDisplayCategory }) => {
  function toggleCategory() {
    showCategory ? setDisplayCategory(null) : setDisplayCategory();
  }

  return (
    <div className={"bg-gray-100 shadow-lg my-4 p-4 rounded-lg"}>
      <div
        className={"flex justify-between hover:cursor-pointer"}
        onClick={toggleCategory}
      >
        <span className={"font-bold text-l"}>
          {data.title} ({data.itemCards.length})
        </span>
        <span>⬇️</span>
      </div>
      {showCategory && (
        <div>
          {data.itemCards.map((item) => (
            <MenuItem data={item?.card?.info} key={item?.card?.info?.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuCategory;
