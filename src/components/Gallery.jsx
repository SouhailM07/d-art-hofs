import React from 'react';
import { useTranslation } from 'react-i18next';
import baImg from '../assets/before_after.png';
import storeImg from '../assets/store_interior.png';
import wallImg from '../assets/wall_paint.png';
import industryImg from '../assets/industrial_paint.png';
import carImg from '../assets/car_paint.png';
import decorImg from '../assets/interior_design.png';
import '../styles/Gallery.css';

const Gallery = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const items = [
    { id: 1, title: isAr ? "ديكور صالون" : "Décoration de Salon", image: decorImg, size: 'large' },
    { id: 2, title: isAr ? "طلاء واجهات" : "Peinture Façade", image: baImg, size: 'small' },
    { id: 3, title: isAr ? "المتجر من الداخل" : "Intérieur du Magasin", image: storeImg, size: 'medium' },
    { id: 4, title: isAr ? "تجديد مطبخ" : "Rénovation Cuisine", image: wallImg, size: 'small' },
    { id: 5, title: isAr ? "طلاء صناعي" : "Peinture Industrielle", image: industryImg, size: 'medium' },
    { id: 6, title: isAr ? "طلاء سيارات" : "Peinture Carrosserie", image: carImg, size: 'large' },
  ];

  return (
    <section id="gallery" className="section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="title-medium">
            {isAr ? "أعمالنا ومنتجاتنا" : "Nos réalisations & produits"}
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="masonry-grid">
          {items.map((item) => (
            <div key={item.id} className={`masonry-item ${item.size}`}>
              <img src={item.image} alt={item.title} className="masonry-img" />
              <div className="masonry-overlay">
                <h3 className="masonry-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
