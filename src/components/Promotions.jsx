import React from 'react';
import { useTranslation } from 'react-i18next';
import { Tag, ArrowRight } from 'lucide-react';
import '../styles/Promotions.css';

const Promotions = () => {
  const { t } = useTranslation();

  return (
    <section className="promotions-section section-padding">
      <div className="container">
        <div className="promo-card">
          <div className="promo-content">
            <div className="promo-badge">
              <Tag size={16} />
              <span>Offre Spéciale</span>
            </div>
            <h2 className="title-medium">Réductions jusqu'à -20%</h2>
            <p>Profitez de nos offres exclusives sur une sélection de peintures bâtiment et décoration pour le mois de Ramadan.</p>
            <a href="#contact" className="btn btn-primary">
              Voir les promotions
              <ArrowRight size={18} />
            </a>
          </div>
          <div className="promo-visual">
            <div className="brush-animation">🖌️</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promotions;
