<template>
  <div class="not-found">
    <main>
      <section class="not-found-content">
        <div class="container">
          <h1 data-aos="fade-up">404</h1>
          <h2 data-aos="fade-up" data-aos-delay="100">页面未找到</h2>
          <p data-aos="fade-up" data-aos-delay="200">抱歉，您访问的页面不存在或已被删除。</p>
          <router-link to="/" class="btn" data-aos="fade-up" data-aos-delay="300">返回首页</router-link>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  background: var(--bg-primary);
  transition: background-color 0.3s ease;
}

.not-found-content {
  padding: 8rem 0;
  text-align: center;
}

.not-found-content h1 {
  font-size: 6rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 1rem;
}

.not-found-content h2 {
  font-size: 2rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1.5rem;
}

.not-found-content p {
  font-size: 1.125rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 768px) {
  .not-found {
    min-height: var(--mobile-height);
    background: transparent;
  }

  .not-found-content h1 {
    font-size: 4rem;
  }
  
  .not-found-content h2 {
    font-size: 1.5rem;
  }
  
  .not-found-content {
    padding: 6rem 0;
  }
}
</style>
