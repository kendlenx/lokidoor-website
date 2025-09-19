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
        <h1 class="is-size-1-desktop is-size-2-tablet is-size-3-mobile typing-title">
          <span ref="typingText">{{ currentText }}</span>
          <span class="typing-cursor" :class="{ blink: showCursor }">|</span>
        </h1>
        <p class="is-size-5 is-size-6-mobile hero-subtitle" :class="{ 'fade-in-subtitle': showSubtitle }">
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
            @mouseenter="addMicroAnimation($event.currentTarget, 'micro-bounce')"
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
            @click="addMicroAnimation($event.currentTarget, 'micro-glow')"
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
          <div class="column is-half">
            <div class="content mb-4">
              <p>
                Bizlere aşağıdaki numaralardan ve sosyal mecrâlardan
                ulaşabilir, haritada belirtilen adresimizi ziyaret ederek her
                zaman bizlere ulaşabilirsiniz.
              </p>

              <small
                >Bağlarbaşı Mahallesi, Feza Caddesi, Numara 4/A,
                Keçiören/Ankara</small
              >
            </div>

            <div class="columns contact">
              <div class="column">
                <div class="is-flex mb-3">
                  <b-icon class="mr-2" icon="phone"></b-icon>
                  <a href="tel:05531869146">0 553 186 91 46</a>
                </div>
                <div class="is-flex mb-3">
                  <b-icon class="mr-2" icon="phone-classic"></b-icon>
                  <a href="tel:02644182238">0 544 148 97 14</a>
                </div>
                <div class="is-flex mb-3">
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

          <div class="column is-half">
            <div class="contact-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d764.1872744648759!2d32.878229269653815!3d39.99171202569011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34d74874102af%3A0x426abf458f520e4!2zQmHEn2xhcmJhxZ_EsSwgRmV6YSBTay4gTm86NiwgMDYzMDAgS2XDp2nDtnJlbi9BbmthcmE!5e0!3m2!1str!2str!4v1758142499959!5m2!1str!2str"
                width="100%"
                height="400px"
                style="border: 0; border-radius: 12px;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              >
              </iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
    
    <!-- Floating Action Button -->
    <div class="fab" @click="scrollToTop" :class="{ 'micro-bounce': showFab }" v-show="showFab">
      <svg class="fab-icon icon-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="m18 15-6-6-6 6"/>
      </svg>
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
    
    .typing-title {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2px;
      
      .typing-cursor {
        font-weight: 300;
        opacity: 1;
        animation: none;
        
        &.blink {
          animation: cursor-blink 1s infinite;
        }
      }
    }
    
    .hero-subtitle {
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.8s ease;
      
      &.fade-in-subtitle {
        opacity: 1;
        transform: translateY(0);
      }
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

@keyframes cursor-blink {
  0%, 50% {
    opacity: 1;
  }
  51%, 100% {
    opacity: 0;
  }
}

/* Container improvements for mobile */
.container {
  padding-left: 1rem;
  padding-right: 1rem;
}

.sections {
  padding: 0 1rem;
}

/* Mobile responsive styles */
@media screen and (max-width: 768px) {
  .container {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }
  
  .sections {
    padding: 0 0.75rem;
  }

  .image-container {
    margin-bottom: 2rem;
    
    img {
      width: 100%;
      margin-top: 4rem;
      border-radius: 12px;
    }

    .image-text {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translateX(-50%) translateY(-50%);
      text-align: center;
      padding: 0 1rem;
      
      h1 {
        font-size: clamp(1.4rem, 4vw, 1.8rem) !important;
        line-height: 1.2;
        margin-bottom: 0.5rem;
        word-wrap: break-word;
        overflow-wrap: break-word;
        
        &.typing-title {
          flex-direction: column;
          gap: 0;
        }
      }
      
      p {
        font-size: clamp(0.85rem, 3vw, 1rem) !important;
        line-height: 1.4;
        word-wrap: break-word;
        overflow-wrap: break-word;
      }
    }
  }

  /* Cards section mobile */
  .columns.is-multiline {
    margin: 0 !important;
    
    .column {
      padding: 0.5rem !important;
      
      &.mx-4 {
        margin: 0 !important;
      }
    }
  }

  /* Services grid mobile - Optimized 2x4 layout */
  .columns.is-justify-content-space-between {
    margin: 0 !important;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.75rem;
    
    .column.is-one-quarter {
      width: calc(50% - 0.375rem) !important;
      flex: none !important;
      margin-bottom: 0.75rem;
      padding: 0 !important;
      
      &.pr-2 {
        padding: 0 !important;
      }
      
      &.pb-2 {
        margin-bottom: 0.75rem;
      }
      
      // Last row items don't need bottom margin
      &:nth-last-child(-n+2) {
        margin-bottom: 0;
      }
    }
  }

  /* Contact section mobile */
  .columns.fade-in {
    .column.is-half {
      width: 100% !important;
      flex: none !important;
      padding: 0.75rem !important;
      
      &:first-child {
        margin-bottom: 1.5rem;
      }
    }
  }

  .contact .is-flex {
    justify-content: flex-start;
    margin-bottom: 1rem;
  }

  .contact-map {
    margin-top: 0;
    
    iframe {
      height: 250px !important;
      border-radius: 8px;
    }
  }

  /* Gallery carousel mobile */
  .carousel-container {
    padding: 0;
    
    .carousel {
      height: 250px;
    }
    
    img {
      height: 250px;
    }
  }

  /* Typography mobile */
  .menu-label {
    font-size: 1.25rem !important;
    margin-bottom: 1rem !important;
  }
  
  .content {
    font-size: 0.95rem;
    line-height: 1.6;
    
    p {
      margin-bottom: 1rem;
    }
    
    ul {
      margin-left: 1rem;
      
      li {
        margin-bottom: 0.5rem;
      }
    }
  }

  /* Section spacing mobile */
  .my-6 {
    margin-top: 2rem !important;
    margin-bottom: 2rem !important;
  }
}

/* Extra small screens (iPhone SE, etc.) */
@media screen and (max-width: 375px) {
  /* Services grid for very small screens */
  .columns.is-justify-content-space-between {
    gap: 0.5rem;
    
    .column.is-one-quarter {
      width: calc(50% - 0.25rem) !important;
      margin-bottom: 0.5rem;
    }
  }
  
  /* Reduce section padding on very small screens */
  .sections {
    padding: 0 0.5rem;
  }
  
  .container {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
}

/* Tablet responsive styles */
@media screen and (min-width: 769px) and (max-width: 1024px) {
  .image-container {
    img {
      width: 90%;
      margin-top: 4rem;
    }

    .image-text {
      h1 {
        font-size: 2.2rem !important;
      }
      
      p {
        font-size: 1.1rem !important;
      }
    }
  }

  .sections {
    padding: 0 2rem;
  }

  .columns.is-justify-content-space-between {
    .column.is-one-quarter {
      width: 48% !important;
      margin-bottom: 1rem;
    }
  }

  .contact-map iframe {
    height: 350px;
  }
}
</style>

<script>
export default {
  data() {
    return {
      currentText: '',
      fullText: 'Lokidoor Otomasyon',
      typingIndex: 0,
      showCursor: true,
      showSubtitle: false,
      typingSpeed: 120,
      showFab: false,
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
            "Alanında 2000 yılından itibaren uzman kadromuzla her projeye özel çözümler geliştiriyoruz.",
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
  mounted() {
    // Start typing animation after a short delay
    setTimeout(() => {
      this.startTyping();
    }, 800);
    
    // Add scroll listener for FAB
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    startTyping() {
      const typeNextChar = () => {
        if (this.typingIndex < this.fullText.length) {
          this.currentText += this.fullText.charAt(this.typingIndex);
          this.typingIndex++;
          setTimeout(typeNextChar, this.typingSpeed);
        } else {
          // Typing finished, show subtitle
          setTimeout(() => {
            this.showSubtitle = true;
          }, 500);
          
          // Stop cursor blinking after subtitle appears
          setTimeout(() => {
            this.showCursor = false;
          }, 2000);
        }
      };
      
      typeNextChar();
    },
    handleScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      this.showFab = scrollTop > 300
      
      // Update scroll progress for top bar
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollProgress = Math.min(Math.max((scrollTop / scrollHeight) * 100, 0), 100)
      
      // Update CSS custom property for progress bar
      document.documentElement.style.setProperty('--scroll-progress', `${scrollProgress}%`)
      
      // Add subtle animation when reaching milestones
      if (scrollProgress >= 25 && scrollProgress < 26) {
        this.triggerProgressMilestone()
      }
      if (scrollProgress >= 50 && scrollProgress < 51) {
        this.triggerProgressMilestone()
      }
      if (scrollProgress >= 75 && scrollProgress < 76) {
        this.triggerProgressMilestone()
      }
      if (scrollProgress >= 100) {
        this.triggerProgressComplete()
      }
    },
    scrollToTop() {
      // Add micro animation with null check
      const fab = document.querySelector('.fab')
      if (fab) {
        fab.classList.add('micro-glow')
        setTimeout(() => {
          if (fab && fab.classList) {
            fab.classList.remove('micro-glow')
          }
        }, 1500)
      }
      
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    addMicroAnimation(element, animationType) {
      if (element && element.classList) {
        element.classList.add(animationType)
        setTimeout(() => {
          if (element && element.classList) {
            element.classList.remove(animationType)
          }
        }, 600)
      }
    },
    triggerProgressMilestone() {
      // Add a subtle pulse to the progress bar on milestones
      document.documentElement.style.setProperty('--progress-pulse', '1')
      setTimeout(() => {
        document.documentElement.style.setProperty('--progress-pulse', '0')
      }, 300)
    },
    triggerProgressComplete() {
      // Add completion glow effect
      document.documentElement.style.setProperty('--progress-complete', '1')
      setTimeout(() => {
        document.documentElement.style.setProperty('--progress-complete', '0')
      }, 1000)
    }
  }
};
</script>
