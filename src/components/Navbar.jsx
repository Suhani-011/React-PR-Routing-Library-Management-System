import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto max-w-7xl px-6 py-6 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-blue-500">
          LBMS
        </Link>

        <div className="flex gap-6">
          <NavLink to="/" className={({isActive}) => isActive ? "text-blue-400" : "text-gray-300"}>
            Home
          </NavLink>

          <NavLink to="/add" className={({isActive}) => isActive ? "text-blue-400" : "text-gray-300"}>
            Add Book
          </NavLink>

          <NavLink to="/books" className={({isActive}) => isActive ? "text-blue-400" : "text-gray-300"}>
            Books
          </NavLink>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;