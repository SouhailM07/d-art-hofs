import React from 'react';
import { useTranslation } from 'react-i18next';
import { FileText } from 'lucide-react';
import '../styles/FloatingCTA.css';

const FloatingCTA = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <a 
      href="#contact" 
      className="floating-cta"
    >
      <div className="cta-icon-box">
        <FileText size={20} />
      </div>
      <span className="cta-text">
        {isAr ? "اطلب عرض سعر" : "Demander un devis"}
      </span>
    </a>
  );
};

export default FloatingCTA;
