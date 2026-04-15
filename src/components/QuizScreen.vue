<template>
  <section class="screen screen-active" aria-live="polite">
    <div class="quiz-head">
      <div class="quiz-progress-meta">
        <p class="section-label">进度</p>
      </div>
      <div class="progress-text">{{ currentIndex + 1 }} / {{ total }}</div>
    </div>
    <div class="quiz-progress-track-wrap">
      <div class="progress-track">
        <div class="progress-bar" :style="{ width: `${progress}%` }"></div>
      </div>
    </div>

    <transition :name="action === 'prev' ? 'fade-right' : 'fade'" @after-leave="handleAfterLeave">
      <div v-if="showCard" class="quiz-card glass-card">
        <p class="question-dimension">{{ question.dimension }}</p>
        <h2 class="question-title">{{ question.prompt }}</h2>
        <div class="options">
          <button
            v-for="(option, index) in question.options"
            :key="`${currentIndex}-${option.label}`"
            class="option-btn"
            :class="{ selected: selectedAnswer === index }"
            type="button"
            @click="handleSelect(index)"
          >
            <strong>{{ option.label }}</strong>
            <span>{{ option.text }}</span>
          </button>
        </div>

        <div class="quiz-actions">
          <button class="ghost-btn" type="button" :disabled="currentIndex === 0" @click="handlePrev">
            上一题
          </button>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, watch, toRefs } from 'vue';

const props = defineProps({
  currentIndex: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  question: {
    type: Object,
    required: true
  },
  selectedAnswer: {
    type: Number,
    default: null
  },
  progress: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(["select", "prev", "next"]);
const { currentIndex, total, question, selectedAnswer, progress } = toRefs(props);
const action = ref(null);
const showCard = ref(true);

function handleSelect(index) {
  action.value = 'next';
  showCard.value = false;
  emit('select', index);
}

function handlePrev() {
  if (currentIndex.value === 0) {
    return;
  }
  action.value = 'prev';
  showCard.value = false;
}

function handleAfterLeave() {
  if (!action.value) {
    return;
  }
  const nextAction = action.value;
  action.value = null;
  if (nextAction === 'prev') {
    emit('prev');
    return;
  }
  emit('next');
}

watch(
  currentIndex,
  () => {
    showCard.value = true;
    action.value = null;
  }
);
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active,
.fade-right-enter-active,
.fade-right-leave-active {
  transition: all 0.4s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateX(100px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateX(-100px);
}

.fade-right-enter-from {
  opacity: 0;
  transform: translateX(-100px);
}

.fade-right-leave-to {
  opacity: 0;
  transform: translateX(100px);
}
</style>
