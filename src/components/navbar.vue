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
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.2);
  box-shadow: 0 8px 32px rgba(2,6,23,0.08), inset 0 1px 0 rgba(255,255,255,0.3);
  transition: all 0.3s ease;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
    opacity: 0.7;
  }
  
  .nav-inner {
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:12px 20px;
    
    .brand img { 
      height:54px; 
      border-radius:12px; 
      transition: transform 0.3s ease;
      filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
      
      &:hover {
        transform: scale(1.05) rotate(2deg);
      }
    }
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
  display:flex; gap:20px; align-items:center;
  
  a{ 
    color:#07124b; 
    font-weight:700; 
    padding:10px 16px; 
    border-radius:12px; 
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(4,102,255,0.1), transparent);
      transition: left 0.4s ease;
    }
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, #0466ff, #00b4ff);
      transition: all 0.3s ease;
      transform: translateX(-50%);
    }
  }
  
  a:hover{ 
    transform: translateY(-2px);
    color:#0466ff;
    background: rgba(4,102,255,0.05);
    
    &::before {
      left: 100%;
    }
    
    &::after {
      width: 80%;
    }
  }
  
  .cta{ 
    background: linear-gradient(135deg, #0466ff, #00b4ff, #0466ff);
    background-size: 200% 200%;
    color: white;
    box-shadow: 0 8px 24px rgba(4,102,255,0.3);
    border: 1px solid rgba(255,255,255,0.2);
    
    &:hover {
      background-position: 100% 0;
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 12px 32px rgba(4,102,255,0.4);
      color: white;
    }
  }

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
