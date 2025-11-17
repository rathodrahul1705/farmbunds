import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    {
      src: "/home/export-bg.png",
      alt: 'Indian agricultural exports'
    },
    {
      src: "/home/grains-bg.png",
      alt: 'Fresh grains and cereals'
    },
    {
      src: "/home/pulse-new-bg.png",
      alt: 'Premium pulses collection'
    },
    {
      src: "/home/spice-bg.png",
      alt: 'Authentic Indian spices'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Full Screen Carousel Container */}
      <div className={styles.carousel}>
        <div 
          className={styles.carouselTrack} 
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {heroImages.map((image, index) => (
            <div key={index} className={styles.carouselSlide}>
              <img 
                src={image.src} 
                alt={image.alt}
                className={styles.carouselImage}
                loading="lazy"
              />
              {/* Enhanced overlay for better text readability */}
              <div className={styles.imageOverlay}></div>
            </div>
          ))}
        </div>

        {/* Carousel Navigation Arrows */}
        <button 
          className={`${styles.carouselArrow} ${styles.carouselArrowPrev}`}
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button 
          className={`${styles.carouselArrow} ${styles.carouselArrowNext}`}
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Carousel Indicators */}
        <div className={styles.carouselIndicators}>
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`${styles.carouselIndicator} ${
                index === currentSlide ? styles.carouselIndicatorActive : ''
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Enhanced Content Overlay - Left Aligned */}
      <div className={styles.content}>
        <div className={styles.contentWrapper}>
          <div className={styles.textContent}>
            <h1 className={styles.title}>
              Empowering Indian Agriculture 
              <span className={styles.highlight}> for Global Market</span>
            </h1>
            
            {/* Updated Action Buttons */}
            <div className={styles.buttons}>
              <Link to="/contact" className={`${styles.btn} ${styles.btnPrimary}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={styles.btnIcon}>
                  <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Contact Us
              </Link>
              <Link to="/about" className={`${styles.btn} ${styles.btnSecondary}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={styles.btnIcon}>
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                About Us
              </Link>
              <a href="/home/farm_bunds.pptx" className={`${styles.btn} ${styles.btnTertiary}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={styles.btnIcon}>
                  <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Download
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;