import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 text-slate-500 text-xs select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          {/* Brand */}
          <div className="space-y-2">
            <Link to="/" className="inline-flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-lg bg-[#4338CA] flex items-center justify-center text-white shadow-2xs">
                <svg
                  className="w-4 h-4 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                smartsplit
              </span>
            </Link>
            <p className="text-slate-400 text-xs">
              © 2026 SmartSplit Inc. All rights reserved.
            </p>
          </div>

          {/* Links Columns */}
          <div className="flex items-start gap-16">
            {/* Product Column */}
            <div>
              <span className="font-bold text-slate-900 block mb-3 text-xs">Product</span>
              <ul className="space-y-2 text-slate-500">
                <li><a href="#features" onClick={(e) => { e.preventDefault(); document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }); window.history.pushState(null, '', '#features'); }} className="hover:text-slate-900 transition-colors">Features</a></li>
                <li><Link to="/receipt/upload" className="hover:text-slate-900 transition-colors">OCR Scanner</Link></li>
                <li><Link to="/settlement/smart" className="hover:text-slate-900 transition-colors">Smart Split</Link></li>
                <li><Link to="/dashboard" className="hover:text-slate-900 transition-colors">Analytics</Link></li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <span className="font-bold text-slate-900 block mb-3 text-xs">Company</span>
              <ul className="space-y-2 text-slate-500">
                <li><a href="#privacy" onClick={(e) => { e.preventDefault(); document.getElementById('security')?.scrollIntoView({ behavior: 'smooth' }); window.history.pushState(null, '', '#privacy'); }} className="hover:text-slate-900 transition-colors">Privacy</a></li>
                <li><a href="#security" onClick={(e) => { e.preventDefault(); document.getElementById('security')?.scrollIntoView({ behavior: 'smooth' }); window.history.pushState(null, '', '#security'); }} className="hover:text-slate-900 transition-colors">Security</a></li>
                <li><Link to="/help" className="hover:text-slate-900 transition-colors">Contact Support</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
