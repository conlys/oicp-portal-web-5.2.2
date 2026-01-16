<template>
  <div class="under-construction">
    <div class="container">
      <div class="construction-icon">
        <!-- SVG图标，增强可视化 -->
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="30" fill="#FDE68A" stroke="#FBBF24" stroke-width="4" />
          <rect x="26" y="34" width="12" height="20" rx="3" fill="#F59E42" />
          <rect x="19" y="26" width="26" height="6" rx="3" fill="#FCD34D" class="blink" />
          <circle cx="32" cy="24" r="5" fill="#FBBF24" />
        </svg>
      </div>
      <h1 class="title">{{ title }}</h1>
      <p class="description">{{ description }}</p>
      <p class="tip">请稍后再来～</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: '页面建设中'
  },
  description: {
    type: String,
    default: '我们正在努力搭建这个页面，敬请期待！'
  }
})
</script>

<style scoped>
.under-construction {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #fffbe8 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Helvetica, Arial, sans-serif;
  padding: 2rem 1rem;
}

.container {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 6px 40px rgba(250, 204, 21, 0.10), 0 1.5px 10px rgba(31, 41, 55, 0.04);
  padding: 2.5rem 2rem 2rem 2rem;
  text-align: center;
  max-width: 400px;
  width: 100%;
}

.construction-icon {
  margin: 0 auto 2.5rem auto;
  width: 64px;
  height: 64px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.title {
  font-size: 2.2rem;
  font-weight: 800;
  color: #F59E42;
  margin-bottom: 0.8rem;
  letter-spacing: 1px;
  text-shadow: 0 2px 10px rgba(250, 204, 21, 0.1);
}

.description {
  font-size: 1.15rem;
  color: #4B5563;
  margin-bottom: 2rem;
  line-height: 1.75;
}

.tip {
  color: #A1A1AA;
  font-size: 1.08rem;
  margin-top: 1.5rem;
  letter-spacing: 0.2px;
}

.blink {
  animation: blink 1.2s infinite;
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  20%, 60% {
    opacity: 0.4;
  }
}

@media (max-width: 740px) {
  .container {
    padding: 2rem 1.2rem 1.2rem 1.2rem;
    max-width: 95vw;
  }
  .title {
    font-size: 1.45rem;
  }
  .description {
    font-size: 1rem;
  }
}

@media (max-width: 450px) {
  .container {
    padding: 1.1rem 0.3rem 0.8rem 0.3rem;
  }
  .construction-icon {
    margin-bottom: 1.3rem;
    width: 46px;
    height: 46px;
  }
}
</style>