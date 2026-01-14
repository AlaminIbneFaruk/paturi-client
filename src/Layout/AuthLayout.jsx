import { Link, Outlet } from "react-router"; // ✅ CHANGED
import Logo from "/Paturi_Logo.jpg";
import Banner from "../Shared/Banner.jsx";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowRightToBracket } from "react-icons/fa6";
const AuthLayout = () => {
  // // ✅ CHANGED: get current URL
  // const location = useLocation();

  // // ✅ CHANGED: extract last part after "/"
  // const authURL = location.pathname.split("/")[1] || "login";

  // // ✅ CHANGED: make it readable (Login / Register)
  // const pageName = authURL.charAt(0).toUpperCase() + authURL.slice(1);
  const bannerSlide = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1470&auto=format&fit=crop",
      title: "Healthy Setting & Fresh Meals",
      subtitle:
        "Log in to manage your orders, track deliveries, and enjoy your favorite meals.",
      ctaText: "Login Now",
      overlay: "center",
    },
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1470&auto=format&fit=crop",
      title: "Taste The Extraordinary",
      subtitle:
        "Sign up to explore our menu, place orders easily, and enjoy exclusive offers.",
      ctaText: "Register Now",
      overlay: "center",
    },
  ];

  return (
    <div className="bg-base-200 max-w-7xl mx-auto relative object-cover no-repeat border-2 border-primary">
      <div className="isolate mx-auto grid grid-cols-1 md:grid-cols-2 justify-items-center">
        {/* Logo */}

        {/* Breadcrumbs */}
        <div className="relative m-4">
          <div className="absolute top-10 left-5 z-50 text-primary font-black ">
            <Link to="/" className="flex items-center justify-center gap-2">
              <img src={Logo} alt="Paturi Logo" className="max-h-12" />
              <p className="text-2xl md:text-3xl lg:text-4xl bg-black/20 p-4">Paturi</p>
            </Link>
          </div>
          <div className="breadcrumbs col-span-2 absolute top-10 right-5 z-50 text-primary">
            <ul>
              {/* ✅ CHANGED: dynamic breadcrumb */}
              <li>
                <Link to={`/`} className="btn  btn-outline btn-primary rounded-full font-bold bg-white/50 leading-relaxed text-xl flex items-center gap-2">
                  <span>Home</span>
                  <FaArrowRight />
                </Link>
              </li>
            </ul>
          </div>
          <Banner bannerSlides={bannerSlide}></Banner>
        </div>
        {/* Auth pages render here */}
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
