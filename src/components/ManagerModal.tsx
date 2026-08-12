import React from 'react';

interface ManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ManagerModal: React.FC<ManagerModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#ffffff] rounded-2xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl border border-[#ddc1ae]/50 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#eceef0]">
          <div className="flex items-center gap-3">
            <img
              alt="Manager Avatar"
              className="w-12 h-12 rounded-full object-cover border-2 border-[#ff8c00]"
              src="https://lh3.googleusercontent.com/aida/AP1WRLuo-rpSrclPSntO21LagSXFcCayxNnfm6MObbtyFeAFIBJLkAvcLC-kYYyzet0DFBxtQYNhcG4SG3-LKrerlncuELFa8PCxpIkZpSTc_uAojr7GSUFSB3G-d3L6i5DgmztX-4VRekbzCbgLTSDHUtn6xlOLVOIe9fOve6LDZQTgI4Xx_XfPyiMvCKvvslxsHX1G49UCb8uTsnbwP2VIvq8RZWZzGXhig89d0WnqqBuKzR73e9wlGR3U5t1t-yFnIxAuNH2QYF6_dg"
              referrerPolicy="no-referrer"
            />
            <div>
              <h2 className="font-extrabold text-lg text-[#191c1e]">
                Manager Portal
              </h2>
              <p className="text-xs text-[#564334]">
                Distribution & Operations Console • Grupo Zavala SAC
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#eceef0] text-[#191c1e] cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Warehouse Inventory Health */}
        <div className="space-y-3">
          <h3 className="font-bold text-xs text-[#191c1e] uppercase tracking-wider">
            Warehouse Capacity & Stock Health
          </h3>

          <div className="bg-[#f2f4f6] p-4 rounded-xl space-y-3 border border-[#ddc1ae]/30">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-[#191c1e]">Industrial Degreasers (Pails & Drums)</span>
                <span className="text-[#904d00]">92% Capacity</span>
              </div>
              <div className="w-full bg-white h-2 rounded-full overflow-hidden">
                <div className="bg-[#ff8c00] h-full w-[92%] rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-[#191c1e]">Personal Hygiene & Soap Solutions</span>
                <span className="text-[#904d00]">85% Capacity</span>
              </div>
              <div className="w-full bg-white h-2 rounded-full overflow-hidden">
                <div className="bg-[#ff8c00] h-full w-[85%] rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-[#191c1e]">Solvent Washer Fluids (275 Gal Totes)</span>
                <span className="text-red-600 font-extrabold">35% Low Stock Warning</span>
              </div>
              <div className="w-full bg-white h-2 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full w-[35%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Logistics Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#eceef0] p-4 rounded-xl border border-[#ddc1ae]/40 text-center">
            <span className="text-2xl font-extrabold text-[#191c1e] block">103</span>
            <span className="text-[10px] font-bold text-[#564334] uppercase">
              Units Deployed
            </span>
          </div>
          <div className="bg-[#eceef0] p-4 rounded-xl border border-[#ddc1ae]/40 text-center">
            <span className="text-2xl font-extrabold text-[#904d00] block">99.4%</span>
            <span className="text-[10px] font-bold text-[#564334] uppercase">
              On-Time Dispatch
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-[#eceef0] flex gap-3">
          <button
            onClick={() => {
              onShowToast('Reporte de inventario exportado a PDF');
              onClose();
            }}
            className="flex-1 py-3 bg-[#191c1e] hover:bg-[#2d3133] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer"
          >
            Export Manifest
          </button>
          <button
            onClick={() => {
              onShowToast('Modo de gestión sincronizado');
              onClose();
            }}
            className="flex-1 py-3 bg-[#ff8c00] hover:bg-[#904d00] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer"
          >
            Sincronizar Stock
          </button>
        </div>
      </div>
    </div>
  );
};
