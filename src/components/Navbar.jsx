import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const linkBase =
  "px-6 py-2 rounded-lg font-semibold text-slate-800 hover:text-primary transition";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/services", label: "Services" },
    { to: "/portfolio", label: "Projects" },
    { to: "/solutions", label: "Solutions" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50">
      <div className="container flex justify-between items-center">
        <Link to="/" className="text-primary font-extrabold text-2xl">CodexWagon</Link>

        {/* desktop menu */}
        <nav className="hidden md:flex justify-center">
          <div className="glass rounded-xl2 px-4 md:px-6 py-2 flex items-center gap-2 md:gap-4">
            {links.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? "text-primary" : ""}`
                }
              >
                {i.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary ml-2">Let’s Talk</Link>
          </div>
        </nav>

        {/* mobile button */}
        <button
          className="md:hidden btn btn-primary py-2 px-3"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* mobile dropdown */}
      {open && (
        <div className="md:hidden container mt-3 animate-fadeUp">
          <div className="glass rounded-xl p-3 flex flex-col">
            {links.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-md font-semibold text-slate-800 hover:text-primary"
              >
                {i.label}
              </NavLink>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-primary mt-2">
              Let’s Talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
