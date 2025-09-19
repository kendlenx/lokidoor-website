<template>
  <nuxt-link to="#iletisim">
    <div class="service-box fade-in">
      <div class="service-box__media">
        <img :src="box.image" :alt="box.title" draggable="false" loading="lazy" />
      </div>
      <div class="service-box__body">
        <h3 class="service-box__title">{{ box.title }}</h3>
        <div style="margin-top:12px">
        </div>
      </div>
    </div>
  </nuxt-link>
</template>

<script>
export default {
  name: "Box",
  props: {
    box: {
      type: Object,
      required: true,
      default: () => ({}),
    },
  },
};
</script>

<style lang="scss" scoped>
a { 
  text-decoration: none;
  display: block;
  height: 100%;
  border-radius: 12px;
  
  &:focus {
    outline: 2px solid #0466ff;
    outline-offset: 2px;
  }
  
  &:focus:not(:focus-visible) {
    outline: none;
  }
}

.service-box {
  width: 100%;
  height: 100%;
  min-height: 200px;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 30px rgba(15,23,42,0.06);
  transition: transform .35s ease, box-shadow .35s ease;
}

.service-box__media {
  height: 140px;
  width: 100%;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .6s ease;
    display: block;
  }
}

.service-box__body {
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  text-align: center;
}

.service-box__title {
  font-weight: 700;
  color: #07124b;
  font-size: 0.95rem;
  line-height: 1.3;
  margin: 0;
}

.btn {
  display: inline-block;
  padding: 8px 14px;
  border-radius: 999px;
  background: linear-gradient(90deg,#0466ff,#00b4ff);
  color: #fff;
  font-weight: 700;
  box-shadow: 0 8px 20px rgba(4,102,255,0.14);
  transition: transform .18s ease;
}

.service-box:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(15,23,42,0.12);
}

.service-box:hover img {
  transform: scale(1.04);
}

/* Mobile responsive - Optimized for 2-column grid */
@media screen and (max-width: 768px) {
  .service-box {
    min-height: 200px;
    border-radius: 16px;
    box-shadow: 0 6px 24px rgba(15,23,42,0.08);
  }
  
  .service-box__media {
    height: 120px;
    border-radius: 16px 16px 0 0;
  }
  
  .service-box__body {
    padding: 12px 10px 14px 10px;
    min-height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .service-box__title {
    font-size: 0.9rem;
    line-height: 1.25;
    font-weight: 600;
    text-align: center;
    margin: 0;
    padding: 0 4px;
  }
  
  /* Reduce hover effects on mobile but keep them nice */
  .service-box:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 32px rgba(15,23,42,0.12);
  }
  
  .service-box:hover img {
    transform: scale(1.05);
  }
}

@media screen and (min-width: 769px) and (max-width: 1024px) {
  .service-box {
    min-height: 190px;
  }
  
  .service-box__media {
    height: 130px;
  }
  
  .service-box__title {
    font-size: 0.9rem;
  }
}

/* Extra small screens (iPhone SE, etc.) */
@media screen and (max-width: 375px) {
  .service-box {
    min-height: 180px;
    border-radius: 12px;
  }
  
  .service-box__media {
    height: 100px;
    border-radius: 12px 12px 0 0;
  }
  
  .service-box__body {
    padding: 8px 6px 10px 6px;
    min-height: 80px;
  }
  
  .service-box__title {
    font-size: 0.8rem;
    line-height: 1.2;
    font-weight: 600;
  }
}
</style>
