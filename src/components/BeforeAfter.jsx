import React from 'react';
import { useTranslation } from 'react-i18next';
import baImg from '../assets/before_after.png';
import '../styles/BeforeAfter.css';

const BeforeAfter = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="before-after section-padding">
      <div className="container">
        <div className="ba-grid">
          <div className="ba-image-side">
            <div className="ba-wrapper">
              <img src={baImg} alt="Before and After Transformation" className="ba-img" />
              <div className="ba-labels">
                <span className="label-before">{isAr ? "قبل" : "Avant"}</span>
                <span className="label-after">{isAr ? "بعد" : "Après"}</span>
              </div>
            </div>
          </div>
          
          <div className="ba-content-side">
            <div className="trust-badge-small">
              <span>{isAr ? "تحول حقيقي" : "Transformation réelle"}</span>
            </div>
            <h2 className="title-medium">
              {isAr ? "شوف الفرق الحقيقي في الجودة" : "Découvrez la différence réelle de qualité"}
            </h2>
            <p className="ba-desc">
              {isAr ? "منتجاتنا تضمن لك تغطية مثالية وتدوم طويلاً. شاهد كيف قمنا بتحويل المساحات المتهالكة إلى غرف عصرية وأنيقة." : "Nos produits vous garantissent une couverture parfaite et une durabilité exceptionnelle. Découvrez comment nous transformons les espaces ternes en pièces modernes et élégantes."}
            </p>
            <div className="ba-stats">
              <div className="stat-item">
                <span className="stat-num">100%</span>
                <span className="stat-label">{isAr ? "تغطية" : "Couverture"}</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">10+</span>
                <span className="stat-label">{isAr ? "سنوات متانة" : "Ans durabilité"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
