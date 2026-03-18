import React from 'react';
import { useTranslation } from 'react-i18next';
import wallImg from '../assets/wall_paint.png';
import woodImg from '../assets/wood_finish.png';
import industryImg from '../assets/industrial_paint.png';
import carImg from '../assets/car_paint.png';
import decorImg from '../assets/interior_design.png';
import '../styles/Categories.css';

const Categories = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const categories = [
    { id: 'batiment', image: wallImg, label: t('categories.items.batiment') },
    { id: 'bois', image: woodImg, label: t('categories.items.bois') },
    { id: 'industrielle', image: industryImg, label: t('categories.items.industrielle') },
    { id: 'carrosserie', image: carImg, label: t('categories.items.carrosserie') },
    { id: 'decoration', image: decorImg, label: t('categories.items.decoration') },
  ];

  return (
    <section id="categories" className="container section-padding">
      <div className="section-header">
        <h2 className="title-medium">{t('categories.title')}</h2>
        <div className="title-underline"></div>
      </div>
      
      <div className="categories-visual-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="category-visual-card">
            <div className="cat-img-container">
              <img src={cat.image} alt={cat.label} className="cat-img" />
              <div className="cat-overlay"></div>
            </div>
            <div className="cat-content">
              <h3 className="cat-label">{cat.label}</h3>
              <a href="#contact" className="cat-link">
                {isAr ? "اكتشف المزيد ←" : "Découvrir plus →"}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
