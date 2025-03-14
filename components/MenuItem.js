import { IMAGE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";

const MenuItem = ({ data }) => {
  const dispatch = useDispatch();
  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div className={"border-b-1 my-2 text-left flex justify-between"}>
      <div className={"w-9/12 my-2"}>
        <div>
          <span className={"font-semibold text-left "}>{data.name}</span>
          <span className={"text-md font-semibold"}>
            {" "}
            - ₹{Math.floor((data.price || data.defaultPrice) / 100)}
          </span>
        </div>
        <p className={"text-sm text-gray-600 my-2 tracking-wide"}>
          {data.description}
        </p>
      </div>
      <div className={"w-3/12 relative m-4"}>
        <button
          className={
            "absolute w-4/5 bg-green-500 opacity-75 text-white transition rounded-lg p-1 bottom-0 transform -translate-x-1/2 left-1/2 cursor-pointer hover:opacity-100"
          }
          onClick={() => handleAddItem(data)}
        >
          ADD
        </button>
        {data.imageId && (
          <img src={IMAGE_URL + data.imageId} className={"rounded-lg"} />
        )}
      </div>
    </div>
  );
};

export default MenuItem;
