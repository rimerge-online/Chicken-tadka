import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiPhone, FiMapPin, FiClock, FiSend, FiMessageSquare, FiUser, FiMail } from 'react-icons/fi';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import './Contact.css';

const contactInfo = [
  {
    icon: <FiPhone />,
    title: 'Call Us',
    details: ['+91 8310804848', '+91 9826961784'],
  },
  {
    icon: <FiMapPin />,
    title: 'Visit Us',
    details: ['Shop No. 8, 9, 10, P.N.T. Road', 'Nehru Nagar Chouraha, Bhopal'],
  },
  {
    icon: <FiClock />,
    title: 'Timings',
    details: ['Mon - Sun: 11 AM - 11 PM', 'Open All Days'],
  },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);

    try {
      // Sending data to Web3Forms API without redirecting
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // IMPORTANT: Replace this placeholder with your actual access key from Web3Forms
          // You can get it by entering chickentadka2016@gmail.com at https://web3forms.com/
          access_key: "e3e95e8a-081d-4380-b111-c8e0a8c1ed4e",
          name: formData.name,
          phone: formData.phone,
          message: formData.message,
          subject: "New Message from Chicken Tadka Website",
          from_name: "Chicken Tadka Website",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', phone: '', message: '' });
      } else {
        console.error("Submission failed", result);
        setSubmitError(true);
        setTimeout(() => setSubmitError(false), 3000);
      }
    } catch (error) {
      console.error("Error submitting form", error);
      setSubmitError(true);
      setTimeout(() => setSubmitError(false), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header-wrapper"
        >
          <div className="watermark-bg">चिकन तड़का</div>
          <div className="section-header">
            <p className="section-subtitle">Get In Touch</p>
            <h2 className="section-title">Contact & Order</h2>
            <div className="section-divider" />
          </div>
        </motion.div>

        <div className="contact-layout">
          {/* Contact Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="contact-info-title">
              Let's Connect <span className="text-gold">Over Great Food</span>
            </h3>
            <p className="contact-info-desc">
              Have a question, want to make a reservation, or place a bulk order?
              Reach out to us and we'll be happy to help!
            </p>

            <div className="contact-cards">
              {contactInfo.map((info) => (
                <div key={info.title} className="contact-card">
                  <div className="contact-card-icon">{info.icon}</div>
                  <div>
                    <h4 className="contact-card-title">{info.title}</h4>
                    {info.details.map((d, i) => (
                      <p key={i} className="contact-card-detail">{d}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="contact-socials">
              <p className="social-label">Follow Us</p>
              <div className="social-links">
                <a href="https://wa.me/919826961784" target="_blank" rel="noopener noreferrer" className="social-link social-whatsapp" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
                <a href="#" className="social-link social-instagram" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="mailto:chickentadka2016@gmail.com" className="social-link social-email" aria-label="Email">
                  <FiMail />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 className="form-title">Send Us a Message</h3>

              <div className="form-group">
                <div className="form-icon"><FiUser /></div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  id="contact-name"
                />
              </div>

              <div className="form-group">
                <div className="form-icon"><FiMail /></div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  id="contact-phone"
                />
              </div>

              <div className="form-group">
                <div className="form-icon form-icon-top"><FiMessageSquare /></div>
                <textarea
                  placeholder="Your Message (Order details, reservation, etc.)"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  required
                  id="contact-message"
                />
              </div>

              <motion.button
                type="submit"
                className="form-submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : submitted ? (
                  <span>✅ Message Sent!</span>
                ) : submitError ? (
                  <span>❌ Failed to Send</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FiSend />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Map Embed */}
        <motion.div
          className="contact-map"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="map-placeholder">
            <div className="map-content">
              <FiMapPin className="map-pin" />
              <h4>Find Us Here</h4>
              <p>Shop No8, Chicken Tadka, Nehru Nagar</p>
              <a
                href="https://www.google.com/maps?q=Shop+No8,+Chicken+Tadka,+9,+Square,+Near+Sai+Mandir,+C+Sector,+Nehru+Nagar,+Bhopal,+Madhya+Pradesh+462003&ftid=0x397c42dbaade5d09:0xcc7a892c95b8980e&entry=gps&shh=CAE&lucs=,94297699,100795625,94284487,94231188,94280568,47071704,94218641,94282134,100799877,94286869&g_ep=CAISEjI2LjE3LjIuOTAyNzg4MTI0MBgAINeCAypcLDk0Mjk3Njk5LDEwMDc5NTYyNSw5NDI4NDQ4Nyw5NDIzMTE4OCw5NDI4MDU2OCw0NzA3MTcwNCw5NDIxODY0MSw5NDI4MjEzNCwxMDA3OTk4NzcsOTQyODY4NjlCAklO&skid=a8e85a3c-47ff-4130-ba98-5798e0dce843&g_st=ic"
                target="_blank"
                rel="noopener noreferrer"
                className="map-link"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
