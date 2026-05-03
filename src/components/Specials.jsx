import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Specials.css';

const specials = [
  {
    image: '/images/butter-chicken.png',
    title: 'Butter Chicken',
    subtitle: 'Chef\'s Masterpiece',
    description: 'Rich, creamy tomato-based gravy with tender chicken pieces. Our most loved dish that keeps customers coming back for more.',
    price: '₹280',
    tag: 'Bestseller',
  },
  {
    image: '/images/tandoori-chicken.png',
    title: 'Tandoori Chicken',
    subtitle: 'Charcoal Grilled',
    description: 'Juicy whole chicken marinated overnight in yogurt & spices, roasted to perfection in our clay tandoor oven.',
    price: '₹200',
    tag: 'Popular',
  },
  {
    image: '/images/chicken-biryani.png',
    title: 'Chicken Biryani',
    subtitle: 'Dum Style',
    description: 'Aromatic basmati rice layered with spiced chicken, slow-cooked in sealed handi for that perfect dum flavor.',
    price: '₹140',
    tag: 'Must Try',
  },
  {
    image: '/images/chicken-starters.png',
    title: 'Starter Platter',
    subtitle: 'Party Special',
    description: 'An assorted platter of our best starters - Chicken Tikka, Lollipop, and Chicken 65. Perfect for sharing!',
    price: '₹399',
    tag: 'New',
  },
];

export default function Specials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="specials" className="specials-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header-wrapper"
        >
          <div className="watermark-bg">चिकन तड़का</div>
          <div className="section-header">
            <p className="section-subtitle">Must Try Dishes</p>
            <h2 className="section-title">Today's Specials</h2>
            <div className="section-divider" />
          </div>
        </motion.div>

        <div className="specials-grid">
          {specials.map((item, index) => (
            <motion.div
              key={item.title}
              className="special-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * index }}
              whileHover={{ y: -10 }}
            >
              <div className="special-image-wrapper">
                <img src={item.image} alt={item.title} className="special-image" />
                <div className="special-image-overlay" />
                <span className="special-tag">{item.tag}</span>
                <div className="special-price">{item.price}</div>
              </div>
              <div className="special-content">
                <span className="special-subtitle">{item.subtitle}</span>
                <h3 className="special-title">{item.title}</h3>
                <p className="special-desc">{item.description}</p>
                <motion.button
                  className="special-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Order Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Promo Banner */}
        <motion.div
          className="promo-banner"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="promo-content">
            <div className="promo-badge">🔥 SPECIAL OFFER</div>
            <h3 className="promo-title">
              Chicken Curry + 4 Roti + Biryani
            </h3>
            <p className="promo-desc">Complete meal at an unbeatable price!</p>
          </div>
          <div className="promo-price-section">
            <span className="promo-price">₹140</span>
            <span className="promo-only">Only</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
