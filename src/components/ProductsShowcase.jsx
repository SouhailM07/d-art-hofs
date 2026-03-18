import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star, ShoppingCart } from 'lucide-react';
import '../styles/Products.css';

const ProductsShowcase = () => {
  const { t } = useTranslation();

  const products = [
    { id: 1, name: "Vernis Premium Bois", brand: "Venixia", price: "2,500 DA", rating: 5, tag: "Nouveau" },
    { id: 2, name: "Peinture Satinée Royale", brand: "Puma Paint", price: "4,800 DA", rating: 4, tag: "Populaire" },
    { id: 3, name: "Enduit Garnissant", brand: "Rolux", price: "1,200 DA", rating: 5, tag: "-15%" },
    { id: 4, name: "Nuancier Expert 2026", brand: "D'art", price: "Gratuit", rating: 5, tag: "Exclusif" },
  ];

  return (
    <section id="products" className="section-padding bg-gray">
      <div className="container">
        <div className="section-header">
          <h2 className="title-medium">Produits populaires</h2>
          <div className="title-underline"></div>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-placeholder">
                <span className="product-tag">{product.tag}</span>
                <div className="paint-emoji">🎨</div>
              </div>
              <div className="product-info">
                <span className="product-brand">{product.brand}</span>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < product.rating ? "var(--primary)" : "none"} color="var(--primary)" />
                  ))}
                </div>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <button className="add-to-cart">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsShowcase;
