import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const user = null; // later we will get from AuthProvider

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-green-700 font-semibold"
      : "text-gray-700 hover:text-green-700";

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold">
            K
          </div>
          <div>
            <h1 className="text-lg font-bold leading-4">KrishiLink</h1>
            <p className="text-xs text-gray-500">Farmer’s Growth & Connection</p>
          </div>
        </Link>

        {/* Menu */}
        <nav className="flex items-center gap-4">
          {!user ? (
            <>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/all-crops" className={navLinkClass}>
                All Crops
              </NavLink>
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={navLinkClass}>
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/all-crops" className={navLinkClass}>
                All Crops
              </NavLink>
              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
              <NavLink to="/add-crop" className={navLinkClass}>
                Add Crops
              </NavLink>
              <NavLink to="/my-posts" className={navLinkClass}>
                My Posts
              </NavLink>
              <NavLink to="/my-interests" className={navLinkClass}>
                My Interests
              </NavLink>

              <button className="px-3 py-1 rounded bg-red-500 text-white text-sm">
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
