<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="col about">
        <img src="/images/logo.png" alt="logo" class="logo"/>
        <p>Lokidoor Otomasyon — Kapı ve güvenlik sistemleri üretimi, montajı ve bakımı.</p>
      </div>
      <div class="col links">
        <h4>Hızlı Linkler</h4>
        <a href="#hizmetlerimiz">Hizmetlerimiz</a>
        <a href="#galeri">Galeri</a>
        <a href="#iletisim">İletişim</a>
      </div>
      <div class="col contact">
        <h4>İletişim</h4>
        <p>+90 553 186 91 46</p>
        <p><a href="mailto:info@lokidoor.com">mehmet@lokidoor.com</a></p>
      </div>
    </div>
    <div class="copyright">© Lokidoor Otomasyon — Tüm hakları saklıdır.</div>
  </footer>
</template>

<style scoped lang="scss">
.site-footer{ padding:36px 18px; background:transparent; color:#475569; .footer-inner{ display:grid; grid-template-columns:1fr 200px 220px; gap:18px; align-items:start; max-width:1100px; margin:0 auto; .logo{ height:48px } h4{ color:#07124b; margin-bottom:8px } a{ display:block; color:#0466ff; margin-bottom:6px } p{ margin:0 0 8px 0 } } .copyright{ text-align:center; padding:18px 0; color:#a0aec0 } @media(max-width:900px){ .footer-inner{ grid-template-columns:1fr; } } }
</style>
