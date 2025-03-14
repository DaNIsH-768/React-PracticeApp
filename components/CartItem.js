import { IMAGE_URL } from "../utils/constants";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { removeItem } from "../utils/cartSlice";

const CartItem = ({ data }) => {
  const CartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  const remItem = () => {
    dispatch(removeItem());
  };

  return (
    <div className={"flex items-center justify-center"}>
      <div className={"w-10/12 mx-2"}>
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
            {data.imageId && (
              <img src={IMAGE_URL + data.imageId} className={"rounded-lg"} />
            )}
          </div>
        </div>
      </div>
      <div>
        <DeleteIcon
          fontSize="medium"
          className={"btn hover:cursor-pointer"}
          onClick={() => dispatch(removeItem())}
        />
      </div>
    </div>
  );
};

export default CartItem;
