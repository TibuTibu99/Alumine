import React, { useState } from 'react';
import { DISTRIBUTION_HUBS } from '../data/hubs';
import { RFQFormData } from '../types';

interface DistributionSectionProps {
  onShowToast: (msg: string) => void;
}

export const DistributionSection: React.FC<DistributionSectionProps> = ({ onShowToast }) => {
  const [selectedHub, setSelectedHub] = useState(DISTRIBUTION_HUBS[0]);
  const [formData, setFormData] = useState<RFQFormData>({
    companyName: '',
    contactEmail: '',
    originHub: 'Lima Central',
    destinationZone: '',
    cargoSpecifications: '',
  });
  const [submittedTracking, setSubmittedTracking] = useState<string | null>(null);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName || !formData.contactEmail) {
      onShowToast('Por favor complete los campos obligatorios');
      return;
    }
    const trackingCode = `GZ-LOG-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTracking(trackingCode);
    onShowToast(`Solicitud enviada. Código de seguimiento: ${trackingCode}`);
  };

  const serviceCards = [
    {
      icon: 'local_shipping',
      title: 'FLEET CAPACITY',
      description:
        'Heavy-duty transport solutions equipped for bulk liquid chemical containers, tote drums, and hazardous freight handling.',
    },
    {
      icon: 'bolt',
      title: 'FAST TRANSIT',
      description:
        'Optimized routing algorithms and priority handling protocols ensuring guaranteed 24-hour dispatch to major hubs.',
    },
    {
      icon: 'verified_user',
      title: 'SECURE HANDLING',
      description:
        'Rigorous ISO-certified safety protocols with real-time temperature and pressure sensor monitoring during transit.',
    },
    {
      icon: 'map',
      title: 'NATIONAL COVERAGE',
      description:
        'Extensive network spanning Lima, Callao, Arequipa, Piura, and remote mining/industrial corridors across Perú.',
    },
  ];

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-10 py-10 space-y-16">
      {/* Header */}
      <div>
        <span className="font-bold text-xs text-[#904d00] uppercase tracking-widest block mb-2">
          LOGISTICS & FLEET UNIT
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#191c1e] tracking-tight mb-4">
          Distribution Services
        </h1>
        <p className="text-base sm:text-lg text-[#564334] max-w-3xl leading-relaxed">
          Precision logistics engineered for industrial demands. From high-capacity fleet management to secure, national-scale delivery routes.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {serviceCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-[#ffffff] p-8 rounded-xl border border-[#ddc1ae]/40 shadow-sm hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#ff8c00]/10 flex items-center justify-center text-[#904d00] mb-6">
                <span className="material-symbols-outlined text-3xl">
                  {card.icon}
                </span>
              </div>
              <h3 className="font-extrabold text-sm text-[#191c1e] tracking-wider uppercase mb-2">
                {card.title}
              </h3>
              <p className="text-xs text-[#564334] leading-relaxed">
                {card.description}
              </p>
            </div>
            <button
              onClick={() => onShowToast(`Información detallada para ${card.title}`)}
              className="text-left font-bold text-xs text-[#904d00] uppercase tracking-wider flex items-center gap-1 hover:text-[#ff8c00] cursor-pointer pt-4 border-t border-[#f2f4f6]"
            >
              Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        ))}
      </div>

      {/* Form + Interactive Map Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Request Distribution Form */}
        <div className="lg:col-span-5 bg-[#ffffff] p-8 rounded-xl border border-[#ddc1ae]/40 shadow-md space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#191c1e] mb-1">
              Initialize Logistics Request
            </h2>
            <p className="text-xs text-[#564334]">
              Schedule custom fleet dispatch or request bulk chemical transport routing.
            </p>
          </div>

          {submittedTracking ? (
            <div className="bg-[#ff8c00]/10 border border-[#ff8c00]/30 p-6 rounded-lg text-center space-y-4">
              <span className="material-symbols-outlined text-5xl text-[#904d00]">
                task_alt
              </span>
              <h3 className="font-bold text-lg text-[#191c1e]">
                Solicitud de Distribución Confirmada
              </h3>
              <p className="text-xs text-[#564334]">
                Su orden ha sido ingresada al manifiesto de carga del centro logístico {formData.originHub}.
              </p>
              <div className="bg-white p-3 rounded border border-[#ddc1ae] font-mono text-sm font-bold text-[#904d00]">
                Código: {submittedTracking}
              </div>
              <button
                onClick={() => setSubmittedTracking(null)}
                className="w-full py-2.5 bg-[#191c1e] text-white font-bold text-xs uppercase tracking-wider rounded"
              >
                Nueva Solicitud
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                  Empresa / Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Industrias Zavala SAC"
                  value={formData.companyName}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                  Correo de Contacto *
                </label>
                <input
                  type="email"
                  required
                  placeholder="logistica@empresa.com"
                  value={formData.contactEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, contactEmail: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                    Hub Origen
                  </label>
                  <select
                    value={formData.originHub}
                    onChange={(e) =>
                      setFormData({ ...formData, originHub: e.target.value })
                    }
                    className="w-full px-3 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                  >
                    <option value="Lima Central">Lima Central (Alpha)</option>
                    <option value="Callao Port">Callao Maritime Port</option>
                    <option value="Arequipa Unit">Arequipa Southern</option>
                    <option value="Piura Express">Piura Northern Express</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                    Zona Destino
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Zona Industrial Callao"
                    value={formData.destinationZone}
                    onChange={(e) =>
                      setFormData({ ...formData, destinationZone: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                  Especifiaciones de Carga
                </label>
                <textarea
                  rows={3}
                  placeholder="Ej. 10 Cilindros de 55 Galones, Desengrasante Cítrico, Manejo Especial HazMat."
                  value={formData.cargoSpecifications}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cargoSpecifications: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#ff8c00] hover:bg-[#904d00] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">
                  local_shipping
                </span>
                Initialize Request
              </button>
            </form>
          )}
        </div>

        {/* Interactive Map & Fleet Tracking Hub */}
        <div className="lg:col-span-7 bg-[#2d3133] rounded-xl overflow-hidden border border-[#ddc1ae]/30 shadow-xl flex flex-col justify-between relative min-h-[480px]">
          {/* Map Header Controls */}
          <div className="p-6 bg-[#191c1e]/80 backdrop-blur-md flex flex-wrap items-center justify-between gap-4 z-20 border-b border-white/10">
            <div>
              <span className="text-[10px] font-bold text-[#ffb77d] uppercase tracking-widest block">
                FLEET DISPATCH MONITOR
              </span>
              <h3 className="text-lg font-bold text-white">
                Live Regional Hub Status
              </h3>
            </div>

            {/* Hub Switcher Pills */}
            <div className="flex flex-wrap gap-2">
              {DISTRIBUTION_HUBS.map((hub) => (
                <button
                  key={hub.id}
                  onClick={() => setSelectedHub(hub)}
                  className={`px-3 py-1.5 rounded text-xs font-bold uppercase transition-colors cursor-pointer ${
                    selectedHub.id === hub.id
                      ? 'bg-[#ff8c00] text-white'
                      : 'bg-white/10 text-[#e0e3e5] hover:bg-white/20'
                  }`}
                >
                  {hub.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Map Image Stage */}
          <div
            className="relative flex-grow bg-cover bg-center min-h-[320px] transition-all duration-700"
            style={{ backgroundImage: `url('${selectedHub.mapImage}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#191c1e] via-transparent to-black/30"></div>

            {/* Simulated Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff8c00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-[#ff8c00] border-2 border-white"></span>
              </span>
              <span className="mt-2 bg-[#191c1e]/90 text-white font-mono text-xs font-bold px-3 py-1 rounded shadow-lg border border-white/20">
                {selectedHub.name}
              </span>
            </div>
          </div>

          {/* Map Footer Information Card */}
          <div className="p-6 bg-[#191c1e] z-20 border-t border-white/10 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-bold text-sm">{selectedHub.name}</span>
              </div>
              <p className="text-xs text-[#e0e3e5] max-w-md">
                {selectedHub.description}
              </p>
            </div>

            <div className="bg-white/10 px-4 py-2 rounded text-right flex-shrink-0">
              <span className="text-[10px] text-[#ffb77d] uppercase font-bold block">
                Active Fleet
              </span>
              <span className="text-xl font-extrabold text-white">
                {selectedHub.activeUnits} Units Deployed
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
