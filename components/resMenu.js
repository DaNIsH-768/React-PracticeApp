import { useParams } from "react-router";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import Loading from "./Loading";
import MenuCategory from "./MenuCategory";
import { useState } from "react";

const ResMenu = () => {
  const { resId } = useParams();
  console.log("new render");

  const [resData, categories] = useRestaurantMenu(resId);
  const [showCategory, setShowCategory] = useState(null);

  if (!resData) {
    return <Loading />;
  }

  return (
    <div className="flex justify-center m-6">
      <div className="w-4/5 bg-white shadow-lg rounded-lg p-6 text-center">
        {/* Restaurant Name */}
        <h1 className="font-bold text-3xl text-gray-800 my-2">
          {resData.name}
        </h1>

        {/* Cost & Rating */}
        <h3 className="text-lg text-gray-600 my-1 flex items-center justify-center gap-2">
          <span>{resData.costForTwoMessage}</span>
          <span className="text-yellow-500 font-semibold flex items-center">
            ⭐ {resData.avgRating}
          </span>
        </h3>

        {/* Cuisines */}
        <h3 className="text-lg text-gray-500 my-1">
          {resData.cuisines.join(", ")}
        </h3>

        {/* Label (if available) */}
        {resData.labels?.[1]?.message && (
          <h3 className="text-lg text-gray-500 my-1 font-serif italic">
            {resData.labels[1].message}
          </h3>
        )}

        {/* Total Ratings */}
        <h3 className="text-lg font-semibold text-gray-500 my-1">
          {resData.totalRatingsString}
        </h3>

        {/* Open/Closed Status */}
        <h3
          className={`text-xl font-bold my-2 ${
            resData.isOpen ? "text-green-600" : "text-red-600"
          }`}
        >
          {resData.isOpen ? "Open Now" : "Closed"}
        </h3>

        {/* Divider */}
        <hr className="my-4 border-gray-300" />

        {/* Menu Section */}
        <div className="mt-4">
          <h3
            data-testid="menu-heading"
            className="text-2xl font-semibold text-gray-700 mb-2 text-center"
          >
            Menu
          </h3>
          <div>
            {categories.map((category, idx) => (
              <MenuCategory
                data={category?.card?.card}
                key={category?.card?.card?.categoryId}
                showCategory={idx === showCategory}
                setDisplayCategory={(close = false) =>
                  setShowCategory(close === null || idx)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResMenu;
