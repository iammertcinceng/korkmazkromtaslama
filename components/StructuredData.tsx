export default function StructuredData() {
  // LocalBusiness Schema - Ana işletme bilgileri
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://korkmazkromtaslama.com.tr",
    "name": "MSA KORKMAZ Silindirik Taşlama ve Sert Krom Kaplama",
    "alternateName": "MSA KORKMAZ",
    "description": "Konya'da silindirik taşlama, sert krom kaplama, torna ve polisaj işlerinizde profesyonel çözüm ortağınız. 7/24 hizmet, endüstriyel standartlarda kalite.",
    "url": "https://korkmazkromtaslama.com.tr",
    "telephone": "+905304152708",
    "email": "krkmzaa994@gmail.com",
    "image": "https://korkmazkromtaslama.com.tr/logo.svg",
    "logo": "https://korkmazkromtaslama.com.tr/logo.svg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Fevzi Çakmak Mahallesi, 10768. Sokak, L Blok No: 28F, G",
      "addressLocality": "Karatay",
      "addressRegion": "Konya",
      "postalCode": "42000",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 37.9366997,
      "longitude": 32.5787439
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "19:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "00:00",
        "closes": "00:00",
        "description": "Acil durumlar için 7/24 ulaşılabilir"
      }
    ],
    "priceRange": "₺₺",
    "currenciesAccepted": "TRY",
    "paymentAccepted": "Nakit, Havale, Kredi Kartı",
    "areaServed": [
      {
        "@type": "City",
        "name": "Konya"
      },
      {
        "@type": "AdministrativeArea",
        "name": "İç Anadolu Bölgesi"
      }
    ],
    "sameAs": [
      "https://wa.me/905304152708",
      "https://www.instagram.com/korkmazkromtaslama",
      "https://www.facebook.com/korkmazkromtaslama"
    ],
    "founder": {
      "@type": "Person",
      "name": "İbrahim Korkmaz",
      "jobTitle": "Kurucu"
    },
    "employee": [
      {
        "@type": "Person",
        "name": "Abdullah Korkmaz",
        "jobTitle": "Teknik Yönetici"
      },
      {
        "@type": "Person",
        "name": "Muammer Korkmaz",
        "jobTitle": "Üretim Yöneticisi"
      }
    ],
    "knowsAbout": [
      "Silindirik Taşlama",
      "Sert Krom Kaplama",
      "CNC Torna",
      "Polisaj",
      "Honlama",
      "Makine İmalatı"
    ],
    "slogan": "7/24 Endüstriyel Hizmet",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "47"
    }
  };

  // Service Schema - Hizmetler
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Endüstriyel Taşlama ve Kaplama Hizmetleri",
    "provider": {
      "@type": "LocalBusiness",
      "name": "MSA KORKMAZ"
    },
    "areaServed": {
      "@type": "City",
      "name": "Konya"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "MSA KORKMAZ Hizmet Kataloğu",
      "itemListElement": [
        {
          "@type": "OfferCatalog",
          "name": "Silindirik Taşlama",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Hassas Silindirik Taşlama",
                "description": "±0.001mm toleranslı mikron seviyesinde hassas silindirik taşlama işlemleri"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Otomotiv Parça Taşlama",
                "description": "Piston, krank mili, subap ve motor parçaları taşlama"
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Sert Krom Kaplama",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Endüstriyel Sert Krom Kaplama",
                "description": "25-1000 mikron kalınlığında yüksek aşınma dirençli sert krom kaplama"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Hidrolik Mil Kromlama",
                "description": "Hidrolik silindir ve mil kromlama hizmetleri"
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "CNC ve Torna Hizmetleri",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "CNC Torna İşleme",
                "description": "Mazak, DMG Mori, Haas CNC tezgahlarıyla hassas torna işleme"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "CNC Milling",
                "description": "3, 4 ve 5 eksenli CNC milling hizmetleri"
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Polisaj ve Honlama",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Profesyonel Polisaj",
                "description": "Ra 0.1μm yüzey kalitesinde polisaj işlemleri"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Silindir Honlama",
                "description": "Hassas silindir honlama ve superfinishing"
              }
            }
          ]
        }
      ]
    }
  };

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MSA KORKMAZ",
    "url": "https://korkmazkromtaslama.com.tr",
    "logo": "https://korkmazkromtaslama.com.tr/logo.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+905304152708",
      "contactType": "customer service",
      "availableLanguage": "Turkish",
      "areaServed": "TR"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema)
        }}
      />
    </>
  );
}
