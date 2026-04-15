<template>
  <section class="screen screen-active">
    <div class="result-wrap">
      <div class="result-hero">
        <p class="result-overline">你的 XPTI 类型</p>
        <h2 class="result-code">{{ resultKey }} 特别区域</h2>
        <p class="result-title">{{ result.title }}</p>
        <div class="result-traits">
          <span v-for="trait in result.traits" :key="trait">{{ trait }}</span>
        </div>
        <div class="result-highlight">
          <strong>{{ result.percentage }}</strong>
          <span>的人拥有和你相近的偏好画像。</span>
        </div>
      </div>

      <div class="result-grid">
        <article class="insight-card">
          <h3>核心画像</h3>
          <p>{{ result.summary }}</p>
        </article>

        <article class="insight-card visual-card">
          <div class="visual-badge">匹配感</div>
          <div class="visual-poster">
            <div class="poster-orb poster-orb-a"></div>
            <div class="poster-orb poster-orb-b"></div>
            <div class="poster-silhouette"></div>
            <div class="poster-caption">
              <span>{{ result.slogan }}</span>
            </div>
          </div>
        </article>

        <article class="insight-card">
          <h3>适配关系氛围</h3>
          <ul class="insight-list">
            <li v-for="item in result.match" :key="item">{{ item }}</li>
          </ul>
        </article>

        <article class="insight-card">
          <h3>提醒与建议</h3>
          <ul class="insight-list">
            <li v-for="item in result.advice" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>

      <section class="result-ops">
        <article class="ops-card quote-card">
          <p class="ops-tip">左滑查看更多形态 👉</p>
          <blockquote>
            “喜欢的从来不只是一个标签，而是某种会让你立刻心动的关系氛围。去看看更适合你的那一类入口吧。”
          </blockquote>
        </article>

        <div class="ops-buttons">
          <a class="cta-btn cta-taobao" :href="links.taobao.href" target="_blank" rel="noreferrer">
            <span aria-hidden="true">🛒</span>
            {{ links.taobao.label }}
          </a>
          <a class="cta-btn cta-wechat" :href="links.wechat.href" target="_blank" rel="noreferrer">
            <span aria-hidden="true">💬</span>
            {{ links.wechat.label }}
          </a>
          <a class="cta-btn cta-qq" :href="links.qq.href" target="_blank" rel="noreferrer">
            <span aria-hidden="true">👥</span>
            {{ links.qq.label }}
          </a>
        </div>
      </section>

      <article class="insight-card radar-section">
        <h3>类型解析</h3>
        <p>{{ result.summary }}</p>
        <RadarChart :axes="radarMetrics" />
      </article>

      <div class="result-actions">
        <button class="ghost-btn" type="button" @click="$emit('restart')">重新测试</button>
        <button class="primary-btn" type="button" @click="$emit('share')">{{ shareLabel }}</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import RadarChart from "./RadarChart.vue";

defineProps({
  resultKey: {
    type: String,
    required: true
  },
  result: {
    type: Object,
    required: true
  },
  links: {
    type: Object,
    required: true
  },
  radarMetrics: {
    type: Array,
    required: true
  },
  shareLabel: {
    type: String,
    required: true
  }
});

defineEmits(["restart", "share"]);
</script>
