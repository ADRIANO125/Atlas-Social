import * as React from "react";
import DefaultImageProfile from "../assets/avatar.png";
import Logo from "../assets/Logo.png";

import { Home, Menu, ProfileCircle, Xmark } from "iconoir-react";
import ModalLogin from "./Modals/ModalLogin.jsx";
import ModalRegister from "./Modals/ModalRegister.jsx";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext.jsx";
import { ToastContext } from "../contexts/ToastContext";
import { useNavigate, useLocation } from "react-router-dom";

const LINKS = [
  {
    icon: Home,
    title: "Home",
    href: "/",
  },
  {
    icon: ProfileCircle,
    title: "Profile",
    href: "/profile",
  },
];

function NavList() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="flex items-center space-x-1">
      {LINKS.map(({ icon: Icon, title, href }) => {
        const isActive = location.pathname === href;

        return (
          <button
            key={title}
            onClick={() => navigate(href)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              isActive
                ? "bg-red-50 text-red-700 border border-red-200"
                : "text-gray-600 hover:text-red-600 hover:bg-gray-50"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span className="hidden sm:block">{title}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default function DarkNavbar() {
  const [openNav, setOpenNav] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(false);
  const [type, setType] = React.useState("login");
  const { user } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);
  const navigate = useNavigate();

  const handleOpenModal = (type) => {
    setType(type);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("User");
    showToast(
      "Logout completed successfully. Your session has ended securely.",
      "success"
    );
    setTimeout(() => {
      window.location.reload();
    }, 2000);
  };

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpenNav(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <nav className="w-full bg-white">
        <div className="container-lg">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => navigate("/")}
            >
              <img
                src={Logo}
                alt="Atlas Social Logo"
                className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-105 rounded-full"
              />
              <div className="flex flex-col logo-mobile">
                <h1 className="text-xl sm:text-xl font-bold text-gray-900 leading-tight">
                  Atlas <span className="text-red-600">Social</span>
                </h1>
                <span className="text-xs text-gray-500 font-medium hidden sm:block">
                  Connect & Share
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:space-x-8">
              <NavList />
            </div>

            {/* Desktop Auth Section */}
            <div className="hidden lg:flex lg:items-center lg:space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <div
                    className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors"
                    onClick={() => navigate("/profile")}
                  >
                    <img
                      src={user.profile_image || DefaultImageProfile}
                      alt={user.username}
                      className="avatar-md border-2 border-gray-200 hover:border-red-300 transition-colors"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = DefaultImageProfile;
                      }}
                    />
                    <span className="text-body font-medium text-gray-700 hover:text-red-600 transition-colors">
                      {user.username}
                    </span>
                  </div>

                  <button onClick={handleLogout} className="btn-primary">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleOpenModal("login")}
                    className="btn-ghost"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => handleOpenModal("register")}
                    className="btn-primary"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpenNav(!openNav)}
              className="lg:hidden btn-icon"
            >
              {openNav ? (
                <Xmark className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              openNav ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-4 py-6 space-y-4 border-t border-gray-200">
              <NavList />

              {user ? (
                <div className="space-y-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-3">
                    <img
                      src={user.profile_image || DefaultImageProfile}
                      alt={user.username}
                      className="avatar-md border-2 border-gray-200"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = DefaultImageProfile;
                      }}
                    />
                    <span className="text-body font-medium text-gray-700">
                      {user.username}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      handleLogout();
                      setOpenNav(false);
                    }}
                    className="btn-primary w-full"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      handleOpenModal("login");
                      setOpenNav(false);
                    }}
                    className="btn-secondary w-full"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      handleOpenModal("register");
                      setOpenNav(false);
                    }}
                    className="btn-primary w-full"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {type === "login" ? (
        <ModalLogin open={openModal} onClose={handleCloseModal} />
      ) : (
        <ModalRegister open={openModal} onClose={handleCloseModal} />
      )}
    </>
  );
}
