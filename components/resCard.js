import React, { useContext } from "react";
import { IMAGE_URL } from "../utils/constants";
import user from "../utils/checkingContext";

const RestaurantCard = ({ resData }) => {
  const { cloudinaryImageId, name, cuisines, costForTwo, avgRating } = resData;
  // const userData = useContext(user);
  // console.log(userData);
  return (
    <div
      data-testid="res-card"
      className="w-80 my-3 bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
    >
      {/* Image */}
      <img
        className="w-full h-48 object-cover"
        alt="restaurant image"
        src={IMAGE_URL + cloudinaryImageId}
      />

      {/* Content */}
      <div className="p-2">
        <h2 className="font-bold text-2xl text-gray-800 my-2">{name}</h2>
        <p className="text-gray-600 text-sm">{cuisines.join(", ")}</p>

        {/* Details */}
        <div className="mt-3 flex justify-between items-center text-gray-700 text-sm">
          <span className="font-semibold">{costForTwo}</span>
          <span className="flex items-center gap-1 text-yellow-500 font-semibold">
            ⭐ {avgRating}
          </span>
        </div>

        {/* Button */}
        <button className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded-md text-sm font-semibold hover:bg-blue-600 transition duration-300">
          View Details
        </button>
        {/*<p>{userData.username}</p>*/}
      </div>
    </div>
  );
};

export const PromotedResCard = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className={"absolute bg-black text-white rounded-lg p-2 z-1"}>
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
