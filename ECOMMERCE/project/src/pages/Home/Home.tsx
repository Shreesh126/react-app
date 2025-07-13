import React from 'react';
import Carousel from '../../components/Carousel/Carousel';
import ProductCard from '../../components/ProductCard/ProductCard';

const Home: React.FC = () => {
  const products = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Camera',
      description: 'Premium quality Camera with resolution.',
      price: '$299'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Bicycle',
      description: 'Advanced fitness tracking Bicycle ',
      price:'$178'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Shoes',
      description: 'Durable and stylish  Shoes  with  water-resistant .',
      price: '$89'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/341523/pexels-photo-341523.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Devices',
      description: 'Highly value for money electronic devices.',
      price: '$249'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Carousel Section */}
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <Carousel />
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
           Products
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            Discover the carefully curated selection of premium products designed to enhance your lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              image={product.image}
              title={product.title}
              description={product.description}
              price={product.price}
            />
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-blue-600 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Stay Updated with Our Latest Offers
          </h3>
          <p className="text-blue-100 mb-6 max-w-md mx-auto">
            Subscribe to our newsletter and be the first to know about new products and exclusive deals
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button className="bg-white text-blue-600 px-6 py-2 rounded font-medium hover:bg-gray-100">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;