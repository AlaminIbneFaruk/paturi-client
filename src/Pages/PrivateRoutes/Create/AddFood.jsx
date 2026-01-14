import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";

export default function AddFood() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [imageUrl, setImageUrl] = useState("");
  const [stock, setStock] = useState(1);
  const [isSubmitting, setisSubmitting] = useState(false);

  const [priceSizes, setPriceSizes] = useState({
    small: 0,
    medium: 0,
    large: 0,
  }); // ✅ Size-based pricing

  const [categories, setCategories] = useState([]); // ✅ Dynamic categories

  // ✅ Fetch categories from categories.json
  useEffect(() => {
    fetch("/categories.json")
      .then((res) => res.json())
      .then((data) => setCategories(data.filter((c) => c.isActive)))
      .catch((err) => console.error("Failed to load categories:", err));
  }, []);

  const onSubmit = (data) => {
    setisSubmitting(true);

    const foodData = {
      name: data.name,
      category: data.category,
      price_tk: { ...priceSizes },
      cartQuantity: stock,
      image: imageUrl,
      description: data.description,
      popularity: Number(data.popularity),

      // ✅ New fields
      status: "active", // default active
      isAvailable: true, // default available
      discount: {
        type: data.discountType || "percentage", // default to percentage
        value: Number(data.discountValue) || 0, // default 0%
      },
    };

    console.log("Final Payload:", foodData);

    // TODO: POST foodData to backend
    // fetch("/api/foods", { method: "POST", body: JSON.stringify(foodData) })

    reset();
    setImageUrl("");
    setStock(1);
    setPriceSizes({ small: 0, medium: 0, large: 0 });
    setisSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-base-100 p-6 md:p-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-6xl mx-auto space-y-8"
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Add Food Product</h1>
          <button className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Publishing..." : "Publish"}
          </button>
        </div>

        {/* Image Upload (URL Based) */}
        <div className="card bg-base-200 p-6">
          <h2 className="font-semibold mb-3">Product Image</h2>
          <input
            type="url"
            placeholder="Image URL"
            className="input input-bordered w-full"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            required
          />
          {imageUrl && (
            <img
              src={imageUrl}
              alt="preview"
              className="mt-4 w-40 rounded-lg"
            />
          )}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* General Info */}
          <div className="md:col-span-2 card bg-base-200 p-6">
            <h2 className="font-semibold mb-4">General Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  {...register("name", { required: true })}
                  placeholder="Food Name"
                  className="input input-bordered w-full"
                />
                {errors.name && (
                  <p className="text-error text-xs mt-1">Name is required</p>
                )}
              </div>

              <div>
                {/* ✅ Dynamic category select */}
                <select
                  {...register("categorySlug", { required: true })}
                  className="select select-bordered w-full"
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-error text-xs mt-1">
                    Category is required
                  </p>
                )}
              </div>

              {/* Size-based Price Inputs */}
              <div className="md:col-span-2 grid grid-cols-3 gap-2">
                {["small", "medium", "large"].map((size) => (
                  <input
                    key={size}
                    type="number"
                    placeholder={`${
                      size.charAt(0).toUpperCase() + size.slice(1)
                    } Price`}
                    className="input input-bordered w-full"
                    value={priceSizes[size]}
                    onChange={(e) =>
                      setPriceSizes({
                        ...priceSizes,
                        [size]: Number(e.target.value),
                      })
                    }
                    required
                  />
                ))}
              </div>

              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                <input
                  type="number"
                  {...register("popularity", { required: true })}
                  placeholder="Popularity Score"
                  className="input input-bordered w-full"
                />
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <select
                    {...register("discountType")}
                    className="select select-bordered w-full"
                  >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>

                  <input
                    type="number"
                    {...register("discountValue")}
                    placeholder="Discount Value"
                    className="input input-bordered w-full"
                  />
                </div>
              </div>

              <textarea
                {...register("description", { required: true })}
                placeholder="Description"
                className="textarea w-full textarea-bordered md:col-span-2"
              ></textarea>
            </div>
          </div>

          {/* Inventory */}
          <div className="card bg-base-200 p-6">
            <h2 className="font-semibold mb-4">Inventory</h2>

            <label className="label font-medium">Cart Quantity</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setStock(Math.max(1, stock - 1))}
              >
                -
              </button>
              <span className="font-bold">{stock}</span>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setStock(stock + 1)}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
