import React from "react";
import { Link } from "react-router";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HomeIcon from "@mui/icons-material/Home";
import CallIcon from "@mui/icons-material/Call";
import InfoIcon from "@mui/icons-material/Info";
import { useSelector } from "react-redux";

const Header = () => {
  const cartItems = useSelector((store) => store.cart.items);

  return (
    <div className="flex justify-between items-center border-b-2">
      <div className="w-32">
        <img
          alt="logo"
          src="https://t3.ftcdn.net/jpg/03/33/90/46/360_F_333904627_tnCepUpc3Uynb6stmEbverr8HeWS2VZl.jpg"
        />
      </div>
      <div className="flex items-center">
        <ul className="flex items-center text-lg">
          <li className={"px-2 mx-2"}>
            <Link to={"/"}>
              <HomeIcon fontSize="large" />
              {/*Home*/}
            </Link>
          </li>
          <li className={"px-2 mx-2"}>
            <Link to={"about"}>
              <InfoIcon fontSize="large" />
              {/*About*/}
            </Link>
          </li>
          <li className={"px-2 mx-2"}>
            <Link to={"contact"}>
              <CallIcon fontSize="large" />
              {/*Contact Us*/}
            </Link>
          </li>
          <li className={"px-2 mx-2"}>
            <Link to={"cart"}>
              {/*Cart*/}
              {/*<ShoppingCartIcon fontSize="large" /> {cartItems.length}*/}
              Cart {cartItems.length}
            </Link>
          </li>
          <li className={"px-2 mx-2"}>
            <Link to={"lazy"}>Lazy</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
