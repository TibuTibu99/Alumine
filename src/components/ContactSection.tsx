import React, { useState } from 'react';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  onShowToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    company: '',
    phone: '',
    subject: 'quote',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    onShowToast(`${label} copiado al portapapeles`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.message) {
      onShowToast('Por favor ingrese su nombre y mensaje');
      return;
    }
    setFormSubmitted(true);
    onShowToast('Mensaje despachado correctamente. Un gestor lo contactará pronto.');
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-10 py-10 space-y-16">
      {/* Header */}
      <div>
        <span className="font-bold text-xs text-[#904d00] uppercase tracking-widest block mb-2">
          DIRECT SUPPLY COMMUNICATION
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#191c1e] tracking-tight mb-4">
          Connect with Logistics Specialists
        </h1>
        <p className="text-base sm:text-lg text-[#564334] max-w-3xl leading-relaxed">
          Streamline your procurement process. Connect with our dedicated logistics and distribution specialists for immediate assistance and strategic partnerships.
        </p>
      </div>

      {/* Quick Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* WhatsApp Card */}
        <div className="bg-[#ffffff] p-6 rounded-xl border border-[#ddc1ae]/40 shadow-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-2xl">chat</span>
            </div>
            <div>
              <p className="text-xs text-[#564334] font-bold uppercase tracking-wider">
                Priority WhatsApp Line
              </p>
              <p className="text-lg font-extrabold text-[#191c1e]">
                +51 987 654 321
              </p>
            </div>
          </div>
          <button
            onClick={() => handleCopyText('+51987654321', 'Número WhatsApp')}
            className="px-4 py-2 bg-[#eceef0] hover:bg-[#ff8c00] hover:text-white text-[#191c1e] font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer"
          >
            Copiar
          </button>
        </div>

        {/* Email Card */}
        <div className="bg-[#ffffff] p-6 rounded-xl border border-[#ddc1ae]/40 shadow-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#ff8c00]/10 text-[#904d00] flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-2xl">mail</span>
            </div>
            <div>
              <p className="text-xs text-[#564334] font-bold uppercase tracking-wider">
                Corporate Email
              </p>
              <p className="text-lg font-extrabold text-[#191c1e]">
                ventas@grupozavala.com.pe
              </p>
            </div>
          </div>
          <button
            onClick={() => handleCopyText('ventas@grupozavala.com.pe', 'Correo electrónico')}
            className="px-4 py-2 bg-[#eceef0] hover:bg-[#ff8c00] hover:text-white text-[#191c1e] font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer"
          >
            Copiar
          </button>
        </div>
      </div>

      {/* Main Grid: Form + Location Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form Column */}
        <div className="lg:col-span-7 bg-[#ffffff] p-8 rounded-xl border border-[#ddc1ae]/40 shadow-md space-y-6">
          <div>
            <span className="text-[10px] font-bold text-[#ff8c00] uppercase tracking-widest block mb-1">
              INQUIRIES
            </span>
            <h2 className="text-2xl font-extrabold text-[#191c1e] mb-2">
              Submit a Request
            </h2>
            <p className="text-xs text-[#564334] leading-relaxed">
              Provide details about your operational requirements, and a dedicated account manager will respond within 24 hours.
            </p>
          </div>

          {formSubmitted ? (
            <div className="bg-[#ff8c00]/10 border border-[#ff8c00]/30 p-8 rounded-lg text-center space-y-4">
              <span className="material-symbols-outlined text-5xl text-[#904d00]">
                mark_email_read
              </span>
              <h3 className="font-bold text-xl text-[#191c1e]">
                Mensaje Recibido
              </h3>
              <p className="text-sm text-[#564334]">
                Gracias por comunicarse con Grupo Zavala SAC. Un especialista asignado a su área se pondrá en contacto a la brevedad.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="px-6 py-2.5 bg-[#191c1e] text-white font-bold text-xs uppercase tracking-wider rounded cursor-pointer"
              >
                Enviar Otro Mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                    Nombres y Apellidos *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Roberto Zavala"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                    Empresa / Institución
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Minera del Sur SAC"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                    Teléfono de Contacto
                  </label>
                  <input
                    type="tel"
                    placeholder="+51 987 654 321"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                    Asunto
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subject: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                  >
                    <option value="quote">Request a Quote / Cotización</option>
                    <option value="support">Order Support / Soporte</option>
                    <option value="partnership">Vendor Partnership / Alianzas</option>
                    <option value="other">Other Inquiry / Otro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-1">
                  Mensaje o Requerimiento *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describa el requerimiento de insumos de limpieza o contrato de distribución..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm focus:outline-none focus:border-[#ff8c00]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#ff8c00] hover:bg-[#904d00] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">
                  send
                </span>
                Dispatch Request
              </button>
            </form>
          )}
        </div>

        {/* Location & Operating Hours */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Headquarters Card */}
          <div className="bg-[#ffffff] p-6 rounded-xl border border-[#ddc1ae]/40 shadow-sm space-y-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-2xl text-[#904d00]">
                location_on
              </span>
              <div>
                <h3 className="font-extrabold text-base text-[#191c1e]">
                  Main Headquarters
                </h3>
                <p className="text-sm text-[#564334] mt-1">
                  Av. Industrial 1234, Zona Franca, Lima 15001, Perú
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#f2f4f6] grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-bold text-[#191c1e] block uppercase">
                  Operations Desk
                </span>
                <span className="text-[#564334]">Mon - Fri: 08:00 - 18:00</span>
                <span className="text-[#564334] block">Sat: 08:00 - 13:00</span>
              </div>
              <div>
                <span className="font-bold text-[#191c1e] block uppercase">
                  Dispatch Yard
                </span>
                <span className="text-[#904d00] font-bold">24/7 Processing</span>
                <span className="text-[#564334] block">ISO 9001 Facility</span>
              </div>
            </div>
          </div>

          {/* Map Preview Container */}
          <div
            className="w-full h-64 rounded-xl overflow-hidden bg-cover bg-center border border-[#ddc1ae]/40 relative shadow-md flex items-end p-6"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBwVGvzg1XPYlHEkttsmxoPwylLLfobza5tLLa9IPW_yzmdHgX69mKGPJWOe6RGelRfdk1qkq7zKhj-bcIy5kMiUMokqr4CsY_ox5TPHw22A8VVHndsa7dmpPDdFgZvwI-XUAnepkPCMe67pdV1YClJ-MKvKEDeVDeae_SHhZveXwEVIfcKMlGVcQB8sMzgZM3miYQtcYbOblIqbElHqfe8Jo57F3kwCoFwI7SQ4GzojoiNiUVX3RBt')`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#191c1e]/90 via-[#191c1e]/30 to-transparent"></div>
            <div className="relative z-10 text-white">
              <span className="bg-[#ff8c00] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-1 inline-block">
                Logistics Hub Alpha
              </span>
              <p className="text-xs text-[#e0e3e5] leading-snug">
                Primary distribution center for national freight routing and industrial container storage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
