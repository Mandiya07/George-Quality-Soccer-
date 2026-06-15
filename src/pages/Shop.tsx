import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';

export default function Shop() {
  const products = [
    { id: 1, name: 'Official Match Jersey - Home', price: 'E 450', category: 'Kits', image: 'https://images.unsplash.com/photo-1580087433295-ab2600c1030e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 2, name: 'Training Tracksuit', price: 'E 650', category: 'Apparel', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 3, name: 'GQS Training Ball (Size 5)', price: 'E 350', category: 'Equipment', image: 'https://images.unsplash.com/photo-1614632537190-23e4146777db?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 4, name: 'Academy Polo Shirt', price: 'E 250', category: 'Apparel', image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 5, name: 'GQS Snapback Cap', price: 'E 150', category: 'Accessories', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 6, name: 'Water Bottle & Gym Bag Set', price: 'E 200', category: 'Accessories', image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
  ];

  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold font-heading mb-2">Academy Shop</h1>
            <p className="text-gray-300">Official George Quality Soccer merchandise and academy equipment.</p>
          </div>
          <button className="bg-white text-gqs-blue px-6 py-3 rounded-lg font-bold flex items-center gap-3 hover:bg-gray-100 transition-colors">
            <ShoppingCart size={20} />
            View Cart ({cartCount})
          </button>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex gap-4 mb-10 overflow-x-auto pb-4 hide-scrollbar">
            <button className="bg-gqs-blue text-white px-6 py-2 rounded-sm font-medium whitespace-nowrap">All Items</button>
            <button className="bg-white text-gray-600 border border-gray-200 px-6 py-2 rounded-sm font-medium hover:bg-gray-50 whitespace-nowrap">Kits</button>
            <button className="bg-white text-gray-600 border border-gray-200 px-6 py-2 rounded-sm font-medium hover:bg-gray-50 whitespace-nowrap">Apparel</button>
            <button className="bg-white text-gray-600 border border-gray-200 px-6 py-2 rounded-sm font-medium hover:bg-gray-50 whitespace-nowrap">Equipment</button>
            <button className="bg-white text-gray-600 border border-gray-200 px-6 py-2 rounded-sm font-medium hover:bg-gray-50 whitespace-nowrap">Accessories</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow group">
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 Mix-blend-multiply" />
                  <div className="absolute top-2 left-2 bg-gqs-gold text-gqs-black text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">
                    {product.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gqs-blue mb-1 truncate">{product.name}</h3>
                  <div className="font-bold text-lg mb-4">{product.price}</div>
                  <button 
                    onClick={() => setCartCount(c => c + 1)}
                    className="w-full py-2 bg-gray-50 border border-gray-200 text-gqs-blue font-semibold rounded hover:bg-gqs-blue hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={16} /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
