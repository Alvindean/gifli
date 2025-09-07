'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductGrid } from '@/components/product-grid';
import { ShoppingCart, CartItem } from '@/components/shopping-cart';
import { Product } from '@/components/product-card';

// Mock product data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 4.5,
    reviewCount: 128,
    category: 'Electronics',
    tags: ['wireless', 'bluetooth', 'music', 'premium'],
    inStock: true,
    isNew: true,
    isTrending: true
  },
  {
    id: '2',
    name: 'Artisan Coffee Mug Set',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=400&fit=crop',
    rating: 4.8,
    reviewCount: 89,
    category: 'Home & Kitchen',
    tags: ['coffee', 'ceramic', 'handmade', 'gift-set'],
    inStock: true,
    isTrending: true
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: 4.3,
    reviewCount: 256,
    category: 'Electronics',
    tags: ['fitness', 'smart', 'health', 'waterproof'],
    inStock: true,
    isNew: true
  },
  {
    id: '4',
    name: 'Luxury Scented Candle Collection',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1602874801006-e26d405c9c8e?w=400&h=400&fit=crop',
    rating: 4.7,
    reviewCount: 167,
    category: 'Home & Decor',
    tags: ['candles', 'luxury', 'aromatherapy', 'relaxation'],
    inStock: true
  },
  {
    id: '5',
    name: 'Professional Chef Knife Set',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400&h=400&fit=crop',
    rating: 4.6,
    reviewCount: 94,
    category: 'Kitchen',
    tags: ['knives', 'professional', 'cooking', 'sharp'],
    inStock: true,
    isTrending: true
  },
  {
    id: '6',
    name: 'Vintage Leather Journal',
    price: 28.99,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop',
    rating: 4.4,
    reviewCount: 73,
    category: 'Stationery',
    tags: ['journal', 'leather', 'vintage', 'writing'],
    inStock: true
  },
  {
    id: '7',
    name: 'Organic Skincare Gift Set',
    price: 67.99,
    originalPrice: 89.99,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    rating: 4.9,
    reviewCount: 203,
    category: 'Beauty',
    tags: ['skincare', 'organic', 'natural', 'gift-set'],
    inStock: true,
    isNew: true
  },
  {
    id: '8',
    name: 'Minimalist Wall Clock',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=400&fit=crop',
    rating: 4.2,
    reviewCount: 45,
    category: 'Home & Decor',
    tags: ['clock', 'minimalist', 'modern', 'wall-decor'],
    inStock: false
  },
  {
    id: '9',
    name: 'Premium Tea Sampler Box',
    price: 52.99,
    image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b3c200?w=400&h=400&fit=crop',
    rating: 4.6,
    reviewCount: 112,
    category: 'Food & Beverage',
    tags: ['tea', 'premium', 'sampler', 'variety'],
    inStock: true,
    isTrending: true
  },
  {
    id: '10',
    name: 'Wireless Phone Charger',
    price: 24.99,
    originalPrice: 34.99,
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
    rating: 4.1,
    reviewCount: 87,
    category: 'Electronics',
    tags: ['wireless', 'charger', 'phone', 'convenient'],
    inStock: true
  },
  {
    id: '11',
    name: 'Handcrafted Wooden Cutting Board',
    price: 42.99,
    image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=400&fit=crop',
    rating: 4.8,
    reviewCount: 156,
    category: 'Kitchen',
    tags: ['wooden', 'handcrafted', 'cutting-board', 'durable'],
    inStock: true
  },
  {
    id: '12',
    name: 'Bluetooth Portable Speaker',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    rating: 4.4,
    reviewCount: 198,
    category: 'Electronics',
    tags: ['bluetooth', 'speaker', 'portable', 'music'],
    inStock: true,
    isNew: true
  }
];

export default function StorePage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Load cart and favorites from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('gifli-cart');
    const savedFavorites = localStorage.getItem('gifli-favorites');
    
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }
    
    if (savedFavorites) {
      try {
        setFavoriteIds(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }, []);

  // Save cart and favorites to localStorage
  useEffect(() => {
    localStorage.setItem('gifli-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('gifli-favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1, addedAt: new Date() }];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavoriteIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const handleShare = (product: Product) => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out this amazing gift: ${product.name}`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(
        `Check out this amazing gift: ${product.name} - ${window.location.href}`
      );
    }
  };

  const handleCheckout = (items: CartItem[]) => {
    // Mock checkout process
    console.log('Processing checkout for:', items);
    alert(`Checkout successful! Total: $${items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}`);
    setCartItems([]);
    setIsCartOpen(false);
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <span className="text-xl font-bold text-gray-900">GIFLI Store</span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Heart className="w-5 h-5 mr-2" />
                Favorites
                {favoriteIds.length > 0 && (
                  <Badge className="ml-2">{favoriteIds.length}</Badge>
                )}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCartOpen(true)}
                className="relative"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                Cart
                {totalCartItems > 0 && (
                  <Badge className="ml-2">{totalCartItems}</Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Discover Amazing Gifts
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find the perfect gift for every occasion with our curated collection of premium products.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{mockProducts.length}</div>
            <div className="text-sm text-gray-600">Products</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-green-600">
              {mockProducts.filter(p => p.inStock).length}
            </div>
            <div className="text-sm text-gray-600">In Stock</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-orange-600">
              {mockProducts.filter(p => p.isTrending).length}
            </div>
            <div className="text-sm text-gray-600">Trending</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-purple-600">
              {mockProducts.filter(p => p.isNew).length}
            </div>
            <div className="text-sm text-gray-600">New Arrivals</div>
          </div>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ProductGrid
            products={mockProducts}
            onAddToCart={handleAddToCart}
            onToggleFavorite={handleToggleFavorite}
            onQuickView={handleQuickView}
            onShare={handleShare}
            favoriteIds={favoriteIds}
          />
        </motion.div>
      </main>

      {/* Shopping Cart */}
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
      />

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold">{quickViewProduct.name}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuickViewProduct(null)}
                >
                  ×
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">
                      {quickViewProduct.category}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-2xl font-bold">
                        ${quickViewProduct.price.toFixed(2)}
                      </span>
                      {quickViewProduct.originalPrice && (
                        <span className="text-lg text-gray-500 line-through">
                          ${quickViewProduct.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        handleAddToCart(quickViewProduct);
                        setQuickViewProduct(null);
                      }}
                      disabled={!quickViewProduct.inStock}
                      className="flex-1"
                    >
                      {quickViewProduct.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleToggleFavorite(quickViewProduct.id)}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favoriteIds.includes(quickViewProduct.id)
                            ? 'fill-red-500 text-red-500'
                            : ''
                        }`}
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}