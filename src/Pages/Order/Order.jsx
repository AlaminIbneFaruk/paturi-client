import { useParams, Link, useLoaderData } from "react-router";
import React, { useState } from "react";
import Swal from "sweetalert2";

const Order = () => {
  const { id } = useParams();
  const data = useLoaderData() || [];

  const product = data.find(
    (item) => item.id === Number(id) || item._id === id
  );

  const popularFoods = data
    .filter((item) => item.id !== Number(id) && item._id !== id)
    .slice(0, 4);

  const [selectedSize, setSelectedSize] = useState("medium"); // default size

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
        <h2 className="text-2xl font-semibold mb-4">
          Product not found
        </h2>
        <Link to="/" className="btn btn-primary">
          Back to Menu
        </Link>
      </div>
    );
  }

  // ✅ Determine displayed price based on type
  const getDisplayedPrice = () => {
    if (typeof product.price_tk === "number") return product.price_tk;
    if (Array.isArray(product.price_tk)) return product.price_tk[0];
    if (typeof product.price_tk === "object") return product.price_tk[selectedSize] ?? Object.values(product.price_tk)[0];
    return 0;
  };

  const handleConfirmOrder = () => {
    Swal.fire({
      title: "Are you sure?",
      text: `Do you want to confirm the order for ${product.name} (${selectedSize})?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, order it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Order Confirmed!",
          text: `${product.name} (${selectedSize}) has been ordered successfully.`,
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    });
  };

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
          <h1 className="card-title text-5xl flex items-center gap-3">
            {product.name}
            <span className="badge badge-success badge-outline">
              Available
            </span>
          </h1>

          <p className="text-base-content/70">{product.description}</p>

          {/* ✅ Size Selector */}
          {typeof product.price_tk === "object" && !Array.isArray(product.price_tk) && (
            <div className="mt-4 flex gap-2">
              {Object.keys(product.price_tk).map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`badge p-8 text-2xl ${selectedSize === size ? "badge-primary" : "badge-outline"}`}
                >
                  {size.charAt(0).toUpperCase() + size.slice(1)}
                </button>
              ))}
            </div>
          )}

          <h2 className="text-6xl font-bold text-success mt-2">
            ৳ {getDisplayedPrice()}
          </h2>

          <div className="card-actions mt-4">
            <button className="btn btn-success w-full" onClick={handleConfirmOrder}>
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
            {popularFoods.map((item) => (
              <Link
                to={`/order/${item.id || item._id}`}
                key={item.id || item._id}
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
                  <p className="text-success font-bold">
                    ৳{" "}
                    {typeof item.price_tk === "object" && !Array.isArray(item.price_tk)
                      ? item.price_tk.medium
                      : Array.isArray(item.price_tk)
                      ? item.price_tk[0]
                      : item.price_tk}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Order;
