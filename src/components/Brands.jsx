import React from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/Brands.css';

const Brands = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const brands = [
    { name: 'KNDECO', color: '#E42320' },
    { name: 'VENIXIA', color: '#B8860B' },
    { name: 'ROLUX', color: '#004A99' },
    { name: 'PUMA PAINT', color: '#CC0000' },
    { name: 'CRAFT PAINT', color: '#2E8B57' },
  ];

  return (
    <div className="brands-strip">
      <div className="container">
        <div className="brands-headline">
          <span>{isAr ? "نحن وكلاء معتمدون لـ" : "Nous sommes distributeurs agréés de"}</span>
        </div>
        <div className="brands-track">
          {/* Double for seamless animation */}
          {[...brands, ...brands].map((brand, i) => (
            <div key={i} className="brand-logo-card">
              <span className="brand-name-text" style={{ color: brand.color }}>
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Brands;
