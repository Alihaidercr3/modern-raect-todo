import React, {  useState } from "react";
import { Link,useNavigate} from "react-router-dom";
import { useAuth } from "../../context/Auth";


const Navbar = () => {
const {isAuth,handleLogout} = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate =useNavigate();
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className=" w-full z-20 top-0 left-0 border-b border-gray-200 bg-white shadow-md ">
      <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center space-x-3">
          <span className="text-xl font-semibold whitespace-nowrap ">
            TodoApp
          </span>
        </Link>

        <div className="flex md:order-2 space-x-3">
        
          <form className="hidden md:block">
            {!isAuth ? (
              <>   <button
                  type="button"
                  className="mr-2 px-3 py-1.5 rounded-lg text-gray-800 text-sm font-semibold transition duration-300 ease-out transform 
                     bg-linear-to-br from-gray-100 to-gray-300 shadow-md shadow-gray-400/50 
                     hover:scale-[1.05] hover:shadow-lg hover:from-gray-200 hover:to-gray-400 active:scale-[0.98] focus:ring-2 focus:ring-gray-400"
                  onClick={() => navigate("/auth/register")}
                >
                  Register
                </button>
              <button
                type="button"
                onClick={() => navigate("/auth/login")}
                className="px-3 py-1.5 rounded-lg text-white text-sm font-semibold transition duration-300 ease-out transform 
                                       bg-linear-to-br from-gray-600 to-gray-800 shadow-md shadow-gray-600/50 
                                       hover:scale-[1.05] hover:shadow-lg hover:from-gray-700 hover:to-gray-900 active:scale-[0.98] focus:ring-2 focus:ring-gray-700"
              >
                Login
              </button>
             
              </>
            
            ) : (
              <>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg text-gray-800 text-sm font-semibold transition duration-300 ease-out transform 
                     bg-linear-to-br from-gray-100 to-gray-300 shadow-md shadow-gray-400/50 
                     hover:scale-[1.05] hover:shadow-lg hover:from-gray-200 hover:to-gray-400 active:scale-[0.98] focus:ring-2 focus:ring-gray-400"
                  onClick={() => navigate("/dashboard")}
                >
                  dashboard
                </button>
                <button
                  type="button"
                  className="ml-4 px-3 py-1.5 rounded-lg text-white text-sm font-semibold transition duration-300 ease-out transform 
                                       bg-linear-to-br from-gray-600 to-gray-800 shadow-md shadow-gray-600/50 
                                       hover:scale-[1.05] hover:shadow-lg hover:from-gray-700 hover:to-gray-900 active:scale-[0.98] focus:ring-2 focus:ring-gray-700"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}
          </form>

          
          <button
            onClick={toggleMenu} 
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200 transition duration-300 ease-out transform hover:scale-[1.05] active:scale-[0.98]"
            aria-controls="navbar-sticky"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
        <div
          className={`items-center justify-between w-full md:flex md:w-auto md:order-1  ${
            isMenuOpen ? "block" : "hidden"
          }`}
          id="navbar-sticky"
        >
          
          <ul className="flex flex-col p-4 mt-4 border border-gray-200 rounded-lg bg-gray-50 md:p-0 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-transparent ">
            
            <li>
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)} 
                className=" transition duration-300 ease-out transform hover:scale-[1.05] active:scale-[0.98] block py-2 px-3 text-gray-700 rounded  hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-600 md:p-0 hover:shadow-2xl"
                aria-current="page"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="transition duration-300 ease-out transform hover:scale-[1.05] active:scale-[0.98] block py-2 px-3 text-gray-700 rounded  hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-600 md:p-0 hover:shadow-2xl"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="transition duration-300 ease-out transform hover:scale-[1.05] active:scale-[0.98] block py-2 px-3 text-gray-700 rounded  hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-600 md:p-0 hover:shadow-2xl" 
              >
                Contact
              </Link>
            </li>
           

            
            <li className="md:hidden mt-4 pt-4 border-t border-gray-200 flex flex-col gap-2 ">
              {!isAuth ? (
                <button
                  type="button"
                  onClick={() => {
                    navigate("/auth/login");
                    setIsMenuOpen(false);
                  }}
                  className="px-3 py-1.5 rounded-lg text-white text-sm font-semibold transition duration-300 ease-out transform 
                                       bg-linear-to-br from-gray-600 to-gray-800 shadow-md shadow-gray-600/50 
                                       hover:scale-[1.05] hover:shadow-lg hover:from-gray-700 hover:to-gray-900 active:scale-[0.98] focus:ring-2 focus:ring-gray-700"
                >
                  Login
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      navigate("/dashboard");
                      setIsMenuOpen(false);
                    }}
                    className="px-3 py-1.5 rounded-lg text-gray-800 text-sm font-semibold transition duration-300 ease-out transform 
                     bg-linear-to-br from-gray-100 to-gray-300 shadow-md shadow-gray-400/50 
                     hover:scale-[1.05] hover:shadow-lg hover:from-gray-200 hover:to-gray-400 active:scale-[0.98] focus:ring-2 focus:ring-gray-400"
                  >
                    Dashboard
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1.5 rounded-lg text-white text-sm font-semibold transition duration-300 ease-out transform 
                                         bg-linear-to-br from-gray-600 to-gray-800 shadow-md shadow-gray-600/50 
                                         hover:scale-[1.05] hover:shadow-lg hover:from-gray-700 hover:to-gray-900 active:scale-[0.98] focus:ring-2 focus:ring-gray-700"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;