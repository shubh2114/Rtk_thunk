import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CartIcon from "../assets/cart-icon.svg";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "../store/middleware/apiMiddleware";
import {
  fetchProducts,
  fetchProductsError,
  updateAllProducts,
} from "../store/slices/productsSlice";
import {
  fetchCartItems,
  fetchCartItemsError,
  loadCartItems,
} from "../store/slices/cartSlice";

export default function Header() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cartItems);
  const cartquantity = cartItems.list.reduce((acc, cur) => {
    acc = acc + cur.quantity;
    return acc;
  }, 0);
  useEffect(() => {
    dispatch(
      fetchData({
        url: "products",
        onStart: fetchProducts.type,
        onSuccess: updateAllProducts.type,
        onError: fetchProductsError.type,
      }),
    );
    dispatch(
      fetchData({
        url: "carts/5",
        onStart: fetchCartItems.type,
        onSuccess: loadCartItems.type,
        onError: fetchCartItemsError.type,
      }),
    );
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
