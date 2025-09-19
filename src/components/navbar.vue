<template>
  <header class="site-header">
    <div class="nav-inner container">
      <a class="brand" href="#">
        <img src="/images/logo.png" alt="Lokidoor" />
      </a>

      <button class="nav-toggle" :class="{ open: open }" @click="toggleMenu" 
              aria-label="Toggle navigation menu" 
              :aria-expanded="open"
              type="button">
        <span></span><span></span><span></span>
      </button>

      <nav class="site-nav" :class="{ open: open }" role="navigation" :aria-hidden="!open">
        <a href="#hizmetlerimiz" @click="closeMenu" tabindex="0">Hizmetlerimiz</a>
        <a href="#galeri" @click="closeMenu" tabindex="0">Galeri</a>
        <a href="#hakkimizda" @click="closeMenu" tabindex="0">Hakkımızda</a>
        <a href="#iletisim" class="cta" @click="closeMenu" tabindex="0">İletişim</a>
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
  
  methods: {
    toggleMenu() {
      this.open = !this.open
      // Set CSS custom property for navbar height
      this.$nextTick(() => {
        const navHeight = this.$el.offsetHeight
        document.documentElement.style.setProperty('--navbar-height', `${navHeight}px`)
      })
    },
    
    closeMenu() {
      this.open = false
    }
  },
  mounted() {
    // close menu on route change / scroll
    this.handleResize = () => {
      if(window.innerWidth > 900) {
        this.open = false
      }
    }
    
    this.handleClickOutside = (event) => {
      if (this.open && !this.$el.contains(event.target)) {
        this.open = false
      }
    }
    
    this.handleTouchOutside = (event) => {
      if (this.open && !this.$el.contains(event.target)) {
        this.open = false
      }
    }
    
    this.handleEscape = (event) => {
      if (event.key === 'Escape' && this.open) {
        this.open = false
      }
    }
    
    // Add event listeners
    window.addEventListener('resize', this.handleResize)
    document.addEventListener('click', this.handleClickOutside)
    document.addEventListener('touchstart', this.handleTouchOutside)
    document.addEventListener('keydown', this.handleEscape)
  },
  
  beforeDestroy() {
    // Clean up event listeners
    window.removeEventListener('resize', this.handleResize)
    document.removeEventListener('click', this.handleClickOutside)
    document.removeEventListener('touchstart', this.handleTouchOutside)
    document.removeEventListener('keydown', this.handleEscape)
  }
}
</script>

<style scoped lang="scss">
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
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
    min-height:68px;
    
    @media(max-width:900px){
      padding:10px 16px;
      min-height:60px;
    }
    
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
  width: 44px; 
  height: 36px; 
  border: 0; 
  background: transparent; 
  cursor: pointer;
  border-radius: 8px; 
  transition: all 0.2s ease;
  
  // Mobile: always show hamburger
  display: none;
  flex-direction: column;
  justify-content: space-around;
  
  @media(max-width:900px) {
    display: flex !important;
  }
  
  &:focus {
    outline: 2px solid #0466ff;
    outline-offset: 2px;
    background: rgba(4,102,255,0.05);
  }
  
  &:focus:not(:focus-visible) {
    outline: none;
  }
  
  &:hover {
    background: rgba(4,102,255,0.05);
    transform: scale(1.05);
  }
  
  span{ 
    display: block; 
    height: 3px; 
    border-radius: 3px; 
    background: #07124b; 
    transition: all .28s ease;
  }
  
  &.open span:nth-child(1){ transform: translateY(10px) rotate(45deg) }
  &.open span:nth-child(2){ opacity:0 }
  &.open span:nth-child(3){ transform: translateY(-10px) rotate(-45deg) }
}

.site-nav {
  display: flex; 
  gap: 20px; 
  align-items: center;
  
  // Desktop: show normal menu
  @media(min-width:901px) {
    display: flex;
  }
  
  // Mobile: hide unless opened
  @media(max-width:900px) {
    display: none;
  }
  
  a{ 
    color:#07124b; 
    font-weight:700; 
    padding:10px 16px; 
    border-radius:12px; 
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
    
    // Accessibility focus states
    &:focus {
      outline: 2px solid #0466ff;
      outline-offset: 2px;
      background: rgba(4,102,255,0.08);
    }
    
    &:focus:not(:focus-visible) {
      outline: none;
    }
    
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
    display: flex !important; // Force display for mobile
    position:fixed; top:calc(var(--navbar-height, 80px) + 6px); right:18px; width:calc(100% - 36px); max-width:340px; 
    max-height:calc(100vh - var(--navbar-height, 80px) - 50px);
    background: linear-gradient(180deg,rgba(255,255,255,0.95), rgba(247,251,255,0.95));
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.3);
    border-radius:16px; box-shadow:0 20px 50px rgba(2,6,23,0.15);
    flex-direction:column; padding:20px 16px; transform: translateY(-20px) scale(.95); opacity:0; pointer-events:none; 
    transition: all .35s cubic-bezier(0.4, 0, 0.2, 1);
    overflow-y: auto;
    &.open{ transform: translateY(0) scale(1); opacity:1; pointer-events:auto }
    a{ width:100%; padding:14px 18px; border-radius:12px; margin-bottom:8px;
      &:last-child{ margin-bottom:0 }
    }
  }
}
</style>
