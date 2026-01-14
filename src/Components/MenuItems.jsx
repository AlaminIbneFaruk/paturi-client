import React, { useState } from "react";
import { useParams, Link, useLoaderData } from "react-router";

const Order = ({ categories }) => {
  const { productId } = useParams();
  const data = useLoaderData() || [];

  const product = data.find((item) => item.id === Number(productId));
  const popularFoods = data
    .filter((item) => item.id !== Number(productId))
    .slice(0, 4);

  // ✅ Added size selection state
  const [selectedSize, setSelectedSize] = useState("medium");

  // ✅ Fix: display single number price instead of entire object
  const displayedPrice = product
    ? product.price_tk[selectedSize] ?? product.price_tk.medium
    : 0;

  // ✅ Fix: get category name from categories mapping
  const categoryName = product
    ? categories[product.categorySlug]?.name || "Unknown"
    : "";

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
        <h2 className="text-2xl font-semibold mb-4">Product not found</h2>
        <Link to="/" className="btn btn-primary">
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      {/* Order Details */}
      <div className="max-w-5xl mx-auto card lg:card-side bg-base-100 shadow-xl">
        <figure className="lg:w-1/2">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </figure>

        <div className="card-body">
          <h1 className="card-title text-3xl flex items-center gap-3">
            {product.name}
            <span className="badge badge-success badge-outline">
              Available
            </span>
          </h1>

          <p className="text-base-content/70">{product.description}</p>

          {/* ✅ Size selector */}
          <div className="mt-4 flex items-center gap-2">
            {Object.keys(product.price_tk).map((size) => (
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

          {/* ✅ Display price dynamically based on selected size */}
          <div className="flex items-center justify-between mt-4">
            <span className="text-sm badge badge-outline">{categoryName}</span>
            <h2 className="text-2xl font-bold text-success">
              ৳ {displayedPrice}
            </h2>
          </div>

          <div className="card-actions mt-6">
            <button className="btn btn-success w-full">
              Confirm Order
            </button>
          </div>

          <Link to="/" className="link link-primary mt-4 inline-block">
            ← Back to Menu
          </Link>
        </div>
      </div>

      {/* Popular Foods */}
      {popularFoods.length > 0 && (
        <div className="max-w-5xl mx-auto mt-14">
          <h2 className="text-2xl font-bold mb-6">Popular Foods</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {popularFoods.map((item) => {
              // ✅ Fix: show category name
              const itemCategoryName =
                categories[item.categorySlug]?.name || "Unknown";

              // ✅ Fix: pick a single number for price
              const itemPrice =
                item.price_tk.medium ?? Object.values(item.price_tk)[0];

              return (
                <Link
                  to={`/order/${item.id}`}
                  key={item.id}
                  className="card bg-base-100 shadow-md hover:shadow-xl transition"
                >
                  <figure className="h-40">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </figure>

                  <div className="card-body p-4">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <span className="text-sm badge badge-outline">
                      {itemCategoryName}
                    </span>
                    <p className="text-success font-bold">৳ {itemPrice}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Order;
