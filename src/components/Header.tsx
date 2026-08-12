import React, { useState } from 'react';
import { NavigationPage } from '../types';

interface HeaderProps {
  currentPage: NavigationPage;
  onNavigate: (page: NavigationPage) => void;
  quoteCount: number;
  onOpenQuoteDrawer: () => void;
  onOpenManagerModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  quoteCount,
  onOpenQuoteDrawer,
  onOpenManagerModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavigationPage; label: string }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'products', label: 'PRODUCTS' },
    { id: 'distribution', label: 'DISTRIBUTION' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (page: NavigationPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f7f9fb]/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-[#ddc1ae]/30">
      <div className="h-20 max-w-[1280px] mx-auto px-4 sm:px-10 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <img
            alt="Grupo Zavala SAC"
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida/AP1WRLuo-rpSrclPSntO21LagSXFcCayxNnfm6MObbtyFeAFIBJLkAvcLC-kYYyzet0DFBxtQYNhcG4SG3-LKrerlncuELFa8PCxpIkZpSTc_uAojr7GSUFSB3G-d3L6i5DgmztX-4VRekbzCbgLTSDHUtn6xlOLVOIe9fOve6LDZQTgI4Xx_XfPyiMvCKvvslxsHX1G49UCb8uTsnbwP2VIvq8RZWZzGXhig89d0WnqqBuKzR73e9wlGR3U5t1t-yFnIxAuNH2QYF6_dg"
            referrerPolicy="no-referrer"
          />
          <span className="font-bold text-xl sm:text-2xl text-[#191c1e] uppercase tracking-tight font-['Inter',sans-serif]">
            Grupo Zavala <span className="text-[#904d00]">SAC</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`transition-all uppercase text-sm font-bold tracking-wider py-1 cursor-pointer ${
                  isActive
                    ? 'text-[#904d00] border-b-2 border-[#904d00]'
                    : 'text-[#564334] hover:text-[#904d00]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Quote Basket & Manager Access */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Quote Basket Button */}
          <button
            onClick={onOpenQuoteDrawer}
            className="relative p-2 rounded-lg bg-[#eceef0] hover:bg-[#e0e3e5] text-[#191c1e] transition-colors flex items-center gap-2 cursor-pointer border border-[#ddc1ae]/40"
            title="Ver Cotización"
          >
            <span className="material-symbols-outlined text-2xl text-[#904d00]">
              request_quote
            </span>
            <span className="hidden sm:inline font-bold text-xs uppercase tracking-wider text-[#191c1e]">
              Cotización
            </span>
            {quoteCount > 0 && (
              <span className="bg-[#ff8c00] text-white text-xs font-bold px-2 py-0.5 rounded-full animate-pulse">
                {quoteCount}
              </span>
            )}
          </button>

          {/* Manager Access Profile */}
          <button
            onClick={onOpenManagerModal}
            className="flex items-center gap-3 p-1 rounded-full hover:bg-[#eceef0] transition-colors text-left cursor-pointer group"
            title="Acceso de Gestión"
          >
            <div className="text-right hidden sm:block">
              <p className="font-bold text-xs text-[#191c1e] leading-none mb-1 group-hover:text-[#904d00] transition-colors">
                Manager Access
              </p>
              <p className="text-[11px] text-[#564334] leading-none">
                Distribution Unit
              </p>
            </div>
            <img
              alt="Manager Profile"
              className="w-9 h-9 rounded-full object-cover border-2 border-[#ff8c00]/60 group-hover:border-[#904d00] transition-colors"
              src="https://lh3.googleusercontent.com/aida/AP1WRLuo-rpSrclPSntO21LagSXFcCayxNnfm6MObbtyFeAFIBJLkAvcLC-kYYyzet0DFBxtQYNhcG4SG3-LKrerlncuELFa8PCxpIkZpSTc_uAojr7GSUFSB3G-d3L6i5DgmztX-4VRekbzCbgLTSDHUtn6xlOLVOIe9fOve6LDZQTgI4Xx_XfPyiMvCKvvslxsHX1G49UCb8uTsnbwP2VIvq8RZWZzGXhig89d0WnqqBuKzR73e9wlGR3U5t1t-yFnIxAuNH2QYF6_dg"
              referrerPolicy="no-referrer"
            />
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#191c1e] hover:text-[#904d00] focus:outline-none"
            aria-label="Toggle Navigation"
          >
            <span className="material-symbols-outlined text-3xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#ffffff] border-b border-[#ddc1ae]/40 px-6 py-4 shadow-lg animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-base font-bold py-2 border-b border-[#f2f4f6] uppercase tracking-wider ${
                    isActive ? 'text-[#904d00]' : 'text-[#191c1e]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
