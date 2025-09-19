<template>
  <div class="feature-card fade-in">
    <div class="feature-card__inner">
      <h3 class="title">{{ card.title }}</h3>
      <p class="desc">{{ card.description }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "FeatureCard",
  props: { card: { type: Object, required: true } }
};
</script>

<style scoped lang="scss">
.feature-card { 
  background: linear-gradient(180deg, rgba(4,102,255,0.06), rgba(0,182,255,0.02)); 
  border-radius: 12px; 
  padding: 18px; 
  box-shadow: 0 10px 30px rgba(2,6,23,0.06); 
  transition: transform .25s, box-shadow .25s;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.feature-card:hover { 
  transform: translateY(-8px); 
  box-shadow: 0 22px 50px rgba(2,6,23,0.12);
}

.feature-card__inner {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.title { 
  font-weight: 700; 
  color: #07124b; 
  margin-bottom: 12px;
  font-size: 1.1rem;
  line-height: 1.3;
}

.desc { 
  color: #475569;
  line-height: 1.5;
  flex: 1;
}

/* Mobile responsive */
@media screen and (max-width: 768px) {
  .feature-card {
    padding: 16px;
    margin-bottom: 1rem;
  }
  
  .title {
    font-size: 1rem;
    margin-bottom: 8px;
  }
  
  .desc {
    font-size: 0.9rem;
    line-height: 1.4;
  }
}

@media screen and (min-width: 769px) and (max-width: 1024px) {
  .feature-card {
    padding: 16px;
  }
  
  .title {
    font-size: 1.05rem;
  }
  
  .desc {
    font-size: 0.95rem;
  }
}
</style>
