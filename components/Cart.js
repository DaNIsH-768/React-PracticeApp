import { useDispatch, useSelector } from "react-redux";
import MenuItem from "./MenuItem";
import CartItem from "./CartItem";
import { clearItems } from "../utils/cartSlice";

const Cart = () => {
  const menuItems = useSelector((store) => store.cart.items);

  const dispatch = useDispatch();

  const handleClearItems = () => {
    dispatch(clearItems());
  };

  return (
    <div className={"flex flex-col items-center"}>
      <div className="font-bold text-2xl p-4 m-4">Cart</div>
      <button
        className={"bg-black text-white rounded-lg p-2 hover:cursor-pointer"}
        onClick={handleClearItems}
      >
        Clear Cart
      </button>
      <div className={"w-8/12 p-4 m-4"}>
        {menuItems.map((item) => (
          <CartItem key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default Cart;
