import React from "react";
import { FaShoppingCart, FaTruck } from "react-icons/fa";
import { FaUtensils } from "react-icons/fa6";
import { Link } from "react-router";

const HowToOrder = () => {
  return (
    <div>
      <div className="text-base-content">
        <h1 className="flex justify-center text-6xl font-semibold font-stretch-semi-condensed max-w-md mx-auto text-center">
          Fast Order in 3 simple steps
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mx-auto justify-items-center justify-center gap-12">
          <Link to="/menu" className="hover-3d my-12 mx-2 cursor-pointer">
            {/* content */}
            <div className="card max-w-80 border-2 border-primary">
              <div className="card-body text-base-content">
                <div className="flex justify-between mb-10">
                  <div className="font-bold text-xl">STEP 1</div>
                  <div className="text-5xl text-primary ">
                    <FaUtensils></FaUtensils>
                  </div>
                </div>

                <div className="text-lg mb-4 truncate">
                  Browse the menu and pick your favorite dishes.
                </div>

                <div className="flex justify-between">
                  <div>
                    <div className="text-xs ">ACTION</div>
                    Select Your Meal
                  </div>
                  <div>
                    <div className="text-xs ">STATUS</div>
                    <div>Start Here</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 8 empty divs needed for the 3D effect */}
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </Link>

          <Link to="/cart" className="hover-3d my-12 mx-2 cursor-pointer">
            <div className="card max-w-80 border-2 border-primary">
              <div className="card-body text-base-content">
                <div className="flex justify-between mb-10">
                  <div className="font-bold text-xl">STEP 2</div>
                  <div className="text-5xl text-primary">
                    <FaShoppingCart></FaShoppingCart>
                  </div>
                </div>

                <div className="text-lg mb-4 truncate">
                  Tailor your meal—size, spice, extras—and add it to your cart.
                </div>

                <div className="flex justify-between">
                  <div>
                    <div className="text-xs">ACTION</div>
                    <div>Customize & Add</div>
                  </div>
                  <div>
                    <div className="text-xs">STATUS</div>
                    <div>In Progress</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 8 empty divs for the 3D effect */}
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </Link>
          <Link to="/cart" className="hover-3d my-12 mx-2 cursor-pointer ">
            <div className="card max-w-80 border-2 border-primary">
              <div className="card-body text-base-content">
                <div className="flex justify-between mb-10">
                  <div className="font-bold text-xl">STEP 3</div>
                  <div className="text-5xl text-primary">
                    <FaTruck></FaTruck>
                  </div>
                </div>

                <div className="text-lg mb-4 truncate">
                  Finalize your order and let us handle the rest—prepared hot
                  and delivered fast.
                </div>

                <div className="flex justify-between">
                  <div>
                    <div className="text-xs">ACTION</div>
                    <div>Place Order</div>
                  </div>
                  <div>
                    <div className="text-xs">STATUS</div>
                    <div>You're Set</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 8 empty divs for the 3D effect */}
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HowToOrder;
