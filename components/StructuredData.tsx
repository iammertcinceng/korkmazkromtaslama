export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "MSA KORKMAZ",
    "description": "Silindirik Taşlama ve Sert Krom Kaplama Hizmetleri - Konya'da 7/24 endüstriyel çözümler",
    "url": "https://korkmazkromtaslama.com.tr",
    "telephone": "+905304152708",
    "email": "krkmzaa994@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Konya",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 37.8713,
      "longitude": 32.4846
    },
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$",
    "image": "https://korkmazkromtaslama.com.tr/logo.svg",
    "sameAs": [
      "https://wa.me/905304152708"
    ],
    "services": [
      {
        "@type": "Service",
        "name": "Silindirik Taşlama",
        "description": "Hassas silindirik taşlama işlemleri ile mikron seviyesinde yüzey kalitesi ve ölçü tamlığı"
      },
      {
        "@type": "Service", 
        "name": "Sert Krom Kaplama",
        "description": "Yüksek aşınma direnci ve korozyon koruması için endüstriyel standartlarda sert krom kaplama"
      },
      {
        "@type": "Service",
        "name": "Torna İşleri",
        "description": "Her türlü makine parçası imalatı, revizyonu ve talaşlı imalat çözümleri"
      },
      {
        "@type": "Service",
        "name": "Polisaj & Honlama",
        "description": "Yüzey pürüzsüzlüğü ve parlaklık için profesyonel polisaj ve honlama işlemleri"
      }
    ],
    "areaServed": {
      "@type": "Place",
      "name": "Konya, Türkiye"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Endüstriyel Hizmetler",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Acil Teknik Destek",
            "description": "24 saat kesintisiz teknik hizmet ve acil müdahale"
          }
        }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData)
      }}
    />
  );
}
