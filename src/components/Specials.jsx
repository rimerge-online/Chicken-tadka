import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Specials.css';

const specials = [
  {
    image: '/images/special-1.jpg',
    title: 'Special Chicken Curry',
    subtitle: 'Chef\'s Masterpiece',
    description: 'Rich, creamy tomato-based gravy with tender chicken pieces. Our most loved dish that keeps customers coming back for more.',
    price: '₹200',
    tag: 'Bestseller',
  },
  {
    image: '/images/special-2.jpg',
    title: 'Tandoori Chicken',
    subtitle: 'Charcoal Grilled',
    description: 'Juicy chicken pieces marinated overnight in yogurt & spices, roasted to perfection in our clay tandoor oven.',
    price: '₹200',
    tag: 'Popular',
  },
  {
    image: '/images/special-3.jpg',
    title: 'Chicken Tikka Dry',
    subtitle: 'Perfect Starter',
    description: 'Spicy boneless chicken chunks roasted with our secret spices and served with fresh mint chutney.',
    price: '₹150',
    tag: 'Must Try',
  },
  {
    image: '/images/special-4.jpg',
    title: 'Kadai Chicken',
    subtitle: 'Spicy Delight',
    description: 'Tender chicken cooked with fresh green chilies, tomatoes, and our special blend of aromatic spices.',
    price: '₹180',
    tag: 'New',
  },
  {
    image: '/images/special-5.png',
    title: 'Spicy Tandoori Platter',
    subtitle: 'Chef\'s Special',
    description: 'Our signature extra spicy tandoori chicken platter served hot with mint chutney and onion rings.',
    price: '₹250',
    tag: 'Extra Spicy',
  },
  {
    image: '/images/special-6.jpg',
    title: 'Hot Tandoori Roti',
    subtitle: 'Freshly Baked',
    description: 'Soft and hot rotis straight from the tandoor. The perfect accompaniment to our rich gravies.',
    price: '₹15',
    tag: 'Classic',
  },
  {
    image: '/images/special-7.jpg',
    title: 'Chicken Tikka Capsicum',
    subtitle: 'Sizzling Starter',
    description: 'Tender chicken tossed with crunchy bell peppers, onions, and our special spicy sauce.',
    price: '₹160',
    tag: 'Popular',
  },
  {
    image: '/images/special-8.jpg',
    title: 'Chicken Shami Kebab',
    subtitle: 'Melt in Mouth',
    description: 'Deliciously soft chicken patties made with minced meat and authentic aromatic spices.',
    price: '₹140',
    tag: 'Must Try',
  },
  {
    image: '/images/special-9.jpg',
    title: 'Tandoori Leg Piece',
    subtitle: 'Juicy & Tender',
    description: 'A classic whole chicken leg perfectly marinated and grilled to give a smoky flavor.',
    price: '₹120',
    tag: 'Bestseller',
  },
  {
    image: '/images/special-10.jpg',
    title: 'Tandoori Feast',
    subtitle: 'Family Platter',
    description: 'A generous serving of our finest tandoori chicken, perfect for sharing with family and friends.',
    price: '₹350',
    tag: 'Combo',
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
            <span className="promo-price">₹170</span>
            <span className="promo-only">Only</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
