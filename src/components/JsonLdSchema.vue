<template>
  <!-- This component is invisible but provides structured data for SEO -->
</template>

<script>
export default {
  name: 'JsonLdSchema',
  head() {
    return {
      script: [
        {
          type: 'application/ld+json',
          json: {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://www.lokidoor.com/#organization",
            "name": "Lokidoor Otomasyon",
            "alternateName": ["Lokidoor", "Lokidoor Ankara"],
            "description": "Ankara'da otomatik kapı, kepenk, bariyer sistemleri kurulumu ve bakımı. 23+ yıl tecrübe, 250+ proje, %100 müşteri memnuniyeti.",
            "url": "https://www.lokidoor.com",
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.lokidoor.com/images/logo.png",
              "width": 200,
              "height": 200
            },
            "image": [
              "https://www.lokidoor.com/images/lokidoor-og-image.jpg",
              "https://www.lokidoor.com/images/main.png"
            ],
            "telephone": "+905531869146",
            "email": "mehmet@lokidoor.com",
            "foundingDate": "2000",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Bağlarbaşı Mahallesi, Feza Caddesi, No: 4/A",
              "addressLocality": "Keçiören",
              "addressRegion": "Ankara",
              "postalCode": "06300",
              "addressCountry": "TR"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 39.9917266,
              "longitude": 32.8782293
            },
            "openingHours": "Mo-Su 00:00-24:00",
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+905531869146",
                "contactType": "customer service",
                "areaServed": "TR",
                "availableLanguage": "Turkish",
                "hoursAvailable": "Mo-Su 00:00-24:00"
              },
              {
                "@type": "ContactPoint",
                "telephone": "+905441489714",
                "contactType": "technical support",
                "areaServed": "TR",
                "availableLanguage": "Turkish",
                "hoursAvailable": "Mo-Su 00:00-24:00"
              }
            ],
            "sameAs": [
              "https://www.facebook.com/lokidoor",
              "https://www.instagram.com/lokidoor",
              "https://wa.me/905531869146"
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5.0",
              "reviewCount": "47",
              "bestRating": "5",
              "worstRating": "1"
            },
            "priceRange": "₺₺",
            "paymentAccepted": "Cash, Credit Card, Bank Transfer",
            "currenciesAccepted": "TRY",
            "serviceArea": {
              "@type": "GeoCircle",
              "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": 39.9917266,
                "longitude": 32.8782293
              },
              "geoRadius": "50000"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Lokidoor Otomasyon Hizmetleri",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Otomatik Kapı Sistemleri",
                    "description": "Hangar kapıları, shelter kapıları, seksiyonel kapılar, yangın kapıları kurulumu ve bakımı"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Kepenk Sistemleri",
                    "description": "Motorlu kepenk kurulumu, bakımı ve onarımı"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Bariyer Sistemleri",
                    "description": "Blok yol bariyerleri, bariyer sistemleri kurulumu"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Elektrik Tesisatı",
                    "description": "Spot ışıklar, LED aydınlatma, elektrik tesisatı kurulumu"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Sıhhi Tesisat",
                    "description": "Profesyonel tesisat kurulumu, bakım ve onarım hizmetleri"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Mobilya İmalatı",
                    "description": "Özel tasarım mobilya üretimi ve montajı"
                  }
                }
              ]
            }
          }
        },
        // Organization Schema
        {
          type: 'application/ld+json',
          json: {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://www.lokidoor.com/#organization",
            "name": "Lokidoor Otomasyon",
            "url": "https://www.lokidoor.com",
            "logo": "https://www.lokidoor.com/images/logo.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+905531869146",
              "contactType": "customer service"
            },
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Bağlarbaşı Mahallesi, Feza Caddesi, No: 4/A",
              "addressLocality": "Keçiören",
              "addressRegion": "Ankara",
              "postalCode": "06300",
              "addressCountry": "TR"
            }
          }
        },
        // WebSite Schema
        {
          type: 'application/ld+json',
          json: {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://www.lokidoor.com/#website",
            "url": "https://www.lokidoor.com",
            "name": "Lokidoor Otomasyon",
            "description": "Ankara'da otomatik kapı, kepenk, bariyer sistemleri kurulumu ve bakımı",
            "publisher": {
              "@id": "https://www.lokidoor.com/#organization"
            },
            "inLanguage": "tr-TR"
          }
        }
      ]
    }
  }
}
</script>