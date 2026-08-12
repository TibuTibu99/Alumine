import React from 'react';
import { NavigationPage } from '../types';

interface HomeSectionProps {
  onNavigate: (page: NavigationPage) => void;
  onOpenQuoteDrawer: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({ onNavigate, onOpenQuoteDrawer }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section
        className="relative w-full min-h-[620px] flex items-center justify-center -mt-20 overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAEoMxMXp8LG1gFHYF44tNUgqUffl1IxXpoCXahKT91fy4apMkcW63KV9_vFlI3pH359iZo2sTZmSQ6mPZW4gFK0_LMXiZJE2S5IcsBvxZAwv4QI_pC0jREeyD3MOxTc5vd2Snqc5f4ybGGLAsFgBg3j6SxAfYfoC6tEmLywvc0_DQ-A3PsM995vhpptMbpbx0tda1BRWkecP15ZiGACn2E8lYH5mBeNI43Ji6JpcaoyyJfgfh6qVxZ')`,
        }}
      >
        {/* Gradient Scrim for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f7f9fb]/95 via-[#f7f9fb]/75 to-transparent"></div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-10 w-full flex flex-col md:w-2/3 lg:w-1/2 pt-28 pb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-[#904d00]"></span>
            <span className="font-bold text-xs text-[#904d00] uppercase tracking-widest font-['Inter',sans-serif]">
              Industrial Vitality
            </span>
          </div>

          <h1 className="font-extrabold text-3xl sm:text-5xl text-[#191c1e] mb-6 leading-[1.15] tracking-tight">
            Precision Solutions for <br />
            <span className="text-[#ff8c00] relative inline-block">
              <span className="relative z-10">Professional Cleanliness</span>
              <span className="absolute bottom-1 left-0 w-full h-3 bg-[#ff8c00]/20 -z-10 -rotate-1 rounded"></span>
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#564334] mb-10 max-w-xl leading-relaxed">
            Grupo Zavala SAC delivers high-performance cleaning and maintenance supplies at industrial scale. Engineered for efficiency, designed for impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigate('products')}
              className="bg-[#ff8c00] text-white font-bold text-sm uppercase tracking-wider py-4 px-8 rounded hover:bg-[#904d00] transition-colors flex items-center justify-center gap-2 shadow-md group cursor-pointer"
            >
              Ver Catálogo
              <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </button>
            <button
              onClick={() => onNavigate('distribution')}
              className="bg-transparent text-[#191c1e] font-bold text-sm uppercase tracking-wider py-4 px-8 rounded border-2 border-[#191c1e] hover:bg-[#e0e3e5] transition-colors flex items-center justify-center cursor-pointer"
            >
              Servicios
            </button>
          </div>
        </div>

        {/* Decorative Tech Status */}
        <div className="absolute bottom-12 right-12 hidden lg:flex flex-col gap-2 text-right">
          <span className="font-bold text-[11px] text-[#564334] uppercase [writing-mode:vertical-rl] tracking-widest">
            Sys. Status: Active
          </span>
          <div className="w-16 h-[2px] bg-[#ff8c00] self-end"></div>
        </div>
      </section>

      {/* Featured Categories Bento Grid */}
      <section className="py-20 bg-[#ffffff] relative z-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191c1e] mb-3">
                Core Competencies
              </h2>
              <p className="text-base text-[#564334] max-w-2xl leading-relaxed">
                Specialized divisions designed to meet the rigorous demands of industrial operations, commercial facilities, and specialized care environments.
              </p>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="text-[#904d00] font-bold text-sm uppercase tracking-wider flex items-center gap-2 hover:text-[#ff8c00] transition-colors cursor-pointer"
            >
              View All Divisions{' '}
              <span className="material-symbols-outlined text-base">open_in_new</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Industrial Category (Large Bento Card) */}
            <div
              onClick={() => onNavigate('products')}
              className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 md:col-span-8 min-h-[340px] flex flex-col justify-end p-8 bg-cover bg-center cursor-pointer border border-[#ddc1ae]/40"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBi_50KoXzwu2yKBSGKNeav7tEh-gZyAydj_vRAalW3OLGjhBwGBmnmAbyFkHiRdM4qgCqCqQq9m4kSWAErV3UqJeJn4MhMBDARBKgQXPUKpNt5ai8xnSQZZoyKMIdMS_tt8g-VOAhA6C5iqo8wunwIX_LvA93C38DaWvwjUmvGaz30U4rGPicLCokrhFbp96YWJBO2Of5C4AbcYAwVoI-oD47MbhQFSUFZo1xYJGD4KTrw1UpWsbzo')`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#2d3133]/95 via-[#2d3133]/50 to-transparent"></div>
              <div className="relative z-10 text-white">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-[#904d00] px-3 py-1 text-white font-bold text-[10px] uppercase tracking-widest rounded-sm">
                    Heavy Duty
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  Industrial Maintenance
                </h3>
                <p className="text-sm sm:text-base text-[#e0e3e5] max-w-md line-clamp-2 mb-4 group-hover:text-white transition-colors">
                  High-capacity degreasers, lubricants, and specialized sanitization systems for manufacturing floors and logistics hubs.
                </p>
                <span className="inline-flex items-center gap-1 font-bold text-xs text-[#ffb77d] uppercase group-hover:text-white transition-colors">
                  Explore Division{' '}
                  <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
                    arrow_right_alt
                  </span>
                </span>
              </div>
            </div>

            {/* Commercial & Home Category */}
            <div
              onClick={() => onNavigate('products')}
              className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 md:col-span-4 bg-[#e0e3e5] p-6 flex flex-col min-h-[340px] cursor-pointer border border-[#ddc1ae]/40"
            >
              <div className="flex-grow flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#b7c8e1]/30 to-transparent rounded-full blur-xl"></div>
                <span className="material-symbols-outlined text-8xl text-[#9babc4] relative z-10 transition-transform group-hover:scale-110 duration-500">
                  home_work
                </span>
              </div>
              <div className="mt-auto relative z-20">
                <h3 className="text-xl font-bold text-[#191c1e] mb-2 group-hover:text-[#904d00] transition-colors">
                  Commercial & Home
                </h3>
                <p className="text-sm text-[#564334] line-clamp-2">
                  Bulk professional-grade surface cleaners and disinfectants for high-traffic environments.
                </p>
              </div>
            </div>

            {/* Personal Care Hygiene Category */}
            <div
              onClick={() => onNavigate('products')}
              className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 md:col-span-4 bg-[#d3e4fe] flex flex-col p-6 cursor-pointer border border-[#ddc1ae]/40"
            >
              <div className="flex justify-between items-start mb-auto">
                <h3 className="text-xl font-bold text-[#0b1c30] mb-2 max-w-[170px]">
                  Personal Care Hygiene
                </h3>
                <span className="material-symbols-outlined text-2xl text-[#38485d] group-hover:text-[#904d00] transition-colors">
                  sanitizer
                </span>
              </div>
              <div className="mt-8">
                <p className="text-sm text-[#38485d] mb-4">
                  Dermatologically tested industrial hand soaps and barrier creams.
                </p>
                <div className="w-full bg-white/60 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-[#ff8c00] h-full w-[85%] rounded-full"></div>
                </div>
                <p className="font-bold text-xs text-[#38485d] mt-2 uppercase text-right tracking-wider">
                  85% Stock Capacity
                </p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="md:col-span-8 bg-[#eceef0] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ddc1ae]/50 rounded-xl shadow-sm border border-[#ddc1ae]/40">
              <div className="p-6 flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-extrabold text-[#ff8c00] mb-1">
                  500+
                </span>
                <span className="font-bold text-xs text-[#564334] uppercase tracking-wider">
                  SKUs Available
                </span>
              </div>
              <div className="p-6 flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-extrabold text-[#191c1e] mb-1">
                  24h
                </span>
                <span className="font-bold text-xs text-[#564334] uppercase tracking-wider">
                  Dispatch Time
                </span>
              </div>
              <div className="p-6 flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-extrabold text-[#191c1e] mb-1">
                  ISO
                </span>
                <span className="font-bold text-xs text-[#564334] uppercase tracking-wider">
                  9001 Certified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale Program Section */}
      <section className="py-24 bg-[#2d3133] text-[#eff1f3] relative overflow-hidden">
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: `24px 24px`,
          }}
        ></div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual Column */}
            <div className="order-2 lg:order-1 relative">
              <div className="relative w-full aspect-square max-w-md mx-auto lg:ml-0">
                {/* Background manifest card */}
                <div
                  className="absolute top-0 right-0 w-[82%] h-[82%] bg-[#eceef0] rounded-xl shadow-lg p-6 flex flex-col text-[#191c1e] bg-cover bg-center border border-white/20"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDfUc1R6HJDhuTjCKIACARPXnjiVk9hnUqubBRtw_Jw7NC5ZNhgRO6jJZnhnMmHCGqw98uWfOxQrBLDw3EkFwVIZyHO3SFerZ0nHfGl0J9CboOnBvLYOAAb9PwHyTe2LCqx58Rb9a1MA12EMYu0ZINqMy_zFQCtokJ5MfxJOfWehQ0cAyo1YCTO0_2a52cBqasC5qcnvpRrLqmeECj07OTE-cSvZPrDVsK7ZctZuzWvMB7gBqNHytCB')`,
                  }}
                ></div>

                {/* Overlapping Volume Discount Tier Graph Card */}
                <div className="absolute bottom-0 left-0 w-[75%] h-[62%] bg-white rounded-xl shadow-2xl p-6 flex flex-col text-[#191c1e] border border-[#ddc1ae]/50">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-xs text-[#564334] uppercase tracking-wider">
                      Volume Discount Tier
                    </h4>
                    <span className="text-[10px] font-bold bg-[#ff8c00]/10 text-[#904d00] px-2 py-0.5 rounded">
                      Up to 15% OFF
                    </span>
                  </div>
                  {/* SVG Bar Chart */}
                  <div className="flex-1 flex items-end justify-between gap-2 pt-2">
                    <div className="flex-1 bg-[#ff8c00]/30 h-[30%] rounded-t flex flex-col justify-end items-center pb-1 text-[10px] font-bold text-[#904d00]">5%</div>
                    <div className="flex-1 bg-[#ff8c00]/50 h-[50%] rounded-t flex flex-col justify-end items-center pb-1 text-[10px] font-bold text-[#904d00]">8%</div>
                    <div className="flex-1 bg-[#ff8c00]/70 h-[70%] rounded-t flex flex-col justify-end items-center pb-1 text-[10px] font-bold text-white">12%</div>
                    <div className="flex-1 bg-[#ff8c00] h-[95%] rounded-t flex flex-col justify-end items-center pb-1 text-[10px] font-bold text-white">15%</div>
                  </div>
                  <div className="flex justify-between text-[10px] text-[#564334] mt-2 font-semibold">
                    <span>10 Pails</span>
                    <span>50 Drums</span>
                    <span>100+ Totes</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="order-1 lg:order-2 space-y-8">
              <div className="inline-flex items-center gap-2 bg-[#ffb77d]/15 px-4 py-1.5 rounded-full border border-[#ffb77d]/30">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff8c00] animate-pulse"></span>
                <span className="font-bold text-xs text-[#ffb77d] uppercase tracking-widest">
                  B2B Partner Portal
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
                Scale Operations.<br />
                <span className="text-[#b7c8e1]">Optimize Margins.</span>
              </h2>

              <p className="text-base sm:text-lg text-[#e0e3e5] leading-relaxed max-w-lg">
                Join the Grupo Zavala wholesale network. Access tiered pricing, priority logistics routing, and dedicated account management designed for high-volume distributors and facility managers.
              </p>

              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-base text-[#eff1f3]">
                  <span className="material-symbols-outlined text-[#ff8c00] filled">
                    check_circle
                  </span>
                  Automated Reordering Systems
                </li>
                <li className="flex items-center gap-3 text-base text-[#eff1f3]">
                  <span className="material-symbols-outlined text-[#ff8c00] filled">
                    check_circle
                  </span>
                  Custom Formulation Capabilities
                </li>
                <li className="flex items-center gap-3 text-base text-[#eff1f3]">
                  <span className="material-symbols-outlined text-[#ff8c00] filled">
                    check_circle
                  </span>
                  Real-time Inventory Access
                </li>
              </ul>

              <div className="pt-4">
                <button
                  onClick={onOpenQuoteDrawer}
                  className="bg-[#ff8c00] text-white font-bold text-sm uppercase tracking-wider py-4 px-9 rounded hover:bg-[#904d00] transition-all transform hover:-translate-y-0.5 shadow-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  Solicitar Cotización{' '}
                  <span className="material-symbols-outlined text-lg">request_quote</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
