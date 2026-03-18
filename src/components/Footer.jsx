import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import logo from '../assets/logo.png';
import '../styles/Footer.css';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container footer-content section-padding">
        <div className="footer-brand">
          <img src={logo} alt="D'art El Pentoura" className="footer-logo" />
          <p className="footer-description">
            Spécialiste de la peinture et décoration à Meftah. 
            Qualité premium pour professionnels et particuliers.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-link"><Facebook size={20} /></a>
            <a href="#" className="social-link"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Link Rapides</h3>
          <ul>
            <li><a href="#">{t('nav.home')}</a></li>
            <li><a href="#products">{t('nav.products')}</a></li>
            <li><a href="#categories">{t('nav.categories')}</a></li>
            <li><a href="#gallery">{t('nav.gallery')}</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <ul className="contact-list">
            <li><Phone size={18} /> 0562 77 58 27</li>
            <li><Phone size={18} /> 0560 86 19 23</li>
            <li><MapPin size={18} /> {t('footer.location')}</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>{t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
