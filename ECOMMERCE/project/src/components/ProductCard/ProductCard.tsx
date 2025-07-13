import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, CreditCard } from 'lucide-react';

interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  description: string;
  price: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, image, title, description, price }) => {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    navigate('/orders', { state: { action: 'buy', productId: id, productTitle: title } });
  };

  const handleAddToCart = () => {
    navigate('/orders', { state: { action: 'cart', productId: id, productTitle: title } });
  };

  return (
    <div className="bg-white rounded shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 sm:h-56 object-cover"
        />
        <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
          {price}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          {description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={handleBuyNow}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium flex items-center justify-center space-x-2"
          >
            <CreditCard className="h-4 w-4" />
            <span>Buy Now</span>
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-white hover:bg-gray-50 text-blue-600 border border-blue-600 px-4 py-2 rounded font-medium flex items-center justify-center space-x-2"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;