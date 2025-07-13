import React from 'react';
import { Users, Target, Award, Heart } from 'lucide-react';

const AboutUs: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide premium quality products that enhance everyday life while delivering exceptional customer service.'
    },
    {
      icon: Users,
      title: 'Our Team',
      description: 'A passionate group of professionals dedicated to curating the best products and creating amazing shopping experiences.'
    },
    {
      icon: Award,
      title: 'Our Standards',
      description: 'We maintain the highest standards of quality, authenticity, and customer satisfaction in everything we do.'
    },
    {
      icon: Heart,
      title: 'Our Commitment',
      description: 'Committed to sustainable practices and building lasting relationships with our customers and partners.'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '1M+', label: 'Products Sold' },
    { number: '99%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Customer Support' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-blue-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            About ShopZone
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            We're more than just an e-commerce platform. We're your trusted partner in discovering 
            premium products that make a difference in your daily life.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
                  Our Story
                </h2>
                <p className="text-gray-600 mb-4">
                  Founded in 2025, ShopZone began as a simple idea: to create a platform where quality 
                  meets convenience. Our journey started with a small team of passionate individuals who 
                  believed that online shopping should be more than just transactions.
                </p>
                <p className="text-gray-600 mb-6">
                  Today, we've grown into a trusted destination for thousands of customers worldwide, 
                  offering carefully curated products that combine innovation, quality, and style. 
                  Every product in our catalog is selected with care to ensure it meets our high standards.
                </p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-medium">
                  Learn More
                </button>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Our team"
                  className="rounded shadow-lg w-full h-64 sm:h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape the way we serve our customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Statistics Section
      <div className="bg-gray-800 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Our Impact
            </h2>
            <p className="text-gray-300">
              Numbers that reflect our commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-green-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* CTA Section */}
      <div className="py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
              Join Our Journey
            </h2>
            <p className="text-gray-600 mb-8">
              Be part of our growing community and experience the difference that quality and 
              passion can make in your shopping experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded font-medium">
                Start Shopping
              </button>
              <button className="bg-white hover:bg-gray-50 text-blue-600 border border-blue-600 px-8 py-2 rounded font-medium">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;