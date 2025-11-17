import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Features.module.css';

const Features = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🌱',
      title: 'Rooted in Deep Agriculture Heritage',
      description: 'Three generations of farming expertise with traditional knowledge passed down through families'
    },
    {
      icon: '🤝',
      title: 'Empowering Rural Communities',
      description: 'Building transparency and trust while supporting local farming communities'
    },
    {
      icon: '📈',
      title: 'Enhance Farmer Livelihoods',
      description: 'Promoting sustainable growth and better income opportunities for farmers'
    },
    {
      icon: '💰',
      title: 'Best Prices',
      description: 'Farm-direct prices without middlemen markup, ensuring fair deals for all'
    }
  ];

  const productCategories = [
    { 
      name: 'Grains and Millets', 
      slug: 'grains-millets',
      image: '/home/grains-millet.jpg'
    },
    { 
      name: 'Spices', 
      slug: 'spices',
      image: '/home/spicess.jpg'
    },
    { 
      name: 'Pulses', 
      slug: 'pulses',
      image: '/home/pulses.jpg'
    },
    { 
      name: 'Flours', 
      slug: 'flours',
      image: '/home/flours.jpg'
    },
    { 
      name: 'Fruits and Vegetables', 
      slug: 'fruits-vegetables',
      image: '/home/fruits-veg.jpg'
    },
    { 
      name: 'Religious Products', 
      slug: 'religious-products',
      image: '/home/religious.avif'
    },
    { 
      name: 'Processed Food', 
      slug: 'processed-food',
      image: '/home/processed-food.jpg'
    },
    { 
      name: 'Milk Products', 
      slug: 'milk-products',
      image: '/home/milk-product.jpg'
    },
    { 
      name: 'Jaggery Products', 
      slug: 'jaggery-products',
      image: '/home/jaggery.avif'
    },
    { 
      name: 'Oil Products', 
      slug: 'oil-products',
      image: '/home/oil-product.webp'
    },
    { 
      name: 'Dehydrated Products', 
      slug: 'dehydrated-products',
      image: '/home/dehydrated-product.jpg'
    }
  ];

  const handleCategoryClick = (categorySlug) => {
    navigate(`/products?category=${categorySlug}`);
  };

  return (
    <section className={`section section-light ${styles.features}`}>
      <div className="container">
        {/* Features Section - All 4 cards in one row */}
        <div className={styles.header}>
          <div className={styles.titleDecoration}>
            <span className={styles.decorationLeaf}>🍃</span>
            <h2>Why Choose FarmBunds?</h2>
            <span className={styles.decorationLeaf}>🍃</span>
          </div>
        </div>
        
        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <div className={styles.iconBackground}></div>
                <div className={styles.icon}>{feature.icon}</div>
              </div>
              <h3>{feature.title}</h3>
              {/* <p>{feature.description}</p> */}
            </div>
          ))}
        </div>

        {/* Product Categories Section */}
        <div className={styles.categoriesSection}>
          <div className={styles.categoriesHeader}>
            <h2>Our Product Categories</h2>
            <p>Explore fresh, handpicked farm products</p>
          </div>
          <div className={styles.categoriesGrid}>
            {productCategories.map((category, index) => (
              <div 
                key={index} 
                className={styles.categoryCard}
                onClick={() => handleCategoryClick(category.slug)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleCategoryClick(category.slug);
                  }
                }}
              >
                <div 
                  className={styles.categoryImage}
                  style={{ backgroundImage: `url(${category.image})` }}
                >
                  <div className={styles.imageOverlay}></div>
                </div>
                <div className={styles.categoryContent}>
                  <div className={styles.categoryText}>
                    <h3>{category.name}</h3>
                  </div>
                </div>
                <div className={styles.categoryHoverEffect}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;