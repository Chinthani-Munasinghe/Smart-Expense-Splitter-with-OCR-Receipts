import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="container-custom flex items-center justify-between h-20">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 text-decoration-none group">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform">
            <Layers className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 font-sans">
            smartsplit
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-slate-600">
          <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How It Works</a>
          <a href="#scenarios" className="hover:text-indigo-600 transition-colors">Scenarios</a>
          <a href="#security" className="hover:text-indigo-600 transition-colors">Security</a>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-4">
          <Link
            to="/signup"
            className="hidden sm:inline-flex text-[15px] font-semibold text-slate-700 hover:text-slate-900 px-3 py-2 transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="btn-primary text-sm sm:text-[15px] !py-2.5 !px-5"
          >
            Start Splitting
          </Link>
        </div>
      </div>
    </header>
  );
}
