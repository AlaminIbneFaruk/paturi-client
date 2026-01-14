import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAsyncPopular8,
  getAsyncPopular,
} from "../Store/Actions/PopularActions";
import Food from "./Food";
import { removeItems } from "../Store/Reducers/PopularSlice";
import "aos/dist/aos.css";

const PopularDishes = () => {
  const dispatch = useDispatch();
  const { value: popularItems } = useSelector((state) => state.popularItems);

  // Fetch initial popular dishes
  useEffect(() => {
    dispatch(getAsyncPopular8());
  }, [dispatch]);

  // Load more popular items
  const handleLoadMore = () => {
    dispatch(removeItems());
    dispatch(getAsyncPopular());
  };

  // Extract unique categories
  const categories = popularItems.reduce((prev, item) => {
    if (!prev.includes(item.category)) {
      prev.push(item.category);
    }
    return prev;
  }, []);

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
            {categories.map((category) => (
              <button key={category} className="btn btn-primary">
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Dishes Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {popularItems.map((dish, index) =>
            index % 4 === 0 ? (
              <div
                key={dish.id}
                className="col-span-1 sm:col-span-2 lg:col-span-2 w-full"
              >
                <Food dish={dish} />
              </div>
            ) : (
              <div key={dish.id} className="w-full">
                <Food dish={dish} />
              </div>
            )
          )}
        </div>

        {/* Load More Button */}
        {popularItems.length > 0 && (
          <div className="mt-8">
            <button onClick={handleLoadMore} className="btn btn-primary">
              Load More
            </button>
          </div>
        )}

        {/* View Full Menu Button */}
        <div className="mt-4">
          <button className="btn bg-orange-600 text-white font-semibold hover:bg-orange-700 transition">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
