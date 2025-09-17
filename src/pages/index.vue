<template>
  <div class="container">
    <section id="#" class="image-container">
      <img src="/images/main.png" alt="featuring image" draggable="false" />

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
            <strong>Lokidoor Otomasyon</strong> olarak, 2000 yılından itibaren
            endüstriyel ve kurumsal alanlarda ihtiyaç duyulan çeşitli teknik
            işlerin üretimi, montajı, bakımı ve onarımı alanlarında profesyonel
            hizmetler sunmaktayız. Yılların verdiği tecrübe ve uzman kadromuz
            ile projelerinizi en güvenli ve kaliteli şekilde hayata geçiriyoruz.
          </p>
          <p>Sunduğumuz başlıca hizmetler:</p>
          <ul>
            <li>
              <strong>Kapı Sistemleri:</strong> Kepenk, fotoselli kapı, otomatik
              kapılar ve özel çözümler.
            </li>
            <li>
              <strong>Elektrik İşleri:</strong> Spot ışıklar, LED aydınlatmalar,
              elektrik tesisatı ve bakım hizmetleri.
            </li>
            <li>
              <strong>Alçı-Boya ve Fayans:</strong> İç ve dış mekan alçı, boya
              uygulamaları ve fayans yapım/onarımları.
            </li>
            <li>
              <strong>Sıhhi Tesisat:</strong> Profesyonel tesisat kurulumu,
              bakım ve onarım hizmetleri.
            </li>
            <li>
              <strong>Mobilya İmalatı ve Montajı:</strong> Özel tasarım
              mobilyalar, montaj ve onarım.
            </li>
            <li>
              <strong>Raf ve Stand Sistemleri:</strong> Üretim, montaj ve onarım
              hizmetleri.
            </li>
          </ul>
          <p>
            Müşteri memnuniyetini esas alan hizmet anlayışımızla, her projemize
            özel çözümler sunuyoruz. Kullanılan malzemelerimiz yüksek kalite
            standartlarına uygun olup, işçilik ve güvence konusunda titizlikle
            çalışıyoruz. Ayrıca, ihtiyaçlarınıza uygun projelendirme ve
            danışmanlık hizmetlerimizle, size en verimli çözümleri sunmayı
            hedefliyoruz.
          </p>
          <p>
            Geçmişte birçok kurumsal ve endüstriyel projede edindiğimiz deneyim,
            bizlere güvenilir bir çözüm ortağı olma yetkinliği kazandırmıştır.
            Detaylı bilgi paylaşımı ve iş birliği talepleriniz için bizimle
            iletişime geçebilirsiniz; projenize değer katacak çözümleri birlikte
            geliştirebiliriz.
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
        </div>
      </section>

      <section class="my-6" id="iletisim">
        <h2 class="menu-label is-size-5">İletişim</h2>

        <div class="columns mb-4 fade-in">
          <div class="column content mb-0">
            <p>
              Bizlere yanda gördüğünüz numaralardan ve sosyal mecrâlardan
              ulaşabilir, haritada belirtilen adresimizi ziyaret ederek her
              zaman bizlere ulaşabilirsiniz.
            </p>

            <small
              >Bağlarbaşı Mahallesi, Feza Caddesi, Numara 4/A,
              Keçiören/Ankara</small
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
                  <b-icon class="mr-2" icon="email-outline"></b-icon>
                  <a href="mailto:mehmet@lokidoor.com" target="_blank"
                    >mehmet@lokidoor.com</a
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="contact-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d764.1872744648759!2d32.878229269653815!3d39.99171202569011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34d74874102af%3A0x426abf458f520e4!2zQmHEn2xhcmJhxZ_EsSwgRmV6YSBTay4gTm86NiwgMDYzMDAgS2XDp2nDtnJlbi9BbmthcmE!5e0!3m2!1str!2str!4v1758142499959!5m2!1str!2str"
            width="1330px"
            height="400px"
            style="border: 0"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          >
          </iframe>
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.image-container {
  position: relative;

  img {
    width: 82%;
    position: relative;
    top: 50%;
    left: 50%;
    transform: translateX(-50%) translateY(0%);
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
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
    object-fit: cover;
    width: 100%;
    height: 480px;
  }

  img {
    object-fit: cover;
    width: 100%;
    height: 480px;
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
          title: "Hangar Kapıları",
          image: "/images/box/hangar2.jpg",
        },
        {
          title: "Shelter Kapıları",
          image: "/images/box/shelter.jpg",
        },
        {
          title: "Blok Yol Bariyerleri",
          image: "/images/box/blok.jpeg",
        },
        {
          title: "Yangın Kapıları",
          image: "/images/box/yangin.jpg",
        },
        {
          title: "Motorlu Kepenkler",
          image: "/images/box/kepenk.jpg",
        },
        {
          title: "Seksiyonel Kapılar",
          image: "/images/box/seksiyonel.jpg",
        },
        {
          title: "Bomba Tahrikli Kapılar",
          image: "/images/box/bomba.jpg",
        },
        {
          title: "Bariyer Sistemleri",
          image: "/images/box/bariyer.jpg",
        },
      ],
    };
  },
};
</script>
