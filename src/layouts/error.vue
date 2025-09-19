<template>
  <div class="error-page">
    <div class="hero is-fullheight is-primary">
      <div class="hero-body">
        <div class="container has-text-centered">
          <div class="columns is-centered">
            <div class="column is-6">
              <div class="error-content">
                <h1 class="title is-1 has-text-weight-bold">
                  {{ error.statusCode || '404' }}
                </h1>
                <h2 class="subtitle is-3">
                  {{ pageNotFound }}
                </h2>
                <p class="content is-medium">
                  {{ otherError }}
                </p>
                
                <div class="buttons is-centered">
                  <nuxt-link to="/" class="button is-large is-white is-outlined">
                    <span class="icon">
                      <i class="mdi mdi-home"></i>
                    </span>
                    <span>Ana Sayfaya Dön</span>
                  </nuxt-link>
                </div>
                
                <div class="contact-info mt-6">
                  <p class="has-text-weight-semibold">
                    Yardıma mı ihtiyacınız var?
                  </p>
                  <div class="buttons is-centered mt-4">
                    <a 
                      href="tel:+905531869146" 
                      class="button is-white is-outlined is-medium"
                    >
                      <span class="icon">
                        <i class="mdi mdi-phone"></i>
                      </span>
                      <span>0553 186 91 46</span>
                    </a>
                    <a 
                      href="mailto:mehmet@lokidoor.com" 
                      class="button is-white is-outlined is-medium"
                    >
                      <span class="icon">
                        <i class="mdi mdi-email"></i>
                      </span>
                      <span>E-posta Gönder</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ErrorPage',
  layout: 'error', // prevents infinite loop
  props: {
    error: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    pageNotFound() {
      if (this.error.statusCode === 404) {
        return 'Sayfa Bulunamadı'
      }
      return 'Bir Hata Oluştu'
    },
    otherError() {
      if (this.error.statusCode === 404) {
        return 'Aradığınız sayfa mevcut değil veya taşınmış olabilir. Ana sayfamıza giderek aradığınız içeriği bulabilirsiniz.'
      }
      return 'Beklenmeyen bir hata oluştu. Lütfen daha sonra tekrar deneyin veya bizimle iletişime geçin.'
    }
  },
  head() {
    const title = this.error.statusCode === 404 
      ? 'Sayfa Bulunamadı - Lokidoor Otomasyon'
      : 'Hata - Lokidoor Otomasyon'
    
    return {
      title,
      meta: [
        {
          name: 'robots',
          content: 'noindex, nofollow'
        }
      ]
    }
  }
}
</script>

<style scoped>
.error-page {
  min-height: 100vh;
}

.error-content {
  max-width: 600px;
  margin: 0 auto;
}

.title.is-1 {
  font-size: 8rem;
  margin-bottom: 0;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
}

.contact-info {
  padding: 2rem;
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 8px;
  background: rgba(255,255,255,0.1);
}

@media (max-width: 768px) {
  .title.is-1 {
    font-size: 4rem;
  }
  
  .contact-info {
    padding: 1rem;
  }
  
  .buttons .button {
    margin-bottom: 0.5rem;
  }
}
</style>