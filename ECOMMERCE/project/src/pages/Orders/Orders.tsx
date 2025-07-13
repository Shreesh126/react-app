import React from 'react';
import { useLocation } from 'react-router-dom';
import { Package, ShoppingCart, CreditCard, CheckCircle } from 'lucide-react';

const Orders: React.FC = () => {
  const location = useLocation();
  const { action, productId, productTitle } = location.state || {};

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Order Management
            </h1>
            <p className="text-gray-600">
              Track your orders and manage your shopping experience
            </p>
          </div>

          {/* Action Confirmation */}
          {action && productTitle && (
            <div className="bg-white rounded shadow-md p-6 mb-8">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-green-100 p-3 rounded">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {action === 'buy' ? 'Purchase Initiated' : 'Added to Cart'}
                </h3>
                <p className="text-gray-600 mb-4">
                  Product: <span className="font-semibold">{productTitle}</span>
                </p>
                <p className="text-gray-500">
                  {action === 'buy' 
                    ? 'Your purchase request has been processed. In a real application, you would proceed to payment.'
                    : 'The item has been added to your shopping cart. You can continue shopping or proceed to checkout.'
                  }
                </p>
              </div>
            </div>
          )}

          {/* Order Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="bg-white rounded shadow-md p-6">
              <div className="flex items-center mb-6">
                <Package className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-semibold text-gray-800">Order #12345</h3>
                  <p className="text-gray-600">Camera</p>
                  <p className="text-sm text-gray-500">Status: Delivered</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h3 className="font-semibold text-gray-800">Order #12344</h3>
                  <p className="text-gray-600">Shoesh</p>
                  <p className="text-sm text-gray-500">Status: In Transit</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="font-semibold text-gray-800">Order #12343</h3>
                  <p className="text-gray-600">Devices</p>
                  <p className="text-sm text-gray-500">Status: Processing</p>
                </div>
              </div>
            </div>

            {/* Shopping Cart */}
            <div className="bg-white rounded shadow-md p-6">
              <div className="flex items-center mb-6">
                <ShoppingCart className="h-6 w-6 text-green-600 mr-3" />
                <h2 className="text-lg font-bold text-gray-800">Shopping Cart</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b">
                  <div>
                    <h3 className="font-semibold text-gray-800">Devices</h3>
                    <p className="text-gray-600">Quantity: 1</p>
                  </div>
                  <span className="font-bold text-green-600">$249</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <div>
                    <h3 className="font-semibold text-gray-800">Bicycle</h3>
                    <p className="text-gray-600">Quantity: 2</p>
                  </div>
                  <span className="font-bold text-green-600">$178</span>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-gray-800">Total:</span>
                    <span className="text-lg font-bold text-green-600">$427</span>
                  </div>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-medium flex items-center justify-center space-x-2">
                    <CreditCard className="h-5 w-5" />
                    <span>Proceed to Checkout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Order Statistics */}
          <div className="mt-8 bg-blue-600 rounded shadow-md p-6 text-white">
            <h2 className="text-xl font-bold mb-6">Order Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">15</div>
                <div className="text-sm">Total Orders</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">12</div>
                <div className="text-sm">Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">2</div>
                <div className="text-sm">In Transit</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">1</div>
                <div className="text-sm">Processing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;