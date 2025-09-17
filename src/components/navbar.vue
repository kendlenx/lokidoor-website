<template>
  <header class="site-header">
    <div class="nav-inner container">
      <a class="brand" href="#">
        <img src="/images/logo.png" alt="Lokidoor" />
      </a>

      <button class="nav-toggle" :class="{ open: open }" @click="open = !open" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>

      <nav class="site-nav" :class="{ open: open }" @click.self="open=false">
        <a href="#hizmetlerimiz" @click="open=false">Hizmetlerimiz</a>
        <a href="#galeri" @click="open=false">Galeri</a>
        <a href="#hakkimizda" @click="open=false">Hakkımızda</a>
        <a href="#iletisim" class="cta" @click="open=false">İletişim</a>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return { open: false }
  },
  mounted() {
    // close menu on route change / scroll
    window.addEventListener('resize', ()=>{ if(window.innerWidth>900) this.open=false })
  }
}
</script>

<style scoped lang="scss">
.site-header {
  position: sticky;
  top: 0;
  z-index: 1200;
  background: linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0.35));
  backdrop-filter: blur(6px);
  box-shadow: 0 6px 20px rgba(2,6,23,0.06);
  .nav-inner {
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:10px 18px;
    .brand img { height:54px; border-radius:8px }
  }
}

.nav-toggle {
  width:44px; height:36px; border:0; background:transparent; display:flex; flex-direction:column; justify-content:space-around; cursor:pointer;
  span{ display:block; height:3px; border-radius:3px; background:#07124b; transition: all .28s ease }
  &.open span:nth-child(1){ transform: translateY(10px) rotate(45deg) }
  &.open span:nth-child(2){ opacity:0 }
  &.open span:nth-child(3){ transform: translateY(-10px) rotate(-45deg) }
  @media(min-width:901px){ display:none }
}

.site-nav {
  display:flex; gap:18px; align-items:center;
  a{ color:#07124b; font-weight:700; padding:8px 12px; border-radius:10px; transition: all .18s; }
  a:hover{ transform: translateY(-3px); color:#0466ff }
  .cta{ background:linear-gradient(90deg,#0466ff,#00b4ff); color:white; box-shadow:0 8px 20px rgba(4,102,255,0.14) }

  @media(max-width:900px){
    position:fixed; top:74px; right:18px; width:calc(100% - 36px); max-width:360px; height:calc(100vh - 100px);
    background: linear-gradient(180deg,#ffffff, #f7fbff);
    border-radius:12px; box-shadow:0 18px 40px rgba(2,6,23,0.12);
    flex-direction:column; padding:18px; transform: translateY(-10px) scale(.99); opacity:0; pointer-events:none; transition: all .28s;
    &.open{ transform: translateY(0) scale(1); opacity:1; pointer-events:auto }
    a{ width:100%; padding:12px 18px; border-radius:8px }
  }
}
</style>
