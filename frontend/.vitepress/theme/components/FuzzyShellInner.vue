<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";

// 疑似ファイルリスト
const allFiles = [
  "src/main.rs",
  "src/lib.rs",
  "src/config.rs",
  "src/fuzzy/mod.rs",
  "src/fuzzy/matcher.rs",
  "src/fuzzy/score.rs",
  "src/render/mod.rs",
  "src/render/terminal.rs",
  "src/render/style.rs",
  "src/input/handler.rs",
  "src/input/keybind.rs",
  "Cargo.toml",
  "README.md",
  "tests/fuzzy_test.rs",
  "tests/render_test.rs",
  "benches/fuzzy_bench.rs",
];

const totalCount = allFiles.length;
const typingText = "fuzzy";
const typingSpeed = 220;
const pauseAfterComplete = 2400;
const pauseBeforeStart = 800;

const currentInput = ref("");
let timerId: ReturnType<typeof setTimeout> | null = null;

// ファジーマッチ: 部分一致でマッチ位置のインデックスを返す
function fuzzyMatch(
  file: string,
  query: string,
): { matched: boolean; indices: number[] } {
  if (query === "") return { matched: true, indices: [] };
  const lower = file.toLowerCase();
  const q = query.toLowerCase();
  const start = lower.indexOf(q);
  if (start === -1) return { matched: false, indices: [] };
  const indices = Array.from({ length: q.length }, (_, i) => start + i);
  return { matched: true, indices };
}

// 現在の入力でフィルタされた候補（最大3件）
const filteredFiles = computed(() => {
  const q = currentInput.value;
  const results: { file: string; indices: number[] }[] = [];
  for (const file of allFiles) {
    const { matched, indices } = fuzzyMatch(file, q);
    if (matched) results.push({ file, indices });
  }
  return results;
});

const displayFiles = computed(() => filteredFiles.value.slice(0, 3));
const matchCount = computed(() => filteredFiles.value.length);

// ハイライト付きの文字列をセグメントに分割
function toSegments(
  file: string,
  indices: number[],
): { text: string; highlight: boolean }[] {
  if (indices.length === 0) return [{ text: file, highlight: false }];
  const set = new Set(indices);
  const segments: { text: string; highlight: boolean }[] = [];
  let current = "";
  let currentHighlight = false;

  for (let i = 0; i < file.length; i++) {
    const isHl = set.has(i);
    if (i === 0) {
      currentHighlight = isHl;
      current = file[i];
    } else if (isHl === currentHighlight) {
      current += file[i];
    } else {
      segments.push({ text: current, highlight: currentHighlight });
      current = file[i];
      currentHighlight = isHl;
    }
  }
  if (current) segments.push({ text: current, highlight: currentHighlight });
  return segments;
}

// アニメーションループ
function startAnimation() {
  let charIndex = 0;

  function typeNext() {
    if (charIndex < typingText.length) {
      currentInput.value = typingText.slice(0, charIndex + 1);
      charIndex++;
      timerId = setTimeout(typeNext, typingSpeed);
    } else {
      // 入力完了 → 一定時間後にリセットしてループ
      timerId = setTimeout(() => {
        currentInput.value = "";
        charIndex = 0;
        timerId = setTimeout(typeNext, pauseBeforeStart);
      }, pauseAfterComplete);
    }
  }

  timerId = setTimeout(typeNext, pauseBeforeStart);
}

onMounted(() => {
  startAnimation();
});

onUnmounted(() => {
  if (timerId !== null) clearTimeout(timerId);
});
</script>

<template>
  <div class="fuzzy-shell">
    <div class="terminal">
      <div class="terminal-titlebar">
        <span class="terminal-title">crossfuzzy</span>
        <span class="terminal-close">×</span>
      </div>
      <div class="terminal-body">
        <!-- 件数表示 -->
        <div class="counter">
          <span class="counter-text"
            >&nbsp;&nbsp;{{ matchCount }}/{{ totalCount }}</span
          >
        </div>
        <!-- 候補リスト (逆順: 上が遠い候補、下が選択候補) -->
        <div class="candidates">
          <div
            v-for="(item, index) in [...displayFiles].reverse()"
            :key="item.file"
            class="candidate-line"
          >
            <span class="line-marker">{{
              index === displayFiles.length - 1 ? ">" : "&nbsp;"
            }}</span>
            <span class="file-name">
              <template
                v-for="(seg, si) in toSegments(item.file, item.indices)"
                :key="si"
              >
                <span :class="{ highlight: seg.highlight }">{{
                  seg.text
                }}</span>
              </template>
            </span>
          </div>
        </div>
        <!-- 入力行 -->
        <div class="input-line">
          <span class="prompt">&gt;</span>
          <span class="input-text">{{ currentInput }}</span>
          <span class="cursor"></span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fuzzy-shell {
  display: inline-block;
}

.terminal {
  background: rgba(26, 27, 38, 0.75);
  backdrop-filter: blur(12px);
  border-radius: 10px;
  overflow: hidden;
  width: 380px;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 0 0 1px rgba(255, 255, 255, 0.08);
  font-family: "SF Mono", "Cascadia Code", "Fira Code", Consolas, monospace;
  font-size: 14px;
  line-height: 1.6;
}

.terminal-titlebar {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 8px 14px;
  background: rgba(22, 22, 30, 0.6);
  border-bottom: 1px solid #282a36;
}

.terminal-title {
  color: #565a6e;
  font-size: 12px;
}

.terminal-close {
  position: absolute;
  right: 12px;
  color: #3b3d50;
  font-size: 16px;
  line-height: 1;
}

.terminal-body {
  padding: 12px 14px;
  color: #a9b1d6;
}

.counter {
  margin-bottom: 2px;
}

.counter-text {
  color: #565a6e;
  font-size: 13px;
}

.candidates {
  min-height: calc(1.6em * 3);
}

.candidate-line {
  display: flex;
  white-space: nowrap;
}

.line-marker {
  color: #7aa2f7;
  margin-right: 4px;
  min-width: 1ch;
}

.file-name {
  color: #a9b1d6;
}

.file-name .highlight {
  color: #9ece6a;
  font-weight: bold;
}

.input-line {
  display: flex;
  align-items: center;
  border-top: 1px solid #282a36;
  padding-top: 8px;
  margin-top: 4px;
}

.prompt {
  color: #7dcfff;
  margin-right: 6px;
  font-weight: bold;
}

.input-text {
  color: #c0caf5;
}

.cursor {
  display: inline-block;
  width: 8px;
  height: 1.2em;
  background: #c0caf5;
  animation: blink 1s step-end infinite;
  vertical-align: text-bottom;
  margin-left: 1px;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
