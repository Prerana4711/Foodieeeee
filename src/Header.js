import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RxHome } from "react-icons/rx";
import { FaOpencart } from "react-icons/fa";
import { FiHelpCircle, FiInfo } from "react-icons/fi";
import { MdOutlineLocalGroceryStore } from "react-icons/md";
import logo from "./foodvilla.png";
import { selectCount } from "./utils/cartSlice";

const LINKS = [
  { to: "/", label: "Home", icon: RxHome, end: true },
  { to: "/about", label: "About", icon: FiInfo },
  { to: "/mart", label: "Mart", icon: MdOutlineLocalGroceryStore },
  { to: "/help", label: "Help", icon: FiHelpCircle },
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-2 px-3 py-2 rounded-full font-semibold transition-colors ${
    isActive ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:text-orange-600"
  }`;

const Header = () => {
  const count = useSelector(selectCount);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md border-b-4 border-yellow-400">
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between gap-2">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Foodiee home">
          <img className="h-14 w-14 object-contain" src={logo} alt="" />
          <span className="hidden sm:inline text-2xl font-extrabold text-orange-600">Foodiee</span>
        </Link>

        <nav aria-label="Main">
          <ul className="flex items-center gap-1 sm:gap-2">
            {LINKS.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={linkClass} aria-label={label}>
                  <Icon className="text-xl" aria-hidden="true" />
                  <span className="hidden md:inline">{label}</span>
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/cart" className={linkClass} aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}>
                <span className="relative">
                  <FaOpencart className="text-xl" aria-hidden="true" />
                  {count > 0 && (
                    <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-green-600 text-white text-xs flex items-center justify-center">
                      {count}
                    </span>
                  )}
                </span>
                <span className="hidden md:inline ml-1">Cart</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
