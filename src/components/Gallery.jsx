import React from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/Gallery.css';

const Gallery = () => {
  const { t } = useTranslation();

  const items = [
    { id: 1, title: "Décoration de Salon", category: "Intérieur" },
    { id: 2, title: "Peinture Façade Villa", category: "Extérieur" },
    { id: 3, title: "Nuances Modernes", category: "Produits" },
    { id: 4, title: "Rénovation Cuisine", category: "Intérieur" },
    { id: 5, title: "Entrepôt Industriel", category: "Pro" },
    { id: 6, title: "Effet Marbré", category: "Décoratif" },
  ];

  return (
    <section id="gallery" className="section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="title-medium">{t('gallery.title')}</h2>
          <div className="title-underline"></div>
        </div>

        <div className="gallery-grid">
          {items.map((item) => (
            <div key={item.id} className="gallery-item">
              <div className="gallery-img-placeholder">
                <div className="gallery-overlay">
                  <span className="gallery-cat">{item.category}</span>
                  <h3 className="gallery-title">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
