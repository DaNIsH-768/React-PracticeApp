import { MENU_API } from "./constants";
import { useEffect, useState } from "react";

function extract_menu(data) {
  const result = [];

  function traverse(obj) {
    if (typeof obj === "object" && obj !== null) {
      if (result.length > 15) return;
      // Check if the object has an 'info' key
      if ("info" in obj) {
        result.push(obj);
      }

      // Recursively traverse the object's values
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          traverse(obj[key]);
        }
      }
    }
  }

  traverse(data);
  return result;
}

const useRestaurantMenu = (resId) => {
  const [resData, setResData] = useState(null);
  // const [menu, setMenu] = useState(null);
  const [categories, setCategories] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await fetch(MENU_API + resId);
    const res = await response.json();
    setResData(res?.data?.cards[2]?.card?.card?.info);

    const menu_cards =
      res?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR.cards;

    // const menuList = extract_menu(menu_cards);

    const categories_l = menu_cards.filter(
      (c) =>
        c?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
    );
    setCategories(categories_l);
    // setMenu(menuList);
  };

  return [resData, categories];
};

export default useRestaurantMenu;
