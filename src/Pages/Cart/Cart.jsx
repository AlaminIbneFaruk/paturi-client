import Banner from "../../Shared/Banner";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  cartRemoveItem,
  cancelAll,
} from "../../Store/Reducers/CartSlice"; // adjust path if needed
import Swal from "sweetalert2";
import { useEffect } from "react";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cartItems.items);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const bannerSlide = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1470&auto=format&fit=crop",
      title: "Your Cart",
      subtitle:
        "Review your selected items and proceed to checkout when you’re ready.",
      ctaText: "Proceed to Checkout",
      location: "checkout",
      overlay: "center",
    },
  ];

  // Helper to get the price safely
  const getPrice = (item) => {
    return Array.isArray(item.price_tk) ? item.price_tk[0] : item.price_tk;
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + getPrice(item) * item.qty,
    0
  );

  // Handlers with Swal
  const handleIncrease = (id, name) => {
    dispatch(increaseQty(id));
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `${name} quantity increased!`,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
  };

  const handleDecrease = (id, name) => {
    dispatch(decreaseQty(id));
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "info",
      title: `${name} quantity decreased.`,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
  };

  const handleRemove = (id, name) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Do you want to remove ${name} from the cart?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(cartRemoveItem(id));
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "error",
          title: `${name} removed from cart.`,
          showConfirmButton: false,
          timer: 1500,
          timerProgressBar: true,
        });
      }
    });
  };

  const handleClearCart = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to clear the entire cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, clear it!",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(cancelAll());
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: "Cart cleared.",
          showConfirmButton: false,
          timer: 1500,
          timerProgressBar: true,
        });
      }
    });
  };

  // Buy/Checkout logic
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Swal.fire({
        icon: "info",
        title: "Cart is empty",
        text: "Add some items to proceed to checkout.",
      });
      return;
    }

    const itemList = cartItems
      .map(
        (item) =>
          `${item.name} x${item.qty} = $${getPrice(item) * item.qty}`
      )
      .join("\n");

    Swal.fire({
      title: "Confirm Purchase",
      html: `<pre>${itemList}</pre><br/><strong>Total: $${totalPrice}</strong>`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Buy Now",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(cancelAll()); // Clear cart after purchase
        Swal.fire({
          icon: "success",
          title: "Purchase Successful!",
          text: `You have bought ${cartItems.length} item(s).`,
          timer: 2000,
          showConfirmButton: false,
        });
        localStorage.removeItem("cartItems"); // Clear localStorage
      }
    });
  };

  return (
    <div>
      <Banner bannerSlides={bannerSlide} />

      <div className="max-w-7xl mx-auto px-4 mt-10">
        <h2 className="text-2xl font-semibold mb-4">
          Items in Cart ({cartItems.length})
        </h2>

        {cartItems.length === 0 ? (
          <div className="text-center py-10 text-lg">Your cart is empty.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>${getPrice(item)}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button
                          className="btn btn-xs btn-outline"
                          onClick={() => handleDecrease(item.id, item.name)}
                          disabled={item.qty === 1}
                        >
                          -
                        </button>
                        <span>{item.qty}</span>
                        <button
                          className="btn btn-xs btn-outline"
                          onClick={() => handleIncrease(item.id, item.name)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>${getPrice(item) * item.qty}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-error"
                        onClick={() => handleRemove(item.id, item.name)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-between items-center mt-6">
              <h3 className="text-xl font-semibold">Total: ${totalPrice}</h3>
              <div className="flex gap-2">
                <button className="btn btn-warning" onClick={handleClearCart}>
                  Clear Cart
                </button>
                <button className="btn btn-primary" onClick={handleCheckout}>
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
