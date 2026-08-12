import React, { useState, useMemo } from 'react';
import { Product } from '../types';

interface ProductsSectionProps {
  products: Product[];
  onAddToQuote: (product: Product) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  products,
  onAddToQuote,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  const categories = ['Degreasers', 'Floor Care', 'Sanitizers', 'Vehicle Wash', 'Specialty Cleaners'];
  const sizes = ['1 Gallon', '5 Gallon Pail', '55 Gallon Drum', '275 Gallon Tote'];

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(p.category);

      const matchesSize =
        selectedSizes.length === 0 || selectedSizes.includes(p.size);

      const matchesStock = !inStockOnly || p.stockStatus === 'In Stock';

      return matchesSearch && matchesCategory && matchesSize && matchesStock;
    });
  }, [products, searchTerm, selectedCategories, selectedSizes, inStockOnly]);

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-10 py-10">
      {/* Page Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 bg-[#ff8c00]/10 px-3 py-1 rounded-full text-[#904d00] font-bold text-xs uppercase tracking-wider mb-3">
          <span className="w-2 h-2 rounded-full bg-[#ff8c00] animate-ping"></span>
          Live Inventory Active
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#191c1e] tracking-tight mb-3">
          Industrial Catalog
        </h1>
        <p className="text-base sm:text-lg text-[#564334] max-w-2xl">
          High-performance cleaning solutions engineered for industrial and commercial applications. Select products to build your customized bulk RFQ.
        </p>
      </div>

      {/* Main Grid: Sidebar Filters + Products List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 bg-[#ffffff] p-6 rounded-xl border border-[#ddc1ae]/40 shadow-sm h-fit space-y-8">
          {/* Search Bar */}
          <div>
            <label className="font-bold text-xs text-[#191c1e] uppercase tracking-wider block mb-2">
              Search Catalog
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search SKU or product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#f2f4f6] border border-[#ddc1ae]/50 rounded text-sm text-[#191c1e] focus:outline-none focus:border-[#ff8c00]"
              />
              <span className="material-symbols-outlined absolute left-3 top-2.5 text-xl text-[#564334]">
                search
              </span>
            </div>
          </div>

          {/* Categories Filter */}
          <div>
            <h3 className="font-bold text-xs text-[#191c1e] uppercase tracking-wider mb-3 pb-2 border-b border-[#eceef0]">
              Categories
            </h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-3 text-sm text-[#564334] cursor-pointer hover:text-[#191c1e]"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="w-4 h-4 rounded text-[#ff8c00] focus:ring-[#ff8c00] border-[#ddc1ae]"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div>
            <h3 className="font-bold text-xs text-[#191c1e] uppercase tracking-wider mb-3 pb-2 border-b border-[#eceef0]">
              Container Size
            </h3>
            <div className="space-y-2">
              {sizes.map((sz) => (
                <label
                  key={sz}
                  className="flex items-center gap-3 text-sm text-[#564334] cursor-pointer hover:text-[#191c1e]"
                >
                  <input
                    type="checkbox"
                    checked={selectedSizes.includes(sz)}
                    onChange={() => toggleSize(sz)}
                    className="w-4 h-4 rounded text-[#ff8c00] focus:ring-[#ff8c00] border-[#ddc1ae]"
                  />
                  <span>{sz}</span>
                </label>
              ))}
            </div>
          </div>

          {/* In Stock Only Switch */}
          <div className="pt-2 border-t border-[#eceef0]">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-bold text-xs text-[#191c1e] uppercase tracking-wider">
                In Stock Only
              </span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-5 h-5 text-[#ff8c00] rounded border-[#ddc1ae] focus:ring-[#ff8c00]"
              />
            </label>
          </div>

          {/* Reset Filters button */}
          {(selectedCategories.length > 0 ||
            selectedSizes.length > 0 ||
            inStockOnly ||
            searchTerm !== '') && (
            <button
              onClick={() => {
                setSelectedCategories([]);
                setSelectedSizes([]);
                setInStockOnly(false);
                setSearchTerm('');
              }}
              className="w-full py-2 bg-[#eceef0] hover:bg-[#e0e3e5] text-[#564334] font-bold text-xs uppercase tracking-wider rounded transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {/* Active Filter summary */}
          <div className="flex justify-between items-center mb-6 text-sm text-[#564334]">
            <p>
              Showing <span className="font-bold text-[#191c1e]">{filteredProducts.length}</span> products
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-[#ffffff] p-12 text-center rounded-xl border border-[#ddc1ae]/40">
              <span className="material-symbols-outlined text-6xl text-[#904d00]/40 mb-4">
                inventory_2
              </span>
              <h3 className="text-xl font-bold text-[#191c1e] mb-2">No products match your criteria</h3>
              <p className="text-sm text-[#564334] mb-6">
                Try clearing filters or searching for another term.
              </p>
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedSizes([]);
                  setInStockOnly(false);
                  setSearchTerm('');
                }}
                className="px-6 py-2.5 bg-[#ff8c00] text-white font-bold text-xs uppercase tracking-wider rounded"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
              {filteredProducts.map((p) => {
                const isFav = !!favorites[p.id];
                return (
                  <div
                    key={p.id}
                    onClick={() => setDetailProduct(p)}
                    className="group bg-[#ffffff] rounded-xl overflow-hidden border border-[#ddc1ae]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                  >
                    {/* Image Header */}
                    <div className="relative h-56 bg-[#f2f4f6] overflow-hidden flex items-center justify-center p-4">
                      <img
                        alt={p.imageAlt}
                        src={p.image}
                        className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      {/* Heart Favorite */}
                      <button
                        onClick={(e) => toggleFavorite(p.id, e)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white text-[#564334] shadow-sm transition-colors cursor-pointer"
                        title="Add to Favorites"
                      >
                        <span
                          className={`material-symbols-outlined text-xl ${
                            isFav ? 'filled text-[#ff8c00]' : ''
                          }`}
                        >
                          favorite
                        </span>
                      </button>

                      {/* Stock Tag */}
                      <span
                        className={`absolute bottom-3 left-3 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                          p.stockStatus === 'In Stock'
                            ? 'bg-[#191c1e] text-white'
                            : 'bg-[#ff8c00] text-white'
                        }`}
                      >
                        {p.stockStatus}
                      </span>
                    </div>

                    {/* Content Details */}
                    <div className="p-6 flex flex-col flex-grow justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-mono text-xs font-bold text-[#904d00] tracking-wider">
                            SKU: {p.sku}
                          </span>
                          <span className="text-xs text-[#564334] font-semibold">
                            {p.size}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg text-[#191c1e] mb-2 group-hover:text-[#904d00] transition-colors leading-snug">
                          {p.name}
                        </h3>
                        <p className="text-xs text-[#564334] line-clamp-2 mb-4 leading-relaxed">
                          {p.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#f2f4f6] flex items-center justify-between mt-2">
                        <div>
                          <span className="text-[10px] text-[#564334] uppercase font-bold block">
                            Est. Unit Price
                          </span>
                          <span className="text-xl font-extrabold text-[#191c1e]">
                            ${p.price.toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToQuote(p);
                          }}
                          className="px-4 py-2 bg-[#ff8c00] hover:bg-[#904d00] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-base">
                            add_shopping_cart
                          </span>
                          Cotizar
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Product Detail Modal */}
      {detailProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-[#ffffff] rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-[#ddc1ae]/50 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setDetailProduct(null)}
              className="absolute top-4 right-4 p-2 text-[#564334] hover:text-[#191c1e] rounded-full hover:bg-[#eceef0] cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="bg-[#f2f4f6] p-6 rounded-xl flex items-center justify-center">
                <img
                  alt={detailProduct.imageAlt}
                  src={detailProduct.image}
                  className="max-h-64 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4">
                <span className="font-mono text-xs font-bold text-[#904d00]">
                  SKU: {detailProduct.sku}
                </span>
                <h2 className="text-2xl font-bold text-[#191c1e] leading-tight">
                  {detailProduct.name}
                </h2>
                <div className="flex items-center gap-3">
                  <span className="bg-[#eceef0] px-3 py-1 rounded text-xs font-bold text-[#191c1e]">
                    {detailProduct.size}
                  </span>
                  <span className="bg-[#ff8c00]/10 text-[#904d00] px-3 py-1 rounded text-xs font-bold">
                    {detailProduct.stockStatus}
                  </span>
                </div>
                <p className="text-sm text-[#564334] leading-relaxed">
                  {detailProduct.description}
                </p>

                <div className="pt-4 border-t border-[#f2f4f6] flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#564334] block font-bold">
                      Precio Unitario
                    </span>
                    <span className="text-2xl font-extrabold text-[#191c1e]">
                      ${detailProduct.price.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      onAddToQuote(detailProduct);
                      setDetailProduct(null);
                    }}
                    className="px-6 py-3 bg-[#ff8c00] hover:bg-[#904d00] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">
                      add_shopping_cart
                    </span>
                    Añadir a Cotización
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
