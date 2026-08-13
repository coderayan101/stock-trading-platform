import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="containerWrapper border-bottom sticky-top bg-white">
      <nav className="navbar navbar-expand-lg">
        <div className="container p-2">
          <NavLink className="navbar-brand" to="/">
            <img
              src="media/images/logo.svg"
              alt="logo"
              style={{ width: "130px" }}
            />
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-between"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-3">
              <li className="nav-item">
                <NavLink className="nav-link custom-nav-link text-muted" to="/">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link custom-nav-link text-muted" to="/about">
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link custom-nav-link text-muted" to="/products">
                  Products
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link custom-nav-link text-muted" to="/pricing">
                  Pricing
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link custom-nav-link text-muted" to="/support">
                  Support
                </NavLink>
              </li>
            </ul>

            <div className="d-flex align-items-center">
              <NavLink className="nav-link custom-nav-link text-muted m-2" to="/signup">
                Signup
              </NavLink>

              <button className="btn btn-primary createAccountBtn">
                Create Account
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
