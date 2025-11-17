import React, { useState, useEffect } from 'react';
import styles from './Testimonials.module.css';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: 'Nikhil Sharma',
      location: 'Punjab',
      rating: 5,
      text: 'Revolutionized our wheat farming with exceptional quality seeds!',
      image: '👨‍🌾'
    },
    {
      id: 2,
      name: 'Priya Patel',
      location: 'Gujarat',
      rating: 5,
      text: 'Fresh, organic vegetables that make every meal special!',
      image: '👩‍💼'
    },
    {
      id: 3,
      name: 'Arjun Singh',
      location: 'Rajasthan',
      rating: 5,
      text: 'Consistent quality that never disappoints our restaurant customers.',
      image: '👨‍🍳'
    },
    {
      id: 4,
      name: 'Ananya Reddy',
      location: 'Karnataka',
      rating: 5,
      text: 'Home delivery of farm-fresh quality - a kitchen essential!',
      image: '👩‍🌾'
    },
    {
      id: 5,
      name: 'Rohan Verma',
      location: 'Delhi',
      rating: 5,
      text: 'Superior wheat quality helped our business grow internationally.',
      image: '👨‍💼'
    },
    {
      id: 6,
      name: 'Sneha Kapoor',
      location: 'Mumbai',
      rating: 5,
      text: 'Fresh, organic, and delivered right to my doorstep!',
      image: '👩‍🎓'
    },
    {
      id: 7,
      name: 'Rajesh Kumar',
      location: 'Chennai',
      rating: 5,
      text: 'Excellent quality fruits that taste like childhood memories.',
      image: '👨‍💻'
    },
    {
      id: 8,
      name: 'Meera Desai',
      location: 'Kerala',
      rating: 5,
      text: 'Made organic eating affordable and accessible for everyone.',
      image: '👩‍🏫'
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Check mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  // Display multiple testimonials on desktop
  const getVisibleTestimonials = () => {
    if (isMobile) {
      return [testimonials[currentTestimonial]];
    }
    
    // For desktop, show current and next two testimonials
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentTestimonial + i) % testimonials.length;
      visible.push(testimonials[index]);
    }
    
    return visible;
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section className={`section ${styles.testimonials}`} id="testimonials">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>What Our Customers Say</h2>
          <p className={styles.subtitle}>Trusted by farmers and families across India</p>
        </div>

        <div className={styles.carousel}>
          <button 
            className={`${styles.navButton} ${styles.navButtonPrev}`} 
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            ‹
          </button>

          <div className={styles.testimonialContainer}>
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className={`${styles.testimonial} ${
                  index === 0 ? styles.primary : 
                  index === 1 ? styles.secondary : styles.tertiary
                }`}
                role="tabpanel"
                aria-hidden={index !== 0}
                aria-labelledby={`testimonial-${testimonial.id}`}
              >
                <div className={styles.quote}>
                  <span className={styles.quoteMark}>"</span>
                  <p>{testimonial.text}</p>
                </div>

                <div className={styles.rating} aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
                  {'★'.repeat(testimonial.rating)}
                  <span className={styles.ratingText}>{testimonial.rating}.0</span>
                </div>

                <div className={styles.author}>
                  <div className={styles.avatar} aria-hidden="true">
                    {testimonial.image}
                  </div>
                  <div className={styles.authorInfo}>
                    <h4 id={`testimonial-${testimonial.id}`}>{testimonial.name}</h4>
                    <p className={styles.location}>{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            className={`${styles.navButton} ${styles.navButtonNext}`} 
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>

        <div className={styles.dots} role="tablist" aria-label="Testimonial navigation">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${
                index === currentTestimonial ? styles.active : ''
              }`}
              onClick={() => goToTestimonial(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-selected={index === currentTestimonial}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;