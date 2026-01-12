import { Link, NavLink } from "react-router-dom";
// import '../assets/css/navbar.css'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top plant-navbar border-bottom border-secondary">
      <div className="container-fluid px-5">

        {/* Brand */}
        <Link className="navbar-brand fw-bold text-success d-flex align-items-center" to="/">
          🌱 <span className="ms-2">PlantShop</span>
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#plantNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="" id="plantNavbar">
          <ul className="navbar-nav ms-auto gap-2">

            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-pill ${
                    isActive ? "active plant-active" : "text-dark"
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/feature"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-pill ${
                    isActive ? "active plant-active" : "text-dark"
                  }`
                }
              >
                Features
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/pricing"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-pill ${
                    isActive ? "active plant-active" : "text-dark"
                  }`
                }
              >
                Pricing
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-pill ${
                    isActive ? "active plant-active" : "text-dark"
                  }`
                }
              >
                About
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
