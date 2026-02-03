import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <div className="w-full px-8 text-gray-700 bg-white shadow-sm">
      <div className="container flex flex-col md:flex-row items-cneter justify-between py-5 mx-auto ">
        <div className="flex flex-col md:flex-row items-center">
          <NavLink to="/" className="flex flex-col items-center mb-5 md:mb-0">
            <span className="text-xl font-black text-gray-900 select-none">
              REST<span className="text-indigo-600">Explorer</span>
            </span>
          </NavLink>

          <nav className="flex flex-wrap items-center ml-0 md:ml-8  md:pl-8">
            <NavLink
              to="/"
              className="mr-5 font-medium text-gray-600 hover:text-gray-900"
            >
              Home
            </NavLink>
            <NavLink
              to="/countries"
              className="mr-5 font-medium text-gray-600 hover:text-gray-900"
            >
              Countries
            </NavLink>
            <NavLink
              to="/about"
              className="mr-5 font-medium text-gray-600 hover:text-gray-900"
            >
              about
            </NavLink>
          </nav>
        </div>
      </div>
    </div>
  );
}