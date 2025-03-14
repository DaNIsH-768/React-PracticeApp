import { DATA_API } from "./constants";
import { useEffect } from "react";

const useRestaurantData = (URL) => {
  let resData = [];

  useEffect(() => {
    (async () => {
      resData = await fetchData(URL);
    })();
  }, []);

  const fetchData = async (url) => {
    const resList = [];
    const data = await fetch(url);
    const json = await data.json();
    console.log(json);
    json["data"]["cards"].forEach((card, idx) => {
      if (idx > 2) {
        resList.push(card["card"]["card"]["info"]);
      }
    });
    console.log(resList);
    return resList;
  };

  return resData;
};

export default useRestaurantData;
