import { NavLink } from "react-router";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector } from "react-redux";
import { FaCartPlus } from "react-icons/fa";
import logo from "/Paturi_Logo.jpg";

const Navbar = () => {
  const { items: cartItems } = useSelector((state) => state.cartItems);
  const { users: currentUser } = useSelector((state) => state.users.value);
  console.log(currentUser);
  const linkStyles = ({ isActive }) =>
    isActive
      ? "btn btn-primary rounded-full font-bold"
      : "hover:text-orange-300 text-primary";
  const authNavItems = (
    <>
      <li>
        <NavLink to={"/register"} className={linkStyles}>
          Register
        </NavLink>
      </li>
      <li>
        <NavLink to={"/login"} className={linkStyles}>
          Login
        </NavLink>
      </li>
    </>
  );
  const navitems = (
    <>
      <li>
        <NavLink to={"/"} className={linkStyles}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to={"/menu"} className={linkStyles}>
          Menu
        </NavLink>
      </li>
      <li>
        <NavLink to={"/about"} className={linkStyles}>
          About
        </NavLink>
      </li>
      <li>
        <NavLink to={"/coverage"} className={linkStyles}>
          Coverage
        </NavLink>
      </li>
      <li>
        <NavLink to={"/contact"} className={linkStyles}>
          Contact
        </NavLink>
      </li>
      <li>
        <NavLink to={"/appointment"} className={linkStyles}>
          Appointment
        </NavLink>
      </li>
      <li>
        <NavLink to={"/addfood"} className={linkStyles}>
          Add Food
        </NavLink>
      </li>
      <li>
        <NavLink to={"/updatefood"} className={linkStyles}>
          Update Food
        </NavLink>
      </li>
      <li>
        <NavLink to={"/deletefood"} className={linkStyles}>
          Delete Food
        </NavLink>
      </li>
      {currentUser.length > 1 ? "" : authNavItems}
      <li>
        {/* Cart Link with Badge Positioning */}
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `btn btn-outline relative ${
              isActive ? "text-orange-500 border-orange-500" : "btn-primary"
            }`
          }
        >
          <FaCartPlus className="text-xl" />
          {cartItems.length > 0 && (
            <span className="badge badge-sm badge-secondary absolute -top-2 -right-2">
              {cartItems.length}
            </span>
          )}
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="relative sm:sticky top-0 z-100 bg-base-100 shadow-md">
      <div className="navbar container mx-auto">
        <div className="navbar-start">
          <NavLink
            to={`/`}
            className="hover normal-case max-h-36 text-xl bg-primary btn btn-square text-primary-content"
          >
            <img src={logo} alt="Paturi logo" className="h-full w-full" />
          </NavLink>
        </div>

        <div className="navbar-end">
          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-6 items-center px-4">{navitems}</ul>

          {/* Mobile Menu */}
          <div className="dropdown dropdown-left">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <GiHamburgerMenu className="text-2xl" />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow-lg border border-base-200"
            >
              {navitems}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
