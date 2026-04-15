<template>
  <section class="screen screen-active">
    <div class="hero-topbar">
      <!-- <span class="brand-pill">XPTI BETA</span> -->
      <!-- <span class="brand-note">Modern web + mobile experience</span> -->
    </div>

    <div class="hero-card glass-card">
      <div class="hero-copy">
        <p class="eyebrow" style="color:black">XPTI 人格测试</p>

        <p class="hero-description">
         MBTI已经过时，是时候来测测你的真实XP了！
        </p>

        <!-- <div class="hero-tags">
          <span>20 道题</span>
          <span>4 个维度</span>
          <span>约 3 分钟</span>
        </div> -->
      </div>

      <div class="hero-panel">
        <div class="panel-header">
          <h2>测试说明：</h2>
        </div>
        <ul class="rule-list">
          <li>本测试共20题，专为男生打造，基于4个维度评估你的XP倾向。</li>
          <li>请根据你的第一直觉和真实想法作答。</li>
        </ul>

        <button class="primary-btn" type="button" @click="$emit('start')">
          开始测试
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  </section>
</template>
