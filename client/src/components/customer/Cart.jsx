import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchCart,
  addToCart,
  decreaseCartItem,
  checkoutCart
} from "../../features/cartSlice";

export default function Cart() {

  const dispatch = useDispatch();

  const userId = useSelector((state) => state.auth.userId);

  const {
    items,
    isLoading,
    error
  } = useSelector((state) => state.cart);

  // ======================
  // GET CART ON LOAD
  // ======================
  useEffect(() => {

    if (userId) {
      dispatch(fetchCart(userId));
    }

  }, [dispatch, userId]);


  // ======================
  // INCREASE ITEM
  // ======================
  const handleIncrease = (item) => {

    dispatch(
      addToCart({
        userId,
        productId: item.productId,
        name: item.name,
        price: item.price
      })
    );

  };


  // ======================
  // DECREASE ITEM
  // ======================
  const handleDecrease = (item) => {

    dispatch(
      decreaseCartItem({
        userId,
        productId: item.productId
      })
    );

  };


  // ======================
  // CHECKOUT (WITH LOCATION)
  // ======================
  const handleCheckout = () => {

    navigator.geolocation.getCurrentPosition((position) => {

      const location = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      };

      dispatch(
        checkoutCart({
          userId,
          location
        })
      );

      alert("Order placed successfully ✅");

    },
    () => {
      alert("Location access denied ❌");
    });

  };


  // ======================
  // TOTAL PRICE
  // ======================
  const totalCost = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);


  // ======================
  // LOADING / ERROR
  // ======================
  if (isLoading) return <p>Loading cart...</p>;

  if (error) return <p>Error loading cart</p>;


  // ======================
  // UI
  // ======================
  return (
    <div className="container-fluid bg-white p-5">

      <h2 className="text-center mb-4">
        Cart Items
      </h2>

      {items.length === 0 ? (
        <p className="text-center">
          Cart is empty
        </p>
      ) : (
        items.map((item) => (
          <div key={item._id} className="mb-3">

            <span>
              {item.name} {" - "}
              {item.quantity} {" × $"}
              {item.price}
            </span>

            {/* + button */}
            <button
              className="btn btn-primary m-2"
              onClick={() => handleIncrease(item)}
            >
              +
            </button>

            {/* - button */}
            <button
              className="btn btn-danger m-2"
              onClick={() => handleDecrease(item)}
            >
              -
            </button>

          </div>
        ))
      )}

      <hr />

      <h4>
        Total: ${totalCost}
      </h4>

      {/* Checkout button */}
      {items.length > 0 && (
        <button
          className="btn btn-success mt-3"
          onClick={handleCheckout}
        >
          Checkout
        </button>
      )}

    </div>
  );
}