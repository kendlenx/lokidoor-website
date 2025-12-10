<template>
  <div class="container">
    <!-- JSON-LD Structured Data for SEO -->
    <JsonLdSchema />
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
      <!-- Stats Counter Section -->
      <section class="stats-section my-6">
        <div class="stats-container">
          <div class="stat-item" v-for="(stat, index) in stats" :key="index">
            <div class="stat-number" :ref="'statNumber' + index">{{ stat.displayValue }}</div>
            <div class="stat-label">{{ stat.label }}</div>
            <div class="stat-icon">
              <b-icon :icon="stat.icon" size="is-large"></b-icon>
            </div>
          </div>
        </div>
      </section>
      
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
              <strong>Hangar Kapıları:</strong> Geniş açıklıklar için yüksek
              güvenlikli endüstriyel kapı çözümleri.
            </li>
            <li>
              <strong>Shelter Kapıları:</strong> Lojistik ve yükleme alanları
              için hava ve ısı yalıtımlı kapılar.
            </li>
            <li>
              <strong>Blok Yol Bariyerleri:</strong> Araç giriş-çıkış kontrolü
              için hidrolik bariyer sistemleri.
            </li>
            <li>
              <strong>Yangın Kapıları:</strong> Yönetmeliklere uygun, yangına
              dayanımlı güvenlik kapıları.
            </li>
            <li>
              <strong>Motorlu Kepenkler:</strong> Otomatik kepenk kurulumu,
              uzaktan kontrol ve bakım.
            </li>
            <li>
              <strong>Seksiyonel Kapılar:</strong> Endüstriyel panel kapılarla
              hızlı ve verimli geçiş çözümleri.
            </li>
            <li>
              <strong>Bomba Tahrikli Kapılar:</strong> Yüksek güvenlik gerektiren
              alanlar için patlamaya dayanıklı kapılar.
            </li>
            <li>
              <strong>Bariyer Sistemleri:</strong> Kollu bariyer, road blocker
              ve turnike entegrasyonları.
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
        
        <div class="contact-intro mb-5">
          <p class="contact-description">
            Projeleriniz için profesyonel çözümler sunmaya hazırız. 
            Bizimle iletişime geçin, size en uygun çözümü birlikte bulalım.
          </p>
        </div>

        <div class="columns mb-4 fade-in">
          <div class="column is-half">
            <div class="contact-card">
              <div class="contact-card-header">
                <h3 class="contact-card-title">Hemen İletişime Geçin</h3>
                <p class="contact-card-subtitle">Size nasıl yardımcı olabiliriz?</p>
              </div>
              
              <!-- Quick Action Buttons -->
              <div class="quick-actions mb-4">
                <a href="tel:+905531869146" class="action-button call-button">
                  <b-icon icon="phone" size="is-small"></b-icon>
                  <span>Hemen Ara</span>
                </a>
                <a href="https://wa.me/905531869146?text=Merhaba,%20Lokidoor%20Otomasyon%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." 
                   target="_blank" class="action-button whatsapp-button">
                  <b-icon icon="whatsapp" size="is-small"></b-icon>
                  <span>WhatsApp</span>
                </a>
              </div>
              
              <!-- Contact Details -->
              <div class="contact-details">
                <div class="contact-item">
                  <div class="contact-icon">
                    <b-icon icon="phone" size="is-small"></b-icon>
                  </div>
                  <div class="contact-info">
                    <a href="tel:+905531869146" class="contact-link">0 553 186 91 46</a>
                    <span class="contact-label">Mobil</span>
                  </div>
                </div>
                
                <div class="contact-item">
                  <div class="contact-icon">
                    <b-icon icon="phone-classic" size="is-small"></b-icon>
                  </div>
                  <div class="contact-info">
                    <a href="tel:+905441489714" class="contact-link">0 544 148 97 14</a>
                    <span class="contact-label">Mobil 2</span>
                  </div>
                </div>
                
                <div class="contact-item">
                  <div class="contact-icon whatsapp-icon">
                    <b-icon icon="whatsapp" size="is-small"></b-icon>
                  </div>
                  <div class="contact-info">
                    <a href="https://wa.me/905531869146?text=Merhaba,%20Lokidoor%20Otomasyon%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." 
                       target="_blank" class="contact-link">0 553 186 91 46</a>
                    <span class="contact-label">WhatsApp</span>
                  </div>
                </div>
                
                <div class="contact-item">
                  <div class="contact-icon">
                    <b-icon icon="email-outline" size="is-small"></b-icon>
                  </div>
                  <div class="contact-info">
                    <a href="mailto:mehmet@lokidoor.com" target="_blank" class="contact-link">mehmet@lokidoor.com</a>
                    <span class="contact-label">E-posta</span>
                  </div>
                </div>
                
                <div class="contact-item">
                  <div class="contact-icon">
                    <b-icon icon="map-marker" size="is-small"></b-icon>
                  </div>
                  <div class="contact-info">
                    <span class="contact-link address-text">Bağlarbaşı Mahallesi, Feza Caddesi, No: 4/A</span>
                    <span class="contact-label">Keçiören/Ankara</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="column is-half">
            <div class="map-container">
              <div class="map-header">
                <h4 class="map-title">Ofisimizi Ziyaret Edin</h4>
                <p class="map-address">Bağlarbaşı Mahallesi, Feza Caddesi, No: 4/A, Keçiören/Ankara</p>
              </div>
              <div class="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d764.1872744648759!2d32.878229269653815!3d39.99171202569011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34d74874102af%3A0x426abf458f520e4!2zQmHEn2xhcmJhxZ_EsSwgRmV6YSBTay4gTm86NiwgMDYzMDAgS2XDp2nDtnJlbi9BbmthcmE!5e0!3m2!1str!2str!4v1758142499959!5m2!1str!2str"
                  width="100%"
                  height="400px"
                  style="border: 0;"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  title="Lokidoor Otomasyon Ofis Konumu"
                >
                </iframe>
              </div>
              <div class="map-actions">
                <a href="https://www.google.com/maps/dir//Bağlarbaşı+Mahallesi,+Feza+Sk.+No:4,+06300+Keçiören%2FAnkara/@39.9917266,32.8782293,17z" 
                   target="_blank" class="map-button directions-button">
                  <b-icon icon="directions" size="is-small"></b-icon>
                  <span>Yol Tarifi Al</span>
                </a>
                <a href="https://www.google.com/maps/place/Bağlarbaşı+Mahallesi,+Feza+Sk.+No:4,+06300+Keçiören%2FAnkara/@39.9917266,32.8782293,17z" 
                   target="_blank" class="map-button view-button">
                  <b-icon icon="map-marker" size="is-small"></b-icon>
                  <span>Haritada Gör</span>
                </a>
              </div>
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

/* Contact Section Redesign */
.contact-intro {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.contact-description {
  font-size: 1.1rem;
  color: #64748b;
  line-height: 1.6;
  margin: 0;
  
  @media(max-width: 768px) {
    font-size: 1rem;
  }
}

.contact-card {
  background: rgba(255,255,255,0.8);
  border-radius: 24px;
  padding: 2rem;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.3);
  box-shadow: 0 8px 32px rgba(15,23,42,0.08);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 12px 40px rgba(15,23,42,0.12);
  }
  
  @media(max-width: 768px) {
    padding: 1.5rem;
    border-radius: 20px;
  }
}

.contact-card-header {
  text-align: center;
  margin-bottom: 2rem;
  
  @media(max-width: 768px) {
    margin-bottom: 1.5rem;
  }
}

.contact-card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #07124b;
  margin-bottom: 0.5rem;
  
  @media(max-width: 768px) {
    font-size: 1.25rem;
  }
}

.contact-card-subtitle {
  color: #64748b;
  font-size: 1rem;
  margin: 0;
  
  @media(max-width: 768px) {
    font-size: 0.9rem;
  }
}

/* Quick Action Buttons */
.quick-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  justify-content: center;
  
  @media(max-width: 768px) {
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }
}

.action-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 12px 20px;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid transparent;
  min-width: 120px;
  justify-content: center;
  
  @media(max-width: 768px) {
    padding: 10px 16px;
    font-size: 0.85rem;
    min-width: 110px;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
  
  &:active {
    transform: translateY(0);
  }
}

.call-button {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  
  &:hover {
    background: linear-gradient(135deg, #059669, #047857);
    color: white;
  }
}

.whatsapp-button {
  background: linear-gradient(135deg, #25d366, #128c7e);
  color: white;
  
  &:hover {
    background: linear-gradient(135deg, #128c7e, #0d7a6b);
    color: white;
  }
}

/* Contact Details */
.contact-details {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255,255,255,0.5);
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    background: rgba(255,255,255,0.8);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(15,23,42,0.1);
  }
  
  @media(max-width: 768px) {
    padding: 0.875rem;
    gap: 0.875rem;
  }
}

.contact-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, rgba(4,102,255,0.1), rgba(0,180,255,0.05));
  border-radius: 12px;
  color: #0466ff;
  flex-shrink: 0;
  transition: all 0.3s ease;
  
  .contact-item:hover & {
    background: linear-gradient(135deg, rgba(4,102,255,0.2), rgba(0,180,255,0.1));
    transform: scale(1.05);
  }
  
  @media(max-width: 768px) {
    width: 40px;
    height: 40px;
  }
}

.whatsapp-icon {
  background: linear-gradient(135deg, rgba(37,211,102,0.1), rgba(18,140,126,0.05));
  color: #25d366;
  
  .contact-item:hover & {
    background: linear-gradient(135deg, rgba(37,211,102,0.2), rgba(18,140,126,0.1));
  }
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
}

.contact-link {
  color: #07124b;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.3s ease;
  word-break: break-word;
  
  &:hover {
    color: #0466ff;
  }
  
  &.address-text {
    cursor: default;
    line-height: 1.4;
    
    &:hover {
      color: #07124b;
    }
  }
  
  @media(max-width: 768px) {
    font-size: 0.95rem;
  }
}

.contact-label {
  color: #64748b;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
  margin: 0;
}

/* Stats Counter Section */
.stats-section {
  background: linear-gradient(135deg, rgba(4,102,255,0.03), rgba(0,180,255,0.05));
  border-radius: 24px;
  padding: 3rem 2rem;
  margin: 3rem 0;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.2);
  
  @media(max-width: 768px) {
    padding: 2rem 1rem;
    margin: 2rem 0;
    border-radius: 20px;
  }
}

.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
  
  @media(max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  @media(max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.stat-item {
  text-align: center;
  position: relative;
  padding: 1.5rem;
  background: rgba(255,255,255,0.7);
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(15,23,42,0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(255,255,255,0.3);
  backdrop-filter: blur(20px);
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(15,23,42,0.12);
  }
  
  @media(max-width: 768px) {
    padding: 1.25rem 1rem;
  }
}

.stat-number {
  font-size: 3rem;
  font-weight: 800;
  line-height: 1;
  background: linear-gradient(135deg, #0466ff, #00b4ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
  
  @media(max-width: 768px) {
    font-size: 2.5rem;
  }
  
  @media(max-width: 480px) {
    font-size: 2.2rem;
  }
}

.stat-label {
  font-size: 1rem;
  font-weight: 600;
  color: #07124b;
  margin-bottom: 1rem;
  line-height: 1.3;
  
  @media(max-width: 768px) {
    font-size: 0.9rem;
    margin-bottom: 0.75rem;
  }
}

.stat-icon {
  position: absolute;
  top: 1rem;
  right: 1rem;
  opacity: 0.2;
  color: #0466ff;
  transition: all 0.3s ease;
  
  .stat-item:hover & {
    opacity: 0.4;
    transform: scale(1.1);
  }
  
  @media(max-width: 768px) {
    top: 0.75rem;
    right: 0.75rem;
  }
}

/* Enhanced Map Container */
.map-container {
  background: rgba(255,255,255,0.7);
  border-radius: 20px;
  padding: 1.5rem;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.3);
  box-shadow: 0 8px 32px rgba(15,23,42,0.08);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 12px 40px rgba(15,23,42,0.12);
  }
  
  @media(max-width: 768px) {
    padding: 1rem;
    border-radius: 16px;
  }
}

.map-header {
  margin-bottom: 1rem;
}

.map-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #07124b;
  margin-bottom: 0.5rem;
  
  @media(max-width: 768px) {
    font-size: 1.1rem;
  }
}

.map-address {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.4;
  margin: 0;
}

.contact-map {
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 1rem;
  box-shadow: 0 4px 20px rgba(15,23,42,0.1);
  
  iframe {
    border-radius: 16px;
    transition: all 0.3s ease;
  }
  
  @media(max-width: 768px) {
    border-radius: 12px;
    
    iframe {
      border-radius: 12px;
      height: 280px !important;
    }
  }
}

.map-actions {
  display: flex;
  gap: 0.75rem;
  
  @media(max-width: 768px) {
    flex-direction: column;
    gap: 0.5rem;
  }
}

.map-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 10px 16px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.85rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex: 1;
  justify-content: center;
  
  &:hover {
    transform: translateY(-2px);
  }
}

.directions-button {
  background: linear-gradient(135deg, #0466ff, #0284c7);
  color: white;
  
  &:hover {
    background: linear-gradient(135deg, #0284c7, #0369a1);
    color: white;
    box-shadow: 0 8px 25px rgba(4,102,255,0.3);
  }
}

.view-button {
  background: rgba(4,102,255,0.1);
  color: #0466ff;
  border: 1px solid rgba(4,102,255,0.2);
  
  &:hover {
    background: rgba(4,102,255,0.15);
    color: #0369a1;
    border-color: rgba(4,102,255,0.3);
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
import JsonLdSchema from '~/components/JsonLdSchema.vue'

export default {
  components: {
    JsonLdSchema
  },
  data() {
    return {
      currentText: '',
      fullText: 'Lokidoor Otomasyon',
      typingIndex: 0,
      showCursor: true,
      showSubtitle: false,
      typingSpeed: 120,
      showFab: false,
      stats: [
        {
          number: 250,
          displayValue: 0,
          label: 'Tamamlanan Proje',
          icon: 'hammer-wrench',
          suffix: '+'
        },
        {
          number: 23,
          displayValue: 0,
          label: 'Yıl Tecrübe',
          icon: 'calendar-clock',
          suffix: '+'
        },
        {
          number: 100,
          displayValue: 0,
          label: 'Müşteri Memnuniyeti',
          icon: 'heart',
          suffix: '%'
        },
        {
          number: 7,
          displayValue: 0,
          label: 'Teknik Destek',
          icon: 'phone-clock',
          suffix: '/24'
        }
      ],
      statsAnimated: false,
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
    
    // Add scroll listener for FAB and stats
    window.addEventListener('scroll', this.handleScroll)
    
    // Setup intersection observer for stats animation
    this.setupStatsObserver()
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
    },
    
    setupStatsObserver() {
      const statsSection = document.querySelector('.stats-section')
      if (!statsSection) return
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.statsAnimated) {
              this.animateStats()
              this.statsAnimated = true
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.5 }
      )
      
      observer.observe(statsSection)
    },
    
    animateStats() {
      this.stats.forEach((stat, index) => {
        this.countUpAnimation(stat, index, 2000) // 2 second duration
      })
    },
    
    countUpAnimation(stat, index, duration) {
      const startTime = Date.now()
      const startValue = 0
      const endValue = stat.number
      
      const updateValue = () => {
        const now = Date.now()
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Easing function for smooth animation
        const easeOutCubic = 1 - Math.pow(1 - progress, 3)
        const currentValue = Math.floor(startValue + (endValue - startValue) * easeOutCubic)
        
        stat.displayValue = currentValue + stat.suffix
        
        if (progress < 1) {
          requestAnimationFrame(updateValue)
        }
      }
      
      requestAnimationFrame(updateValue)
    }
  }
};
</script>
