import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle, MapPin, Send } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="title-medium">{t('contact.title')}</h2>
          <div className="title-underline"></div>
        </div>

        <div className="contact-grid">
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>{t('contact.name')}</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>{t('contact.phone')}</label>
                <input type="tel" placeholder="05XX XX XX XX" />
              </div>
              <div className="form-group">
                <label>{t('contact.message')}</label>
                <textarea rows="5" placeholder="Votre message ici..."></textarea>
              </div>
              <button className="btn btn-secondary full-width">
                {t('contact.submit')}
                <Send size={18} />
              </button>
            </form>
            
            <div className="contact-whatsapp-alt">
              <span>Ou contactez-nous directement :</span>
              <a href="https://wa.me/213562775827" className="btn btn-primary full-width">
                <MessageCircle size={20} />
                {t('contact.whatsapp')}
              </a>
            </div>
          </div>

          <div className="contact-map">
            <div className="map-placeholder">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12821.579177395011!2d3.2185623!3d36.6023456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e45e9f8f2e24d%3A0x6b7d5f0e1f4e1e0a!2sMeftah%2C%20Blida!5e0!3m2!1sfr!2sdz!4v1710892400000!5m2!1sfr!2sdz" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
            <div className="contact-info-cards">
              <div className="info-card">
                <MapPin size={24} />
                <div>
                  <h4>Adresse</h4>
                  <p>Meftah, Blida, Algérie</p>
                </div>
              </div>
              <div className="info-card">
                <Phone size={24} />
                <div>
                  <h4>Téléphone</h4>
                  <p>0562 77 58 27</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
