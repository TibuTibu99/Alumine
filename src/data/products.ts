import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    sku: 'IND-DG-005',
    name: 'Heavy Duty Citrus Degreaser',
    category: 'Degreasers',
    size: '5 Gallon Pail',
    price: 85.00,
    stockStatus: 'In Stock',
    stockCapacityPercent: 92,
    description: 'Formulated for rapid removal of grease, oil, and grime from concrete and machinery. Biodegradable citrus extract formulation.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3elR_pqnelp0qmGPSsMiAoWJIsxo0v3w5pcZJl4m-0OV8JjqWYUJu0xuG-Sz_koOST69joevznEmXs5pZLnpu68sCH7nIwsH2XaVR-JazJKzAUXZtNi9UByYhuLaCnqoxbbj6okKS7Fs9jIXegsHDBQ3dzs6vGwgN6-g2irdR--ByxyRqKGD7hk77Q4zeDceJJCDj_KObDSVss0ZTDBpJHXcraewTafk9dluk2Zb3xqcPjNjbaDAY',
    imageAlt: '5-gallon bright orange pail of industrial degreaser on warehouse floor',
    featured: true
  },
  {
    id: 'prod-2',
    sku: 'FLC-ALK-055',
    name: 'Alkaline Floor Cleaner Concentrate',
    category: 'Floor Care',
    size: '55 Gallon Drum',
    price: 420.00,
    stockStatus: 'In Stock',
    stockCapacityPercent: 88,
    description: 'High-pH concentrate for auto-scrubbers. Cuts through tire marks, heavy oils, and industrial soil on epoxy and concrete floors.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHcPzfzqiUQqkB7DaxHjWKXCQZ-coIiVXTsFpYaay_EkfMt7eggu8AmrlgMDV8GmzKZAzYlCNhr6M4f1hQJozkjtzzIBDqvm2g3vSFZ_YGsJoYG_UblboPKrUVesnNIZmzVoICysVNyRrBcpPoqE9M3tp3K5O47VvvzyzUfhP38Fgc8QKYxUmvhHPacOh9ktaIentYMmjusyL_NPzziCO6R5Ti31XWjoFTm8eSYbZOEDGl4UeliRio',
    imageAlt: 'Blue 55-gallon industrial drum of alkaline floor cleaner concentrate',
    featured: true
  },
  {
    id: 'prod-3',
    sku: 'IND-SOL-275',
    name: 'Solvent-Based Parts Washer Fluid',
    category: 'Specialty Cleaners',
    size: '275 Gallon Tote',
    price: 1850.00,
    stockStatus: 'Low Stock',
    stockCapacityPercent: 35,
    description: 'Fast-evaporating solvent for mechanical parts cleaning stations. Leaves zero oil residue and protects metal components against flash rusting.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3PkM-fpWDuvbpD47X-HKDJLyE6_1r5P3NVzGU99X3eeC_dyF8u9FHcwDayPft_2k3a7KxcCusGBq_dY6xMQpIunH18UBgYuLp5svyIzP2fDzZTxJxCoxXMSQYVK1Lno4M8VTP_E0ULlAnONozCGleb3HtPPllbpPN4TIDs7LcFjJ1aEvqrJBo9c4qALszGucWAV58AwaVkyEt68BJVlYu3GuvXLL2XndQMKrhai9RlqiuwOBkpuh1',
    imageAlt: '275-gallon IBC tote filled with solvent-based washer fluid',
    featured: true
  },
  {
    id: 'prod-4',
    sku: 'FLC-CNC-001',
    name: 'Concrete Prep & Etch Solution',
    category: 'Floor Care',
    size: '1 Gallon',
    price: 115.00,
    stockStatus: 'In Stock',
    stockCapacityPercent: 78,
    description: 'Dual-action industrial cleaner and etcher for unsealed concrete. Prepares porous industrial floors for high-durability epoxy coating.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAicvwQ4FmHiOZ6LIeTzgcB9AEqTxB3Nu1aGTNWjVx-8hi_m6eoSnnsJtoOjtOrdpCz5urguiQocqO5l6x3chDwgMrx95jUn85TnJQ8telXPwQvvZJZhyOmkH_WrKOt8YX44I2baQuD6BIrm_yy3JTz1I0COXZ6FH66-DDSHAKrHExpW6BO81XRp1k3az_UcZdQaCDi7l65PKwAqOxjB-dNKI2Dzod2Q2ZbLns2fIh_c6Pic5GzpgEH',
    imageAlt: 'Case of 1-gallon jugs of green concrete prep solution',
    featured: true
  },
  {
    id: 'prod-5',
    sku: 'SAN-QAT-055',
    name: 'Quaternary Disinfectant Sanitizer Pro',
    category: 'Sanitizers',
    size: '55 Gallon Drum',
    price: 360.00,
    stockStatus: 'In Stock',
    stockCapacityPercent: 85,
    description: 'Hospital-grade quaternary ammonium sanitizer for food processing units, health facilities, and industrial cafeterias.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHcPzfzqiUQqkB7DaxHjWKXCQZ-coIiVXTsFpYaay_EkfMt7eggu8AmrlgMDV8GmzKZAzYlCNhr6M4f1hQJozkjtzzIBDqvm2g3vSFZ_YGsJoYG_UblboPKrUVesnNIZmzVoICysVNyRrBcpPoqE9M3tp3K5O47VvvzyzUfhP38Fgc8QKYxUmvhHPacOh9ktaIentYMmjusyL_NPzziCO6R5Ti31XWjoFTm8eSYbZOEDGl4UeliRio',
    imageAlt: 'Sanitizer drum for industrial facilities'
  },
  {
    id: 'prod-6',
    sku: 'VEH-WSH-005',
    name: 'Fleet Wash High-Foam Shampoo',
    category: 'Vehicle Wash',
    size: '5 Gallon Pail',
    price: 98.00,
    stockStatus: 'In Stock',
    stockCapacityPercent: 90,
    description: 'Concentrated high-foaming vehicle shampoo engineered for commercial trucks, trailers, and logistics fleets. Neutral pH preserves paint.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3elR_pqnelp0qmGPSsMiAoWJIsxo0v3w5pcZJl4m-0OV8JjqWYUJu0xuG-Sz_koOST69joevznEmXs5pZLnpu68sCH7nIwsH2XaVR-JazJKzAUXZtNi9UByYhuLaCnqoxbbj6okKS7Fs9jIXegsHDBQ3dzs6vGwgN6-g2irdR--ByxyRqKGD7hk77Q4zeDceJJCDj_KObDSVss0ZTDBpJHXcraewTafk9dluk2Zb3xqcPjNjbaDAY',
    imageAlt: '5-gallon pail fleet shampoo'
  }
];
