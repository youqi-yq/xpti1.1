<template>
  <div class="radar-card">
    <svg class="radar-svg" viewBox="0 0 360 320" role="img" aria-label="结果雷达图">
      <g transform="translate(180, 160)">
        <polygon
          v-for="ring in rings"
          :key="ring"
          :points="getRingPoints(ring)"
          class="radar-ring"
        />
        <line
          v-for="(axis, index) in axes"
          :key="axis.label"
          x1="0"
          y1="0"
          :x2="getPoint(index, 1).x"
          :y2="getPoint(index, 1).y"
          class="radar-axis"
        />
        <polygon :points="shapePoints" class="radar-shape" />
        <circle
          v-for="(axis, index) in axes"
          :key="`${axis.label}-point`"
          :cx="getPoint(index, axis.value).x"
          :cy="getPoint(index, axis.value).y"
          r="4"
          class="radar-dot"
        />
      </g>

      <g transform="translate(180, 160)">
        <text
          v-for="(axis, index) in axes"
          :key="`${axis.label}-label`"
          :x="getLabelPoint(index).x"
          :y="getLabelPoint(index).y"
          text-anchor="middle"
          class="radar-label"
        >
          {{ axis.label }}
        </text>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  axes: {
    type: Array,
    required: true
  }
});

const radius = 92;
const rings = [0.2, 0.4, 0.6, 0.8, 1];

function getPoint(index, value) {
  const angle = ((Math.PI * 2) / props.axes.length) * index - Math.PI / 2;
  const distance = radius * value;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance
  };
}

function getLabelPoint(index) {
  const point = getPoint(index, 1.18);
  return point;
}

function getRingPoints(scale) {
  return props.axes
    .map((_, index) => {
      const point = getPoint(index, scale);
      return `${point.x},${point.y}`;
    })
    .join(" ");
}

const shapePoints = computed(() =>
  props.axes
    .map((axis, index) => {
      const point = getPoint(index, axis.value);
      return `${point.x},${point.y}`;
    })
    .join(" ")
);
</script>
