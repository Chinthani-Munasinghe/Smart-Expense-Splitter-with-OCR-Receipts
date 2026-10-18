import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                smartsplit
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm mb-6 leading-relaxed">
              SmartSplit turns messy shared expenses into simple, fair, and transparent settlements with OCR-powered receipt scanning.
            </p>
            <div className="text-xs text-slate-500">
              Default currency: <span className="text-slate-300 font-medium">LKR (Sri Lanka)</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/receipt/upload" className="hover:text-white transition-colors">Smart OCR Scanner</Link></li>
              <li><Link to="/settlement/smart" className="hover:text-white transition-colors">Smart Settlement</Link></li>
              <li><Link to="/groups/weekend-in-ella" className="hover:text-white transition-colors">Group Splits</Link></li>
              <li><Link to="/balances" className="hover:text-white transition-colors">Debt Simplification</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Pledge</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#support" className="hover:text-white transition-colors">Contact & Support</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 SmartSplit Inc. All rights reserved.</p>
          <p>Built with ❤️ for hassle-free group experiences.</p>
        </div>
      </div>
    </footer>
  );
}
