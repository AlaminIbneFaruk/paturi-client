import { NavLink } from "react-router";
import Logo from "/Paturi_Logo.jpg";
const Footer = () => {
  const linkStyles = ({ isActive }) =>
    isActive ? "hover:text-orange-300 font-bold link" : "hover:text-orange-300";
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
    </>
  );
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-primary text-primary-content p-10">
        <aside>
          <NavLink to={"/"} className="btn btn-circle flex items-center justify-center gap-2 ring-2 ring-primary-content">
            <img src={Logo} alt="Paturi Logo" className="rounded-full" />
          </NavLink>
          <p className="font-bold">
            Paturi Ltd.
            <br />
            Providing reliable tech since 2024
          </p>
          <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
        </aside>
        <nav>
          <ul className="grid grid-flow-col gap-4">{navitems}</ul>
        </nav>
      </footer>
    </div>
  );
};

export default Footer;
