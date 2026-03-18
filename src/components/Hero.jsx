import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero_bg.png';
import '../styles/Hero.css';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero-background">
        <img src={heroBg} alt="Paint store" className="hero-img" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content fade-in">
          <h1 className="title-large hero-title">
            {t('hero.title')}
          </h1>
          <p className="hero-subtitle">
            {t('hero.subtitle')}
          </p>
          <div className="hero-actions">
            <a href="#products" className="btn btn-primary">
              {t('hero.cta_products')}
              <ChevronRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline-white">
              {t('hero.cta_contact')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
