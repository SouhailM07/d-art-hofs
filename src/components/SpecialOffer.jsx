import React from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Clock } from 'lucide-react';
import '../styles/SpecialOffer.css';

const SpecialOffer = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="special-offer">
      <div className="container">
        <div className="offer-banner">
          <div className="offer-content">
            <div className="offer-badge">
              <Clock size={16} />
              <span>{isAr ? "لفترة محدودة" : "Offre limitée"}</span>
            </div>
            <h2 className="offer-title">
              {isAr ? "🔥 تخفيضات الاستعداد لرمضان حتى -20%" : "🔥 Offre Spéciale : Jusqu'à -20%"}
            </h2>
            <p className="offer-subtitle">
              {isAr ? "على أفضل أنواع دهانات الواجهات والديكور الداخلي" : "Sur une sélection de peintures façades et décoration d'intérieur"}
            </p>
          </div>
          
          <div className="offer-cta">
            <a 
              href="https://wa.me/213562775827?text=Je veux profiter de l'offre -20%" 
              className="btn btn-primary btn-lg pulse-animation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={22} />
              <span>{isAr ? "📲 اطلب العرض الآن" : "Profiter de l'offre maintenant"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
