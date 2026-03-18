import React from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, ShoppingBag, CheckCircle2 } from 'lucide-react';
import heroBg from '../assets/store_interior.png';
import '../styles/Hero.css';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const badges = [
    t('hero.badges.0'),
    t('hero.badges.1'),
    t('hero.badges.2')
  ];

  return (
    <section className="hero">
      <div className="hero-background">
        <img src={heroBg} alt="D'art El Pentoura Store" className="hero-img" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content fade-in">
          <div className="hero-badges">
            {badges.map((badge, i) => (
              <span key={i} className="hero-badge-item">
                <CheckCircle2 size={16} />
                {badge}
              </span>
            ))}
          </div>

          <h1 className="title-large hero-title">
            {isAr ? "ارتقِ بمساحتك بألوان احترافية" : "Transformez vos espaces avec des peintures premium"}
          </h1>
          <p className="hero-subtitle">
            {t('hero.subtitle')}
          </p>
          
          <div className="hero-actions">
            <a 
              href="https://wa.me/213562775827?text=Bonjour, je souhaite commander de la peinture" 
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={22} />
              <span>{isAr ? "📲 اطلب عبر واتساب" : "Commander via WhatsApp"}</span>
            </a>
            <a href="#products" className="btn btn-outline-white btn-lg">
              <ShoppingBag size={22} />
              <span>{isAr ? "📦 اكتشف المنتجات" : "Découvrir nos produits"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
