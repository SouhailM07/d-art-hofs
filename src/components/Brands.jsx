import React from 'react';
import '../styles/Brands.css';

const Brands = () => {
  const brands = [
    { name: "KNDECO", logo: "KN" },
    { name: "Venixia", logo: "VE" },
    { name: "Rolux", logo: "RO" },
    { name: "Puma Paint", logo: "PP" },
    { name: "Craft Paint", logo: "CP" },
  ];

  return (
    <section className="brands-section section-padding">
      <div className="container">
        <h2 className="title-small text-center mb-lg">Nos Marques Partenaires</h2>
        <div className="brands-slider">
          <div className="brands-track">
            {brands.concat(brands).map((brand, i) => (
              <div key={i} className="brand-item">
                <div className="brand-logo-placeholder">{brand.logo}</div>
                <span className="brand-name">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
