import React from 'react';
import { NavigationPage } from '../types';

interface FooterProps {
  onNavigate: (page: NavigationPage) => void;
  onOpenContactModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenContactModal }) => {
  return (
    <footer className="w-full bg-[#e0e3e5] mt-16 py-12 border-t border-[#ddc1ae]/50">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                alt="Logo"
                className="h-7 w-auto grayscale opacity-80"
                src="https://lh3.googleusercontent.com/aida/AP1WRLuo-rpSrclPSntO21LagSXFcCayxNnfm6MObbtyFeAFIBJLkAvcLC-kYYyzet0DFBxtQYNhcG4SG3-LKrerlncuELFa8PCxpIkZpSTc_uAojr7GSUFSB3G-d3L6i5DgmztX-4VRekbzCbgLTSDHUtn6xlOLVOIe9fOve6LDZQTgI4Xx_XfPyiMvCKvvslxsHX1G49UCb8uTsnbwP2VIvq8RZWZzGXhig89d0WnqqBuKzR73e9wlGR3U5t1t-yFnIxAuNH2QYF6_dg"
                referrerPolicy="no-referrer"
              />
              <span className="font-semibold text-2xl text-[#2d3133]">
                Grupo Zavala <span className="text-[#904d00]">SAC</span>
              </span>
            </div>
            <p className="text-sm text-[#474747] max-w-sm leading-relaxed">
              Leading the industrial distribution landscape with precision logistics, high-performance cleaning solutions, and certified supply chain infrastructure.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#191c1e]">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              <button
                onClick={() => onNavigate('products')}
                className="text-left text-sm text-[#564334] hover:text-[#904d00] transition-colors"
              >
                Our Solutions & Catalog
              </button>
              <button
                onClick={() => onNavigate('distribution')}
                className="text-left text-sm text-[#564334] hover:text-[#904d00] transition-colors"
              >
                Warehouse & Logistics Locations
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="text-left text-sm text-[#564334] hover:text-[#904d00] transition-colors"
              >
                Supply Chain & B2B Inquiry
              </button>
            </nav>
          </div>

          {/* Connect Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#191c1e]">
              Connect With Us
            </h4>
            <div className="flex items-center gap-4 text-[#564334]">
              <button
                onClick={() => onNavigate('contact')}
                className="w-10 h-10 rounded-full bg-[#eceef0] flex items-center justify-center hover:bg-[#ff8c00] hover:text-white transition-colors cursor-pointer"
                title="Email Support"
              >
                <span className="material-symbols-outlined text-xl">mail</span>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-10 h-10 rounded-full bg-[#eceef0] flex items-center justify-center hover:bg-[#ff8c00] hover:text-white transition-colors cursor-pointer"
                title="Call Operations"
              >
                <span className="material-symbols-outlined text-xl">call</span>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-10 h-10 rounded-full bg-[#eceef0] flex items-center justify-center hover:bg-[#ff8c00] hover:text-white transition-colors cursor-pointer"
                title="View Headquarters Location"
              >
                <span className="material-symbols-outlined text-xl">location_on</span>
              </button>
            </div>
            <p className="text-xs text-[#564334] mt-1">
              Av. Industrial 1234, Zona Franca, Lima, Perú
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#ddc1ae]/40 flex flex-col sm:flex-row justify-between items-center text-xs text-[#474747] gap-4">
          <p>© 2024 Grupo Zavala SAC. Industrial Modernism Built.</p>
          <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[#904d00]">
            <span className="w-2 h-2 rounded-full bg-[#ff8c00] inline-block animate-pulse"></span>
            ISO 9001 Certified Distribution
          </div>
        </div>
      </div>
    </footer>
  );
};
