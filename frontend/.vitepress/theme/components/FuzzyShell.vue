<script setup lang="ts">
import FuzzyShellInner from "./FuzzyShellInner.vue";
</script>

<template>
  <div class="fuzzy-shell-wrapper">
    <div class="fuzzy-shell-perspective">
      <FuzzyShellInner />
    </div>
  </div>
</template>

<style scoped>
.fuzzy-shell-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 800px;
  user-select: none;
}

.fuzzy-shell-perspective {
  transform: rotateY(-18deg) rotateX(12deg);
  transform-style: preserve-3d;
  transition: transform 0.4s ease, filter 0.4s ease;
  filter: drop-shadow(0 20px 50px rgba(60, 100, 240, 0.6))
    drop-shadow(0 8px 16px rgba(0, 0, 0, 0.4));
}
</style>
