import { useLoaderData, useNavigation } from "react-router";
import { useEffect, useMemo, useState } from "react";
import Banner from "../../Shared/Banner";
import Food from "../../Components/Food";
import SkeletonCard from "./Skeleton";

const Menu = () => {
  const data = useLoaderData(); // menu items
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  const [categories, setCategories] = useState(["All"]);
  const [categoryMap, setCategoryMap] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ Fetch categories.json properly
  useEffect(() => {
    fetch("/categories.json")
      .then((res) => res.json())
      .then((cats) => {
        const activeCats = cats.filter((c) => c.isActive);

        const catMap = {};
        activeCats.forEach((c) => (catMap[c.slug] = c.name));
        setCategoryMap(catMap);

        setCategories(["All", ...activeCats.map((c) => c.slug)]);
      })
      .catch((err) => console.error("Failed to load categories:", err));
  }, []);

  // ✅ Filter menu items by category & search
  const filteredMenu = useMemo(() => {
    if (!data) return [];

    return data.filter((dish) => {
      const matchesCategory =
        selectedCategory === "All" || dish.categorySlug === selectedCategory;

      const matchesSearch = dish.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [data, selectedCategory, searchQuery]);

  // Banner content
  const bannerSlide = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1470&auto=format&fit=crop",
      title: "Our Full Menu",
      subtitle:
        "Explore a variety of mouth-watering dishes, made fresh and served with care.",
      ctaText: "Order Now",
      overlay: "center",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <Banner bannerSlides={bannerSlide} />

      {/* Category Filters */}
      <div className="mt-8 flex justify-center flex-wrap gap-4">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`btn btn-sm ${
              selectedCategory === cat ? "btn-primary" : "btn-outline"
            }`}
            onClick={() => setSelectedCategory(cat)}
            disabled={isLoading}
          >
            {cat === "All" ? "All" : categoryMap[cat]}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mt-6 flex justify-center">
        <input
          type="text"
          placeholder="Search dishes..."
          className="input input-bordered w-full max-w-md"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          disabled={isLoading}
        />
      </div>

      {/* Dish Grid */}
      <div className="mt-12 max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-16">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          : filteredMenu.map((dish) => (
              <Food key={dish.id} food={dish} categories={categoryMap} />
            ))}
      </div>
    </div>
  );
};

export default Menu;
