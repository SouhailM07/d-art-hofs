import React from 'react';
import { useTranslation } from 'react-i18next';
import { PaintBucket, TreeDeciduous, Factory, Car, Home } from 'lucide-react';
import '../styles/Categories.css';

const Categories = () => {
  const { t } = useTranslation();

  const categories = [
    { id: 'batiment', icon: <Home size={32} />, label: t('categories.items.batiment') },
    { id: 'bois', icon: <TreeDeciduous size={32} />, label: t('categories.items.bois') },
    { id: 'industrielle', icon: <Factory size={32} />, label: t('categories.items.industrielle') },
    { id: 'carrosserie', icon: <Car size={32} />, label: t('categories.items.carrosserie') },
    { id: 'decoration', icon: <PaintBucket size={32} />, label: t('categories.items.decoration') },
  ];

  return (
    <section id="categories" className="container section-padding">
      <div className="section-header">
        <h2 className="title-medium">{t('categories.title')}</h2>
        <div className="title-underline"></div>
      </div>
      
      <div className="categories-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="category-card">
            <div className="category-icon">
              {cat.icon}
            </div>
            <h3 className="category-label">{cat.label}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
