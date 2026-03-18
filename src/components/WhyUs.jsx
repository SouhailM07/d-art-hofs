import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, ShieldCheck, Zap, Users, Palette } from 'lucide-react';
import '../styles/WhyUs.css';

const WhyUs = () => {
  const { t } = useTranslation();

  const reasons = [
    { icon: <ShieldCheck size={24} />, text: t('why_us.items.0') },
    { icon: <Zap size={24} />, text: t('why_us.items.1') },
    { icon: <CheckCircle size={24} />, text: t('why_us.items.2') },
    { icon: <Palette size={24} />, text: t('why_us.items.3') },
    { icon: <Users size={24} />, text: t('why_us.items.4') },
  ];

  return (
    <section className="why-us section-padding">
      <div className="container">
        <div className="why-us-grid">
          <div className="why-us-content">
            <h2 className="title-medium">{t('why_us.title')}</h2>
            <div className="title-underline ltr-only"></div>
            <p className="why-us-lead">Nous nous engageons à fournir le meilleur pour vos projets de peinture et de décoration.</p>
            
            <ul className="reasons-list">
              {reasons.map((reason, i) => (
                <li key={i} className="reason-item">
                  <div className="reason-icon">{reason.icon}</div>
                  <span>{reason.text}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="why-us-image">
            <div className="image-stack">
              <div className="stack-item item-1"></div>
              <div className="stack-item item-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
