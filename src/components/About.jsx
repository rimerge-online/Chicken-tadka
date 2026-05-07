import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GiChickenLeg, GiFireBowl, GiCookingPot } from 'react-icons/gi';
import { FaLeaf, FaHeart, FaStar } from 'react-icons/fa';
import './About.css';

const features = [
  {
    icon: <GiFireBowl />,
    title: 'Live Tadka',
    description: 'Our signature tadka technique brings out explosive flavors in every dish',
  },
  {
    icon: <GiChickenLeg />,
    title: 'Fresh Chicken',
    description: 'Sourced daily from local farms, ensuring the freshest quality every time',
  },
  {
    icon: <GiCookingPot />,
    title: 'Secret Masala',
    description: 'Our family recipe masala blend passed down through generations',
  },
  {
    icon: <FaLeaf />,
    title: 'Pure Ingredients',
    description: 'Only the finest spices and herbs go into our authentic preparations',
  },
  {
    icon: <FaHeart />,
    title: 'Made with Love',
    description: 'Every dish is crafted with passion and care by our expert chefs',
  },
  {
    icon: <FaStar />,
    title: 'Top Rated',
    description: 'Loved by thousands of customers with top ratings across platforms',
  },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header-wrapper"
        >
          <div className="watermark-bg">चिकन तड़का</div>
          <div className="section-header">
            <p className="section-subtitle">Our Story</p>
            <h2 className="section-title">About Chicken Tadka</h2>
            <div className="section-divider" />
          </div>
        </motion.div>

        {/* Story Section */}
        <div className="about-story">
          <motion.div
            className="about-story-image"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="about-image-frame">
              <img src="/images/restaurant-interior.png" alt="Chicken Tadka Restaurant" />
              <div className="about-image-overlay" />
            </div>
            <div className="about-experience-badge">
              <span className="experience-number">10+</span>
              <span className="experience-text">Years of<br />Excellence</span>
            </div>
          </motion.div>

          <motion.div
            className="about-story-text"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="about-story-title">
              A Legacy of <span className="text-gold">Authentic Flavors</span>
            </h3>
            <p className="about-story-desc">
              Born from a passion for authentic Indian cuisine, Chicken Tadka brings you the most
              flavorful and aromatic chicken dishes prepared with love and tradition. Serving since 2016, our chefs
              use time-honored recipes passed down through generations, combined with the freshest
              ingredients sourced daily.
            </p>
            <p className="about-story-desc">
              From our signature live tadka preparations to our mouthwatering tandoori specials,
              every dish at Chicken Tadka is a celebration of India's rich culinary heritage. We
              believe great food is not just about taste — it's about the experience, the aroma,
              and the warmth of sharing a meal with loved ones.
            </p>
            <div className="about-highlights">
              <div className="about-highlight">
                <span className="highlight-icon">🍗</span>
                <span>100% Fresh Chicken</span>
              </div>
              <div className="about-highlight">
                <span className="highlight-icon">🌶️</span>
                <span>Authentic Spice Blends</span>
              </div>
              <div className="about-highlight">
                <span className="highlight-icon">👨‍🍳</span>
                <span>Expert Chefs</span>
              </div>
              <div className="about-highlight">
                <span className="highlight-icon">💯</span>
                <span>Quality Guaranteed</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="about-features">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="about-feature-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h4 className="feature-title">{feature.title}</h4>
              <p className="feature-desc">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
