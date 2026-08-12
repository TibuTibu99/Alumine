import { DistributionHub } from '../types';

export const DISTRIBUTION_HUBS: DistributionHub[] = [
  {
    id: 'hub-lima',
    name: 'Lima Routing Hub (Alpha)',
    location: 'Av. Industrial 1234, Zona Franca, Lima 15001, Perú',
    activeUnits: 42,
    status: 'Active',
    description: 'Primary distribution center for national freight routing and high-capacity dispatch.',
    coordinates: { lat: -12.046374, lng: -77.042793 },
    mapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_rQRdEv04DGwy8tiLtBRIssgycaMpyXCRx-Nz_t8RuEFqfdnjxa6mMQgCU_ANmHpyBRkEFi2mlkhIKJHucVMETmgzRGe8pDWsuEVHk5GTFo2EYcD1YHGTSyHG7k1Y9tnHyGSiC-1pxlDhYnePuj5rc5-I66w2jnf6DRq_4xFkuARYDSuCYwXsoftF2zFrdT1KnvgzUIEvVyKMLP9zbSdwQJec3d-r5miQRiAQ8HsbzgSLfFxe1X_s'
  },
  {
    id: 'hub-callao',
    name: 'Callao Maritime Hub',
    location: 'Av. Néstor Gambetta Km 5.5, Callao, Perú',
    activeUnits: 28,
    status: 'Active',
    description: 'Specialized port logistics center handling hazardous container shipments and chemical totes.',
    coordinates: { lat: -12.0565, lng: -77.1181 },
    mapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwVGvzg1XPYlHEkttsmxoPwylLLfobza5tLLa9IPW_yzmdHgX69mKGPJWOe6RGelRfdk1qkq7zKhj-bcIy5kMiUMokqr4CsY_ox5TPHw22A8VVHndsa7dmpPDdFgZvwI-XUAnepkPCMe67pdV1YClJ-MKvKEDeVDeae_SHhZveXwEVIfcKMlGVcQB8sMzgZM3miYQtcYbOblIqbElHqfe8Jo57F3kwCoFwI7SQ4GzojoiNiUVX3RBt'
  },
  {
    id: 'hub-arequipa',
    name: 'Arequipa Southern Operations',
    location: 'Parque Industrial Mz. G Lt. 12, Arequipa, Perú',
    activeUnits: 18,
    status: 'Active',
    description: 'Southern regional fleet deployment for mining sectors and heavy industrial plants.',
    coordinates: { lat: -16.4090, lng: -71.5375 },
    mapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_rQRdEv04DGwy8tiLtBRIssgycaMpyXCRx-Nz_t8RuEFqfdnjxa6mMQgCU_ANmHpyBRkEFi2mlkhIKJHucVMETmgzRGe8pDWsuEVHk5GTFo2EYcD1YHGTSyHG7k1Y9tnHyGSiC-1pxlDhYnePuj5rc5-I66w2jnf6DRq_4xFkuARYDSuCYwXsoftF2zFrdT1KnvgzUIEvVyKMLP9zbSdwQJec3d-r5miQRiAQ8HsbzgSLfFxe1X_s'
  },
  {
    id: 'hub-piura',
    name: 'Piura Northern Express',
    location: 'Zona Industrial II Mz. C Lt. 4, Piura, Perú',
    activeUnits: 15,
    status: 'Active',
    description: 'Northern logistics corridor providing fast 24h delivery across agro-industrial hubs.',
    coordinates: { lat: -5.1945, lng: -80.6328 },
    mapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwVGvzg1XPYlHEkttsmxoPwylLLfobza5tLLa9IPW_yzmdHgX69mKGPJWOe6RGelRfdk1qkq7zKhj-bcIy5kMiUMokqr4CsY_ox5TPHw22A8VVHndsa7dmpPDdFgZvwI-XUAnepkPCMe67pdV1YClJ-MKvKEDeVDeae_SHhZveXwEVIfcKMlGVcQB8sMzgZM3miYQtcYbOblIqbElHqfe8Jo57F3kwCoFwI7SQ4GzojoiNiUVX3RBt'
  }
];
