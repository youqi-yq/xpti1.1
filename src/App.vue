<template>
  <div class="page-shell">
    <div class="ambient ambient-left"></div>
    <div class="ambient ambient-right"></div>

    <main class="app-frame">
      <HeroScreen v-if="screen === 'hero'" @start="startQuiz" />

      <QuizScreen
        v-else-if="screen === 'quiz'"
        :current-index="currentIndex"
        :total="questions.length"
        :question="currentQuestion"
        :selected-answer="selectedAnswer"
        :progress="progress"
        @select="selectAnswer"
        @prev="goPrev"
        @next="nextQuestion"
      />

      <ResultScreen
        v-else
        :result-key="resultKey"
        :result="result"
        :links="resultLinks"
        :radar-metrics="radarMetrics"
        :share-label="shareLabel"
        @restart="restartQuiz"
        @share="copyResult"
      />
    </main>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import HeroScreen from "./components/HeroScreen.vue";
import QuizScreen from "./components/QuizScreen.vue";
import ResultScreen from "./components/ResultScreen.vue";
import { archetypes, questions } from "./data/questions";
import { resultLinks } from "./data/links";

const screen = ref("hero");
const currentIndex = ref(0);
const answers = ref(Array.from({ length: questions.length }, () => null));
const shareLabel = ref("复制结果文案");

const currentQuestion = computed(() => questions[currentIndex.value]);
const selectedAnswer = computed(() => answers.value[currentIndex.value]);
const progress = computed(() => ((currentIndex.value + 1) / questions.length) * 100);
const isLastQuestion = computed(() => currentIndex.value === questions.length - 1);

const scores = computed(() => {
  const value = { S: 0, E: 0, N: 0, R: 0, P: 0, T: 0, I: 0 };
  answers.value.forEach((answerIndex, questionIndex) => {
    if (answerIndex === null) {
      return;
    }
    const option = questions[questionIndex].options[answerIndex];
    Object.entries(option.scores).forEach(([key, score]) => {
      value[key] += score;
    });
  });
  return value;
});

const resultKey = computed(() => {
  const first = scores.value.S >= scores.value.N ? "S" : "N";
  const second = scores.value.E >= scores.value.P ? "E" : "P";
  const third = scores.value.T >= scores.value.R ? "T" : "R";
  const fourth = scores.value.S + scores.value.E >= scores.value.N + scores.value.I ? "R" : "I";
  const raw = `${first}${second}${third}${fourth}`;

  if (archetypes[raw]) {
    return raw;
  }
  if (raw.startsWith("SE")) {
    return "SENR";
  }
  if (raw.startsWith("NE")) {
    return "NEPI";
  }
  if (raw.includes("P")) {
    return "PETR";
  }
  return "RSTE";
});

const result = computed(() => archetypes[resultKey.value]);
const radarMetrics = computed(() => {
  const maxScore = Math.max(...Object.values(scores.value), 1);
  return [
    { label: "安全感(S)", value: scores.value.S / maxScore },
    { label: "情绪(E)", value: scores.value.E / maxScore },
    { label: "拉扯(N)", value: scores.value.N / maxScore },
    { label: "共识(R)", value: scores.value.R / maxScore },
    { label: "推进(P)", value: scores.value.P / maxScore },
    { label: "掌控(T)", value: scores.value.T / maxScore }
  ];
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  screen.value = "quiz";
  scrollToTop();
}

function selectAnswer(optionIndex) {
  answers.value[currentIndex.value] = optionIndex;
}

function goPrev() {
  if (currentIndex.value === 0) {
    return;
  }
  currentIndex.value -= 1;
}

function nextQuestion() {
  if (currentIndex.value === questions.length - 1) {
    screen.value = "result";
    scrollToTop();
    return;
  }
  currentIndex.value += 1;
}

function restartQuiz() {
  currentIndex.value = 0;
  answers.value = Array.from({ length: questions.length }, () => null);
  shareLabel.value = "复制结果文案";
  screen.value = "hero";
  scrollToTop();
}

async function copyResult() {
  const content = `${resultKey.value} 特别区域｜${result.value.title}\n${result.value.summary}`;
  try {
    await navigator.clipboard.writeText(content);
    shareLabel.value = "已复制";
  } catch {
    shareLabel.value = "复制失败";
  }
  window.setTimeout(() => {
    shareLabel.value = "复制结果文案";
  }, 1600);
}
</script>
