import React, { useState } from "react";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { cartAddItem } from "../Store/Reducers/CartSlice";
import { Link } from "react-router";

const Food = ({ food, categories }) => {
  console.log(categories);
  const dispatch = useDispatch();
  const { id, name, categorySlug, price_tk, image, description, badge } = food;

  // ✅ Resolve category name safely
  const categoryName = categories[categorySlug] || "Unknown";

  // ✅ Size selection state
  const [selectedSize, setSelectedSize] = useState("medium");
  const displayedPrice = price_tk[selectedSize] ?? price_tk.medium;

  const handleAddToCart = () => {
    const cartItem = {
      ...food,
      selectedSize,
      price_tk: displayedPrice,
    };

    Swal.fire({
      title: "Are you sure?",
      text: `${name} (${selectedSize}) will be added to your cart.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, add it",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(cartAddItem(cartItem));
        Swal.fire({
          title: "Added!",
          text: `${name} (${selectedSize}) has been added to your cart.`,
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <div className="bg-white max-h-[80vh] max-w-[25vw] rounded-2xl shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all">
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-56 object-cover rounded-t-2xl"
        />
        {/* Show either badge or category */}
        <span className="absolute top-3 left-3 bg-orange-600 text-white text-xs px-2 py-1 rounded-full">
          {badge || categoryName}
        </span>
      </div>

      <div className="p-6 flex flex-col justify-between">
        <h3 className="text-2xl font-semibold">{name}</h3>
        <span className="text-sm text-gray-500">{categoryName}</span>

        {description && (
          <p className="text-gray-600 text-base mt-1 line-clamp-2 truncate">
            {description}
          </p>
        )}

        {/* ✅ Size selector */}
        <div className="mt-2 flex items-center gap-2">
          {Object.keys(price_tk).map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`badge ${
                selectedSize === size ? "badge-primary" : "badge-outline"
              }`}
            >
              {size.charAt(0).toUpperCase() + size.slice(1)}
            </button>
          ))}
        </div>

        {/* ✅ Display price */}
        <div className="mt-2 text-xl font-semibold">
          Price: {displayedPrice} TK
        </div>

        {/* Add to cart / Order */}
        <div className="mt-4 flex gap-2">
          <button onClick={handleAddToCart} className="btn btn-primary flex-1">
            Add to Cart
          </button>

          <Link to={`/order/${id}`} className="btn btn-secondary flex-1">
            Order Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Food;
