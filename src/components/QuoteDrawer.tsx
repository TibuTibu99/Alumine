import React, { useState } from 'react';
import { QuoteItem } from '../types';

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: QuoteItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearQuote: () => void;
  onShowToast: (msg: string) => void;
}

export const QuoteDrawer: React.FC<QuoteDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearQuote,
  onShowToast,
}) => {
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [taxId, setTaxId] = useState('');
  const [rfqSubmitted, setRfqSubmitted] = useState<string | null>(null);

  if (!isOpen) return null;

  const rawSubtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Volume discount calculation
  let discountRate = 0;
  if (rawSubtotal >= 3000) discountRate = 0.15;
  else if (rawSubtotal >= 1500) discountRate = 0.10;
  else if (rawSubtotal >= 500) discountRate = 0.05;

  const discountAmount = rawSubtotal * discountRate;
  const estimatedTotal = rawSubtotal - discountAmount;

  const handleSendRFQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      onShowToast('Añada al menos un producto a la cotización');
      return;
    }
    const code = `RFQ-ZAV-${Math.floor(100000 + Math.random() * 900000)}`;
    setRfqSubmitted(code);
    onShowToast(`Cotización despachada exitosamente. Código: ${code}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#ffffff] border-l border-[#ddc1ae]/40 shadow-2xl flex flex-col justify-between">
          {/* Drawer Header */}
          <div className="p-6 bg-[#eceef0] border-b border-[#ddc1ae]/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-2xl text-[#904d00]">
                request_quote
              </span>
              <div>
                <h2 className="font-extrabold text-lg text-[#191c1e]">
                  Solicitud de Cotización
                </h2>
                <p className="text-xs text-[#564334]">
                  {items.length} ítems en el carrito B2B
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#e0e3e5] text-[#191c1e] cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {rfqSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <span className="material-symbols-outlined text-6xl text-[#904d00]">
                  verified
                </span>
                <h3 className="font-extrabold text-xl text-[#191c1e]">
                  Cotización Registrada
                </h3>
                <p className="text-xs text-[#564334]">
                  Hemos generado su manifiesto de compra preliminar con descuentos aplicados.
                </p>
                <div className="bg-[#f2f4f6] p-4 rounded border border-[#ddc1ae] font-mono text-sm font-bold text-[#904d00]">
                  Manifiesto: {rfqSubmitted}
                </div>
                <button
                  onClick={() => {
                    setRfqSubmitted(null);
                    onClearQuote();
                    onClose();
                  }}
                  className="w-full py-3 bg-[#ff8c00] text-white font-bold text-xs uppercase tracking-wider rounded"
                >
                  Finalizar
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <span className="material-symbols-outlined text-6xl text-[#564334]/30">
                  shopping_cart
                </span>
                <p className="text-base font-bold text-[#191c1e]">
                  Su carrito de cotización está vacío
                </p>
                <p className="text-xs text-[#564334] max-w-xs mx-auto">
                  Navegue por el catálogo industrial y añada productos para calcular descuentos por volumen.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-[#f2f4f6] border border-[#ddc1ae]/30"
                  >
                    <img
                      alt={product.name}
                      src={product.image}
                      className="w-14 h-14 object-contain rounded bg-white p-1"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-[#191c1e] truncate">
                        {product.name}
                      </h4>
                      <p className="text-[10px] text-[#564334] font-mono">
                        SKU: {product.sku} | {product.size}
                      </p>
                      <p className="text-xs font-bold text-[#904d00] mt-1">
                        ${product.price.toFixed(2)} c/u
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center border border-[#ddc1ae] rounded bg-white">
                        <button
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          className="px-2 py-0.5 text-xs font-bold hover:bg-[#eceef0]"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-xs font-bold">
                          {quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="px-2 py-0.5 text-xs font-bold hover:bg-[#eceef0]"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="text-[10px] text-red-600 hover:underline"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* RFQ Customer Details Form */}
            {items.length > 0 && !rfqSubmitted && (
              <form onSubmit={handleSendRFQ} className="pt-6 border-t border-[#eceef0] space-y-3">
                <h3 className="font-bold text-xs text-[#191c1e] uppercase tracking-wider mb-2">
                  Datos de la Empresa Solicante
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Razón Social / Empresa *"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-xs focus:outline-none focus:border-[#ff8c00]"
                />
                <input
                  type="text"
                  placeholder="RUC (11 dígitos)"
                  value={taxId}
                  onChange={(e) => setTaxId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-xs focus:outline-none focus:border-[#ff8c00]"
                />
                <input
                  type="email"
                  required
                  placeholder="Correo de contacto *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-xs focus:outline-none focus:border-[#ff8c00]"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#ff8c00] hover:bg-[#904d00] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-md mt-4 cursor-pointer"
                >
                  Procesar Cotización B2B
                </button>
              </form>
            )}
          </div>

          {/* Drawer Footer Summary */}
          {items.length > 0 && !rfqSubmitted && (
            <div className="p-6 bg-[#eceef0] border-t border-[#ddc1ae]/40 space-y-2 text-xs">
              <div className="flex justify-between text-[#564334]">
                <span>Subtotal Bruto</span>
                <span className="font-mono font-bold">${rawSubtotal.toFixed(2)}</span>
              </div>
              {discountRate > 0 && (
                <div className="flex justify-between text-[#904d00] font-bold">
                  <span>Descuento Volumen ({(discountRate * 100).toFixed(0)}%)</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-[#191c1e] pt-2 border-t border-[#ddc1ae]/40">
                <span>Estimado Total</span>
                <span className="font-mono text-base text-[#ff8c00]">
                  ${estimatedTotal.toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
