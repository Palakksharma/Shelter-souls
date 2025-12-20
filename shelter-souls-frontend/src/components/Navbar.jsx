// import { Link } from "react-router-dom";
// import { useState } from "react";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const isLoggedIn = !!localStorage.getItem("token");

//   return (
//     <nav className="fixed w-full z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 shadow-lg border-b border-gray-200/20">
//       <div className="container mx-auto px-6 py-4">
//         <div className="flex justify-between items-center">
//           {/* Logo Section with Icon */}
//           <Link 
//             to="/" 
//             className="flex items-center gap-3 group"
//           >
//             <div className="relative">
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-all duration-300 shadow-lg">
//                 <span className="text-2xl">🏠</span>
//               </div>
//               <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full animate-pulse"></div>
//             </div>
//             <div className="hidden md:block">
//               <h1 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//                 Shelter Souls
//               </h1>
//               <p className="text-xs text-gray-500 font-medium -mt-1">Find Your Safe Haven</p>
//             </div>
//           </Link>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center gap-1">
//             <NavLink to="/" label="Home" />
//             <NavLink to="/about" label="About" />
//             <NavLink to="/shelter-finder" label="Find Shelter" />
//             <NavLink to="/enroll" label="Enroll" /> {/* Added Enroll link */}
         
//             <NavLink to="/contact" label="Contact" />
//             {/* CTA Button */}
//             <Link 
//               to="/shelter-finder"
//               className="ml-4 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
//             >
//               Get Help Now
//             </Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <button 
//             onClick={() => setIsOpen(!isOpen)}
//             className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
//           >
//             <span className={`w-6 h-0.5 bg-gray-800 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
//             <span className={`w-6 h-0.5 bg-gray-800 transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
//             <span className={`w-6 h-0.5 bg-gray-800 transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <div className="md:hidden mt-4 pb-4 space-y-2 animate-fadeIn">
//             <MobileNavLink to="/" label="Home" onClick={() => setIsOpen(false)} />
//             <MobileNavLink to="/about" label="About" onClick={() => setIsOpen(false)} />
//             <MobileNavLink to="/shelter-finder" label="Find Shelter" onClick={() => setIsOpen(false)} />
//             <MobileNavLink to="/enroll" label="Enroll" onClick={() => setIsOpen(false)} /> {/* Added Enroll link */}
//             {/* Updated Admin Link for mobile */}
            
//             <MobileNavLink to="/contact" label="Contact" onClick={() => setIsOpen(false)} />
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }

// // Desktop Nav Link Component
// function NavLink({ to, label }) {
//   return (
//     <Link 
//       to={to}
//       className="px-4 py-2 text-gray-700 font-medium rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-all duration-200 relative group"
//     >
//       {label}
//       <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-3/4 group-hover:left-1/8 transition-all duration-300"></span>
//     </Link>
//   );
// }

// // Mobile Nav Link Component
// function MobileNavLink({ to, label, onClick }) {
//   return (
//     <Link 
//       to={to}
//       onClick={onClick}
//       className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-600 transition-all"
//     >
//       {label}
//     </Link>
//   );
// }
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();
  const adminToken = localStorage.getItem("adminToken");
  const isAdmin = !!adminToken;

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 shadow-lg border-b border-gray-200/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo Section with Icon */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-all duration-300 shadow-lg">
                <span className="text-2xl">🏠</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full animate-pulse"></div>
            </div>
            <div className="hidden md:block">
              <h1 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Shelter Souls
              </h1>
              <p className="text-xs text-gray-500 font-medium -mt-1">
                Find Your Safe Haven
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" label="Home" />
            <NavLink to="/about" label="About" />
            <NavLink to="/shelter-finder" label="Find Shelter" />
            <NavLink to="/enroll" label="Enroll" />
            <NavLink to="/contact" label="Contact" />

            {/* Right side buttons change for admin vs normal user */}
            {!isAdmin && (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="ml-3 px-4 py-2 text-sm font-semibold rounded-full border border-slate-300 text-slate-800 hover:bg-slate-100 transition"
                >
                  Admin Login
                </button>
                <button
                  onClick={() => navigate("/enroll")}
                  className="ml-3 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Get Help Now
                </button>
              </>
            )}

            {isAdmin && (
              <>
                <button
                  onClick={() => navigate("/admin")}
                  className="ml-3 px-4 py-2 text-sm font-semibold rounded-full bg-emerald-600 text-white hover:bg-emerald-500 transition"
                >
                  Admin Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="ml-2 px-3 py-2 text-xs font-semibold rounded-full bg-red-600 text-white hover:bg-red-500 transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
          >
            <span
              className={`w-6 h-0.5 bg-gray-800 transition-all ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-gray-800 transition-all ${
                isOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-gray-800 transition-all ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2 animate-fadeIn">
            <MobileNavLink
              to="/"
              label="Home"
              onClick={() => setIsOpen(false)}
            />
            <MobileNavLink
              to="/about"
              label="About"
              onClick={() => setIsOpen(false)}
            />
            <MobileNavLink
              to="/shelter-finder"
              label="Find Shelter"
              onClick={() => setIsOpen(false)}
            />
            <MobileNavLink
              to="/enroll"
              label="Enroll"
              onClick={() => setIsOpen(false)}
            />
            <MobileNavLink
              to="/contact"
              label="Contact"
              onClick={() => setIsOpen(false)}
            />

            {!isAdmin && (
              <>
                <MobileNavLink
                  to="/login"
                  label="Admin Login"
                  onClick={() => setIsOpen(false)}
                />
                <MobileNavLink
                  to="/enroll"
                  label="Get Help Now"
                  onClick={() => setIsOpen(false)}
                />
              </>
            )}

            {isAdmin && (
              <>
                <MobileNavLink
                  to="/admin"
                  label="Admin Dashboard"
                  onClick={() => setIsOpen(false)}
                />
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-red-600 font-medium rounded-lg hover:bg-red-50 transition-all"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

// Desktop Nav Link Component
function NavLink({ to, label }) {
  return (
    <Link
      to={to}
      className="px-4 py-2 text-gray-700 font-medium rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-all duration-200 relative group"
    >
      {label}
      <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-3/4 group-hover:left-1/8 transition-all duration-300"></span>
    </Link>
  );
}

// Mobile Nav Link Component
function MobileNavLink({ to, label, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-600 transition-all"
    >
      {label}
    </Link>
  );
}
