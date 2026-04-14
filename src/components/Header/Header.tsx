import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="border-b border-gray-200 bg-white px-4">
      <div className="flex h-16 items-center gap-8">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative flex h-full items-center text-sm font-medium transition-colors ${
              isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-700"
            }`
          }
        >
          {({ isActive }) => (
            <>
              Home
              {isActive && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-blue-600" />
              )}
            </>
          )}
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            `relative flex h-full items-center text-sm font-medium transition-colors ${
              isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-700"
            }`
          }
        >
          {({ isActive }) => (
            <>
              Users
              {isActive && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-blue-600 rounded-t-md" />
              )}
            </>
          )}
        </NavLink>
      </div>
    </header>
  );
};

export default Header;
