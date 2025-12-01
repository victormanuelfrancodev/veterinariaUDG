'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import Cart from '@/components/Cart';
import productsData from '@/data/products.json';
import { Product } from '@/types';

const allItems: Product[] = [...productsData.products, ...productsData.services];

export default function Home() {
  const [filter, setFilter] = useState<string>('all');

  const filteredItems = filter === 'all'
    ? allItems
    : allItems.filter(item => item.category === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Productos y Servicios
              </h2>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setFilter('accesorio')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === 'accesorio'
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Accesorios
                </button>
                <button
                  onClick={() => setFilter('alimento')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === 'alimento'
                      ? 'bg-green-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Alimentos
                </button>
                <button
                  onClick={() => setFilter('servicio')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === 'servicio'
                      ? 'bg-orange-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Servicios
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Cart />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
