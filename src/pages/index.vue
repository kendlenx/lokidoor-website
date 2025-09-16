<template>
  <div class="container">
    <section id="#" class="image-container">
      <img
        src="/images/salon-featuring.jpg"
        alt="featuring image"
        draggable="false"
      />

      <div class="scroll-down is-hidden-mobile">
        <svg
          width="35px"
          height="100%"
          viewBox="0 0 247 390"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          :style="{
            fillRule: 'evenodd',
            clipRule: 'evenodd',
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            strokeMiterlimit: '1.5',
          }"
        >
          <path
            d="M123.359,79.775l0,72.843"
            class="scroll"
            :style="{ fill: 'none', stroke: '#ffffff', strokeWidth: '20px' }"
          />
          <path
            d="M236.717,123.359c0,-62.565 -50.794,-113.359 -113.358,-113.359c-62.565,0 -113.359,50.794 -113.359,113.359l0,143.237c0,62.565 50.794,113.359 113.359,113.359c62.564,0 113.358,-50.794 113.358,-113.359l0,-143.237Z"
            :style="{ fill: 'none', stroke: '#ffffff', strokeWidth: '20px' }"
          />
        </svg>
      </div>

      <div class="image-text has-text-centered">
        <h1 class="is-size-1-desktop is-size-2-tablet is-size-3-mobile">
          Lokidoor Otomasyon
        </h1>
        <p class="is-size-5 is-size-6-mobile">
          Lokidoor Otomasyon ile güçlü çözümler, güvenli alanlar
        </p>
      </div>
    </section>

    <div class="sections">
      <section class="my-6">
        <h2 class="menu-label is-size-5">Neden biz?</h2>

        <div class="columns is-marginless my-4 is-multiline">
          <Card
            v-for="(card, index) in cards"
            :key="index"
            :card="card"
            :class="{ column: true, 'mx-4': index === 1 }"
          />
        </div>
      </section>

      <section class="my-6" id="hizmetlerimiz">
        <h2 class="menu-label is-size-5">Hizmetlerimiz</h2>

        <div
          class="columns is-marginless mt-4 is-multiline is-justify-content-space-between"
        >
          <Box
            v-for="(box, index) in boxes"
            :key="index"
            :box="box"
            :class="{
              'column is-one-quarter is-marginless is-paddingless pr-2': true,
              'pb-2': index < 4,
            }"
          />
        </div>
      </section>

      <section class="my-6" id="hakkimizda">
        <h2 class="menu-label is-size-5">Hakkımızda</h2>

        <div class="content">
          <p>
Lokidoor Otomasyon olarak, endüstriyel ve kurumsal alanlarda ihtiyaç duyulan çeşitli teknik işlerin üretimi, montajı, bakımı ve onarımı alanlarında profesyonel hizmetler sunmaktayız. 
Sunduğumuz başlıca hizmetler aşağıda bilgilerinize sunulmuştur:
Otomatik Kapı(Kepenk,Fotoselli Kapı vb.)
Elektrik(spot ışıklar,led ışıklar,elektrik tesisatı vb.) 
Alçı-Boya ve Fayans Yapım ve Onarımı 
Sıhhı Tesisat
Mobilya İmalatı ve Montajı 
Raf ve Stand Yapım onarımı
Müşteri memnuniyetini esas alan hizmet anlayışımız ile ihtiyaçlarınıza özel çözümler sunmaktan memnuniyet duyarız. Detaylı bilgi paylaşımı ve iş birliği talepleriniz için bizimle iletişime geçebilirsiniz.
          </p>
        </div>
      </section>

      <section class="my-6" id="galeri">
        <h2 class="menu-label is-size-5">Fotoğraf Galerisi</h2>

        <div class="is-flex-desktop carousel-container">
          <b-carousel :pause-info="false" class="carousel mr-2">
            <b-carousel-item v-for="index in 5" :key="index">
              <span class="carousel-image">
                <img
                  :src="`/images/carousel/image${index}.jpg`"
                  alt="gallery image"
                />
              </span>
            </b-carousel-item>
          </b-carousel>

          <b-carousel :pause-info="false" class="carousel">
            <b-carousel-item v-for="index in 5" :key="index">
              <span class="carousel-image">
                <img
                  :src="`/images/carousel/image${index + 5}.jpg`"
                  alt="gallery image"
                />
              </span>
            </b-carousel-item>
          </b-carousel>
        </div>
      </section>

      <section class="my-6" id="iletisim">
        <h2 class="menu-label is-size-5">İletişim</h2>

        <div class="columns mb-4">
          <div class="column content mb-0">
            <p>
              Bizlere yanda gördüğünüz numaralardan ve sosyal mecrâlardan
              ulaşabilir, haritada belirtilen adresimizi ziyaret ederek her
              zaman bizlere ulaşabilirsiniz.
            </p>

            <small
              >Bağlarbaşı Mahallesi, Fezaaa Caddesi, Numara 4/A, Keçiören/Ankara</small
            >
          </div>

          <div class="column">
            <div class="columns contact">
              <div class="column">
                <div class="is-flex">
                  <b-icon class="mr-2" icon="phone"></b-icon>
                  <a href="tel:05531869146">0 553 186 91 46</a>
                </div>
                <div class="is-flex">
                  <b-icon class="mr-2" icon="phone-classic"></b-icon>
                  <a href="tel:02644182238">0 544 148 97 14</a>
                </div>
              </div>

              <div class="column">
                <div class="is-flex">
                  <b-icon class="mr-2" icon="whatsapp"></b-icon>
                  <a href="https://api.whatsapp.com/send?phone=05531869146"
                    >0 553 186 91 46</a
                  >
                </div>
                <div class="is-flex">
                  <b-icon class="mr-2" icon="instagram"></b-icon>
                  <a href="https://instagram.com/lokidoor" target="_blank"
                    >@lokidoor</a
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <GmapMap
          class="my-6"
          :center="{ lat: 40.685276, lng: 30.622743 }"
          :zoom="17"
          :style="{ width: '100%', height: '300px' }"
        >
          <GmapMarker
            :key="index"
            v-for="(m, index) in markers"
            :position="m.position"
            :clickable="true"
            :draggable="true"
            @click="center = m.position"
          />
        </GmapMap>
      </section>
    </div>

    <Footer></Footer>
  </div>
</template>

<style lang="scss" scoped>
.image-container {
  position: relative;

  img {
    max-height: -webkit-fill-available;
    width: fit-content;
    border-bottom-left-radius: 4px;
    border-bottom-right-radius: 4px;
    filter: blur(2px);
  }

  .image-text {
    width: fit-content;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translateX(-50%) translateY(-50%);

    h1,
    p {
      color: white;
      text-shadow: 2px 2px 10px black;
    }
  }

  .scroll-down {
    position: absolute;
    text-align: center;
    bottom: 3em;
    left: 50%;

    .scroll {
      animation: scroll ease 1.5s infinite;
    }
  }
}

.carousel-container {
  justify-content: space-between;

  .carousel {
    width: 50%;
  }

  img {
    object-fit: cover;
    width: 100%;
    height: 400px;
  }
}

@keyframes scroll {
  0% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(100px);
  }
}

@media only screen and (max-width: 1024px) {
  .image-container {
    top: unset;
    left: unset;
    transform: none;
    bottom: 0;

    img {
      margin-top: 3.25em;
      width: 100%;
    }

    .image-text {
      top: unset;
      left: unset;
      transform: none;
      bottom: 1em;
      line-height: normal;
      left: 50%;
      top: 50%;
      transform: translateY(-25%) translateX(-50%);
    }
  }

  .sections {
    padding: 0 1em 0 1em;
  }

  .contact .is-flex {
    justify-content: center;
  }

  .carousel-container {
    img {
      height: 300px;
    }

    .carousel {
      width: 100%;
    }
  }
}
</style>

<script>
export default {
  data() {
    return {
      markers: [
        {
          position: {
            lat: 40.685276,
            lng: 30.622743,
          },
        },
      ],
      cards: [
        {
          title: "Kurumsal Güç",
          description:
            "Lokidoor Otomasyon, endüstriyel ve kurumsal alanlarda güvenlik sistemleri üretiminde öncüdür.",
          gradient: ["rgba(142, 68, 173, 1.0)", "rgba(142, 68, 173, 0.75)"],
        },
        {
          title: "Uzmanlık ve Tecrübe",
          description:
            "Alanında 2000 yılından itibaret uzman kadromuzla her projeye özel çözümler geliştiriyoruz.",
          gradient: ["rgba(41, 128, 185, 1.0)", "rgba(41, 128, 185, 0.75)"],
        },
        {
          title: "Müşteri Odaklı Yaklaşım",
          description:
            "Müşteri memnuniyetini esas alarak, uzun vadeli iş birliklerine önem veriyoruz.",
          gradient: ["rgba(39, 174, 96, 1.0)", "rgba(39, 174, 96, 0.75)"],
        },
      ],
      boxes: [
        {
          title: "Hangar ve Shelter Kapıları",
          image: "/images/box/dugun_organizasyonu.jpg",
        },
        {
          title: "Blok Yol Bariyerleri",
          image: "/images/box/nisan_organizasyonu.jpg",
        },
        {
          title: "Yangın Kapıları",
          image: "/images/box/kina_gecesi.png",
        },
        {
          title: "Motorlu Kepenkler",
          image: "/images/box/ozel_organizasyonlar.jpg",
        },
        {
          title: "Seksiyonel Kapılar",
          image: "/images/box/yemekli_organizasyon.png",
        },
        {
          title: "Bomba Tahrikli Kapılar",
          image: "/images/box/nikah_organizasyonu.jpg",
        },
        {
          title: "Bariyer Sistemleri",
          image: "/images/box/dogum_gunu_organizasyonu.jpeg",
        },
        {
          title: "Mağaza Teknis ve Mimari İşler",
          image: "/images/box/sunnet_organizasyonu.png",
        },
      ],
    };
  },
};
</script>