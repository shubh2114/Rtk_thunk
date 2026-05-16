import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CartIcon from "../assets/cart-icon.svg";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsData } from "../store/slices/productsSlice";
import { fetchCartItemsData, getAllCartItems } from "../store/slices/cartSlice";

export default function Header() {
  const dispatch = useDispatch();
  const cartItems = useSelector(getAllCartItems);
  console.log(cartItems);
  const cartquantity = cartItems.reduce((acc, cur) => {
    acc = acc + cur.quantity;
    return acc;
  }, 0);
  useEffect(() => {
    dispatch(fetchProductsData());
    dispatch(fetchCartItemsData());
  }, []);

  return (
    <header>
      <div className="header-contents">
        <h1>
          <Link to="/">Shopee</Link>
        </h1>
        <Link className="cart-icon" to="/cart">
          <img src={CartIcon} alt="cart-icon" />
          <div className="cart-items-count">{cartquantity} </div>
        </Link>
      </div>
    </header>
  );
}
