import React from "react";
import Search from "./search";
import { useState, useEffect } from "react";
import RestaurantCard, { PromotedResCard } from "./resCard";
import { Link } from "react-router";
import { DATA_API } from "../utils/constants";
import Loading from "./Loading";

const fetchData = async () => {
  const resList = [];
  const data = await fetch(DATA_API);
  const json = await data.json();
  json["data"]["cards"].forEach((card, idx) => {
    if (idx > 2) {
      resList.push(card["card"]["card"]["info"]);
    }
  });
  return resList;
};

const Body = () => {
  //Making the data variable a state variable so that React can track it
  const [resData, setResData] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [originalData, setOriginalData] = useState([]);

  const PromotedRestaurant = PromotedResCard(RestaurantCard);

  // A React/JS function that gets called after the component is rendered
  useEffect(() => {
    (async () => {
      const data = await fetchData();
      setOriginalData(data);
      setResData(data);
    })();
  }, []);

  if (!originalData.length) {
    //Ideally it should have shimmer UI
    return <Loading />;
  }

  return (
    <div className={"flex flex-col items-center"}>
      <Search
        searchText={searchText}
        setSearchText={setSearchText}
        originalData={originalData}
        setResData={setResData}
      />
      <div className="flex flex-col items-center justify-center">
        <button
          className={"bg-pink-400 hover:bg-pink-600 text-white p-2 rounded-lg"}
          onClick={() => {
            const filteredRes = resData.filter((item) => item.avgRating > 4);
            setResData(filteredRes);
          }}
        >
          Top rated restaurants
        </button>
        <button
          className={
            "bg-pink-400 hover:bg-pink-600 text-white p-2 my-2 rounded-lg"
          }
          onClick={async () => {
            setResData(await fetchData());
          }}
        >
          Reset
        </button>
      </div>
      <div className="w-4/5 flex flex-wrap justify-around">
        {resData.map((item, idx) => (
          <Link key={item.id} to={"restaurants/" + item.id}>
            {item.promoted ? (
              <PromotedRestaurant resData={item} />
            ) : (
              <RestaurantCard resData={item} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
