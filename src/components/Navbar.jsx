import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, Phone, Palette } from 'lucide-react';
import logo from '../assets/logo.png';
import '../styles/Navbar.css';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'fr' ? 'ar' : 'fr';
    i18n.changeLanguage(nextLang);
    document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
  };

  const menuItems = [
    { name: t('nav.home'), href: '#' },
    { name: t('nav.products'), href: '#products' },
    { name: t('nav.categories'), href: '#categories' },
    { name: t('nav.gallery'), href: '#gallery' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-content">
        <a href="/" className="logo-container">
          <img src={logo} alt="D'art El Pentoura" className="logo-img" />
        </a>

        {/* Desktop Menu */}
        <ul className="nav-links">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a href={item.href}>{item.name}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button onClick={toggleLanguage} className="lang-toggle btn-icon">
            <Globe size={20} />
            <span>{i18n.language.toUpperCase()}</span>
          </button>
          
          <a href="tel:0562775827" className="btn btn-primary nav-cta hide-mobile">
            <Phone size={18} />
            <span>0562 77 58 27</span>
          </a>

          <button className="mobile-toggle btn-icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a href={item.href} onClick={() => setIsOpen(false)}>{item.name}</a>
            </li>
          ))}
          <li className="mobile-cta-item">
            <a href="tel:0562775827" className="btn btn-primary full-width">
              <Phone size={18} />
              <span>0562 77 58 27</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
