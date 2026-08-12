import React, { useState } from 'react';
import { NavigationPage, Product, QuoteItem } from './types';
import { INITIAL_PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeSection } from './components/HomeSection';
import { ProductsSection } from './components/ProductsSection';
import { DistributionSection } from './components/DistributionSection';
import { ContactSection } from './components/ContactSection';
import { QuoteDrawer } from './components/QuoteDrawer';
import { ManagerModal } from './components/ManagerModal';
import { Toast } from './components/Toast';

export function App() {
  const [currentPage, setCurrentPage] = useState<NavigationPage>('home');
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [quoteBasket, setQuoteBasket] = useState<QuoteItem[]>([]);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [managerModalOpen, setManagerModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleAddToQuote = (product: Product) => {
    setQuoteBasket((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`"${product.name}" añadido a la cotización`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setQuoteBasket((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as QuoteItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setQuoteBasket((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Producto eliminado del carrito');
  };

  const handleClearQuote = () => {
    setQuoteBasket([]);
  };

  const totalQuoteQuantity = quoteBasket.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fb] text-[#191c1e] font-['Inter',sans-serif]">
      {/* Header */}
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        quoteCount={totalQuoteQuantity}
        onOpenQuoteDrawer={() => setQuoteDrawerOpen(true)}
        onOpenManagerModal={() => setManagerModalOpen(true)}
      />

      {/* Main Page Body */}
      <main className="flex-grow pt-20">
        {currentPage === 'home' && (
          <HomeSection
            onNavigate={setCurrentPage}
            onOpenQuoteDrawer={() => setQuoteDrawerOpen(true)}
          />
        )}

        {currentPage === 'products' && (
          <ProductsSection
            products={products}
            onAddToQuote={handleAddToQuote}
          />
        )}

        {currentPage === 'distribution' && (
          <DistributionSection onShowToast={showToast} />
        )}

        {currentPage === 'contact' && (
          <ContactSection onShowToast={showToast} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={setCurrentPage} />

      {/* Slide-over Drawers & Modals */}
      <QuoteDrawer
        isOpen={quoteDrawerOpen}
        onClose={() => setQuoteDrawerOpen(false)}
        items={quoteBasket}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearQuote={handleClearQuote}
        onShowToast={showToast}
      />

      <ManagerModal
        isOpen={managerModalOpen}
        onClose={() => setManagerModalOpen(false)}
        showToast={showToast}
        onShowToast={showToast}
      />

      {/* Global Toast */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}

export default App;
