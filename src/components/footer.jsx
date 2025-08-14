import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-16">
      <div className="container px-6 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <h4 className="text-xl font-bold text-primary">CodexWagon</h4>
          <p className="text-slate-600 mt-2">
            Web, Mobile, Cloud & AI services in Kerala.
          </p>
        </div>

        <div>
          <h5 className="font-semibold mb-3">Quick Links</h5>
          <ul className="space-y-2 text-slate-700">
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portfolio">Projects</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold mb-3">Kerala HQ</h5>
          <p className="text-slate-700">hello@codexwagon.in</p>
          <p className="text-slate-700">Kochi / Calicut, India</p>
          <a href="/contact" className="btn btn-primary mt-3">Talk to Us</a>
        </div>
      </div>
      <div className="text-center text-slate-500 text-sm py-4 border-t">
        © {new Date().getFullYear()} CodexWagon. All rights reserved.
      </div>
    </footer>
  );
}
