import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAsyncPopular8,
  getAsyncPopular,
} from "../Store/Actions/PopularActions";
import { removeItems } from "../Store/Reducers/PopularSlice";
import { Link } from "react-router";

const Popular = () => {
  const dispatch = useDispatch();
  const { value: popularItems } = useSelector((state) => state.popularItems);

  // Track selected sizes per dish
  const [selectedSizes, setSelectedSizes] = useState({});
  const [categoriesMapping, setCategoriesMapping] = useState({});

  useEffect(() => {
    dispatch(getAsyncPopular8());

    // ✅ Load categories from categories.json
    fetch("/categories.json")
      .then((res) => res.json())
      .then((cats) => {
        const mapping = {};
        cats.forEach((c) => {
          mapping[c.slug] = c.name;
        });
        setCategoriesMapping(mapping);
      })
      .catch((err) => console.error("Failed to load categories:", err));
  }, [dispatch]);

  const handleLoadMore = () => {
    dispatch(removeItems());
    dispatch(getAsyncPopular());
  };

  // Extract unique category slugs for buttons
  const categories = popularItems.reduce((prev, item) => {
    if (!prev.includes(item.categorySlug)) prev.push(item.categorySlug);
    return prev;
  }, []);

  // Skeleton loader
  const skeletons = Array.from({ length: 4 }, (_, i) => i);

  // Function to get displayed price for a dish
  const getDisplayedPrice = (dish) => {
    const size = selectedSizes[dish.id] || "medium"; // default
    return dish.price_tk[size] ?? Object.values(dish.price_tk)[0];
  };

  // Function to get category name
  const getCategoryName = (dish) => {
    return categoriesMapping[dish.categorySlug] || "Unknown";
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Popular Dishes
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Explore our top dishes loved by our customers
        </p>

        {/* Category Buttons */}
        {categories.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {categories.map((slug) => (
              <button key={slug} className="btn btn-primary">
                {categoriesMapping[slug] || slug}
              </button>
            ))}
          </div>
        )}

        {/* Dishes Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {popularItems.length > 0
            ? popularItems.map((dish) => (
                <div
                  key={dish.id || dish._id}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 w-full"
                >
                  <div className="relative">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-56 object-cover rounded-t-2xl"
                    />
                    {/* Show either badge or category */}
                    <span className="absolute top-3 left-3 bg-orange-600 text-white text-xs px-2 py-1 rounded-full">
                      {dish.badge || getCategoryName(dish)}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {dish.name}
                    </h3>

                    {/* Size selector */}
                    <div className="mt-2 flex gap-2">
                      {Object.keys(dish.price_tk).map((size) => (
                        <button
                          key={size}
                          onClick={() =>
                            setSelectedSizes({
                              ...selectedSizes,
                              [dish.id]: size,
                            })
                          }
                          className={`badge ${
                            selectedSizes[dish.id] === size
                              ? "badge-primary"
                              : "badge-outline"
                          }`}
                        >
                          {size.charAt(0).toUpperCase() + size.slice(1)}
                        </button>
                      ))}
                    </div>

                    {/* Display price */}
                    <p className="mt-2 text-gray-700 font-medium">
                      ৳ {getDisplayedPrice(dish)}
                    </p>

                    <Link
                      to={`/order/${dish.id}`}
                      className="mt-4 btn w-full bg-orange-600 text-white font-semibold py-2 rounded-md hover:bg-orange-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
                    >
                      Order Now
                    </Link>
                  </div>
                </div>
              ))
            : skeletons.map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse w-full"
                >
                  <div className="h-56 bg-gray-300" />
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                    <div className="h-10 bg-gray-300 rounded w-full mt-4"></div>
                  </div>
                </div>
              ))}
        </div>

        {/* Load More */}
        {popularItems.length > 0 && (
          <div className="mt-8">
            <button onClick={handleLoadMore} className="btn btn-primary">
              Load More
            </button>
          </div>
        )}

        {/* View Full Menu */}
        <div className="mt-4">
          <Link
            to={"/menu"}
            className="btn bg-orange-600 text-white font-semibold hover:bg-orange-700 transition"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Popular;
