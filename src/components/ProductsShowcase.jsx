import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star, MessageCircle, Tag } from 'lucide-react';
import bucketImg from '../assets/paint_bucket.png';
import '../styles/Products.css';

const ProductsShowcase = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const products = [
    { 
      id: 1, 
      name: isAr ? "دهان واجهات فاخر" : "Peinture Façade Premium", 
      brand: "KNDECO", 
      price: "12,500 DA", 
      oldPrice: "14,800 DA",
      rating: 5, 
      tag: isAr ? "الأكثر مبيعاً" : "Top Vente" 
    },
    { 
      id: 2, 
      name: isAr ? "ورنيش خشب ملكي" : "Vernis Bois Royal", 
      brand: "Venixia", 
      price: "3,200 DA", 
      rating: 5, 
      tag: isAr ? "جديد" : "Nouveau" 
    },
    { 
      id: 3, 
      name: isAr ? "طلاء سيارات احترافي" : "Peinture Carrosserie Pro", 
      brand: "Rolux", 
      price: "5,500 DA", 
      oldPrice: "6,200 DA",
      rating: 4, 
      tag: "-15%" 
    },
    { 
      id: 4, 
      name: isAr ? "دهان داخلي حريري" : "Peinture Intérieure Satin", 
      brand: "Puma Paint", 
      price: "8,900 DA", 
      rating: 5, 
      tag: isAr ? "حصري" : "Exclusif" 
    },
  ];

  const getWhatsAppLink = (productName) => {
    const message = `Bonjour, je souhaite commander le produit : ${productName}`;
    return `https://wa.me/213562775827?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="products" className="section-padding bg-gray">
      <div className="container">
        <div className="section-header">
          <h2 className="title-medium">
            {isAr ? "🔥 الأفضل مبيعاً هذا الأسبوع" : "🔥 Top ventes de la semaine"}
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-box">
                <span className="product-tag">{product.tag}</span>
                <img src={bucketImg} alt={product.name} className="product-img" />
              </div>
              <div className="product-info">
                <div className="product-meta">
                  <span className="product-brand">{product.brand}</span>
                  <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill={i < product.rating ? "var(--primary)" : "none"} color="var(--primary)" />
                    ))}
                  </div>
                </div>
                <h3 className="product-name">{product.name}</h3>
                
                <div className="product-pricing">
                  <div className="price-stack">
                    {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
                    <span className="current-price">{product.price}</span>
                  </div>
                </div>

                <a 
                  href={getWhatsAppLink(product.name)} 
                  className="btn btn-secondary btn-sm full-width"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} />
                  <span>{isAr ? "اطلب عبر واتساب" : "Commander via WhatsApp"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsShowcase;
