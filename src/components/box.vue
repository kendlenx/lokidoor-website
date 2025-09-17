<template>
  <nuxt-link to="#iletisim">
    <div class="service-box fade-in">
      <div class="service-box__media">
        <img :src="box.image" :alt="box.title" draggable="false" />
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
a { text-decoration: none; }

.service-box {
  width: 100%;
  height: 100%;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 30px rgba(15,23,42,0.06);
  transition: transform .35s ease, box-shadow .35s ease;
}

.service-box__media {
  height: 180px;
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
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.service-box__title {
  font-weight: 700;
  margin:  auto;  
  color: #07124b;
  font-size: 1.05rem;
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
}
.service-box:hover img {
  transform: scale(1.04);
}
</style>
