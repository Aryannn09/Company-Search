import React, { useState } from 'react';
import { Menu, Search, ShieldCheck, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (section: 'home' | 'search' | 'about') => void;
  onFocusSearch: () => void;
  activeView: 'search' | 'detail';
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onFocusSearch, activeView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (section: 'home' | 'search' | 'about') => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg py-1 pr-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A1628] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <ShieldCheck className="h-5 w-5 text-blue-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-[#0A1628] leading-none">
              FileSure
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500 mt-0.5">
              Corporate Intelligence
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0A1628] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md px-1 py-1"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('search')}
            className={`text-sm font-medium transition-colors hover:text-[#0A1628] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md px-1 py-1 ${
              activeView === 'search' ? 'text-blue-700 font-semibold' : 'text-slate-600'
            }`}
          >
            Company Search
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0A1628] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md px-1 py-1"
          >
            About
          </button>
        </nav>

        {/* Desktop CTA / Search Shortcut */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onFocusSearch}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition-all hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Search className="h-4 w-4 text-blue-600" />
            <span>Quick Search</span>
            <kbd className="ml-1 hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[11px] font-mono text-slate-500 lg:inline-block">
              /
            </kbd>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('search')}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-blue-700 bg-blue-50/70"
            >
              Company Search
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onFocusSearch();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A1628] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#132542]"
            >
              <Search className="h-4 w-4" />
              Search 600 Companies
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
