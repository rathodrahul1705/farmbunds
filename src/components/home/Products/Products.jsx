import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Products.module.css';

const Products = () => {
  const featuredProducts = [
    {
      id: 1,
      name: 'Fresh Onions',
      description: 'Premium quality onions with rich flavor and long shelf life. Grown organically with no artificial pesticides.',
      image: '/home/onion.png',
    },
    {
      id: 2,
      name: 'Green Chillis',
      description: 'Fresh and spicy green chillis perfect for Indian cuisine. Hand-picked for optimal freshness.',
      image: '/home/green-chilli.webp',
    },
    {
      id: 3,
      name: 'Fresh Tomatoes',
      description: 'Juicy red tomatoes rich in flavor and nutrients. Perfect for salads, cooking, and sauces.',
      image: '/home/tomato.jpg',
    },
    {
      id: 4,
      name: 'Premium Potatoes',
      description: 'Fresh potatoes perfect for all culinary uses. Great for frying, boiling, and baking.',
      image: '/home/potato.jpg',
    }
  ];

  return (
    <section className={`section section-beige ${styles['product-home']}`}>
      <div className="container">
        <div className={styles['product-home__header']}>
          <h2>Featured Products</h2>
        </div>
        
        <div className={styles['product-home__grid']}>
          {featuredProducts.map(product => (
            <div key={product.id} className={styles['product-home__item']}>
              <div className={styles['product-home__image']}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  className={styles['product-home__real-image']}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className={styles['product-home__icon-fallback']}>
                  {product.name.includes('Onion') && '🧅'}
                  {product.name.includes('Chilli') && '🌶️'}
                  {product.name.includes('Tomato') && '🍅'}
                  {product.name.includes('Potato') && '🥔'}
                </div>
              </div>
              
              <div className={styles['product-home__content']}>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles['product-home__cta']}>
          <Link to="/products" className="btn btn-secondary">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;