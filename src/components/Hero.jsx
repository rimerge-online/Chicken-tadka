import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import './Hero.css';

const showcaseDishes = [
  '/images/hero-chicken.png',
  '/images/tandoori-chicken.png',
  '/images/chicken-biryani.png',
  '/images/butter-chicken.png',
  '/images/chicken-starters.png'
];

export default function Hero() {
  const [currentDish, setCurrentDish] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDish((prev) => (prev + 1) % showcaseDishes.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero">
      {/* Animated Background Overlay */}
      <div className="hero-bg-overlay" />

      {/* Floating Spice Particles */}
      <div className="hero-particles">
        {['🌶️', '🍗', '🔥', '✨', '🌿', '🧅'].map((emoji, i) => (
          <motion.div
            key={i}
            className="hero-particle"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      <div className="container hero-content">
        {/* Left Content */}
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className="hero-brand-logo"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img src="/images/logo.png" alt="Chicken Tadka Official Logo" className="hero-logo-img" />
          </motion.div>

          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <span className="hero-badge-icon">🔥</span>
            <span>Authentic Indian Flavors</span>
          </motion.div>

          <h1 className="hero-title">
            <span className="hero-title-line1">Experience The</span>
            <span className="hero-title-line2">Taste of</span>
            <span className="hero-title-line3">
              Chicken <span className="hero-highlight">Tadka</span>
            </span>
          </h1>

          <p className="hero-description">
            Where every dish tells a story of tradition, passion, and the perfect blend of spices.
            Savor the authentic flavors of India with our signature chicken delicacies.
          </p>

          <div className="hero-buttons">
            <motion.a
              href="#menu"
              className="hero-btn hero-btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Explore Menu</span>
              <span className="btn-icon">🍽️</span>
            </motion.a>
            <motion.a
              href="#contact"
              className="hero-btn hero-btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Order Now</span>
              <span className="btn-icon">📞</span>
            </motion.a>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">10+</span>
              <span className="hero-stat-label">Years Serving</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-number">50+</span>
              <span className="hero-stat-label">Dishes</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-number">10K+</span>
              <span className="hero-stat-label">Happy Customers</span>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, x: 60, rotate: 5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="hero-image-glow" />
          <div className="hero-image-container">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentDish}
                src={showcaseDishes[currentDish]}
                alt="Signature dish"
                className="hero-image"
                initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.2, rotate: 15 }}
                transition={{ duration: 0.8 }}
              />
            </AnimatePresence>
          </div>
          {/* Floating Badges */}
          <motion.div
            className="hero-float-badge badge-top"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            🌶️ Extra Spicy
          </motion.div>
          <motion.div
            className="hero-float-badge badge-bottom"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            ⭐ Chef's Special
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span>Scroll Down</span>
        <FiChevronDown />
      </motion.div>

    </section>
  );
}
