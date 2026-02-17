<template>
  <div
    ref="container"
    class="wave-ascii select-none overflow-hidden pointer-events-none w-full"
    :style="{ color: color, opacity: opacity }"
    aria-hidden="true"
  >
    <pre class="font-mono text-[11px] leading-[1.3] whitespace-pre">{{ frame }}</pre>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  rows?: number
  color?: string
  opacity?: number
  speed?: number
}>(), {
  rows: 12,
  color: 'var(--color-blueprint)',
  opacity: 0.12,
  speed: 1,
});

const WAVE_CHARS = [' ', ' ', '.', '.', ':', '~', '~', '=', '~', '~', ':', '.', '.', ' ', ' '] as const;
const CHAR_WIDTH = 6.6; // approximate width of a monospace char at 11px

const frame = ref('');
const container = ref<HTMLElement | null>(null);
let cols = 120;
let raf = 0;
let startTime = 0;

function measureCols() {
  if (!container.value) return;
  cols = Math.ceil(container.value.clientWidth / CHAR_WIDTH) + 2;
}

function render(time: number) {
  if (!startTime) startTime = time;
  const elapsed = (time - startTime) * 0.001 * props.speed;

  let output = '';
  for (let y = 0; y < props.rows; y++) {
    for (let x = 0; x < cols; x++) {
      const wave1 = Math.sin(x * 0.08 + elapsed * 1.2 + y * 0.3);
      const wave2 = Math.sin(x * 0.05 - elapsed * 0.8 + y * 0.5) * 0.6;
      const wave3 = Math.sin(x * 0.12 + elapsed * 0.5 - y * 0.2) * 0.3;
      const combined = (wave1 + wave2 + wave3) / 1.9;

      const idx = Math.floor((combined + 1) * 0.5 * (WAVE_CHARS.length - 1));
      output += WAVE_CHARS[Math.max(0, Math.min(idx, WAVE_CHARS.length - 1))];
    }
    if (y < props.rows - 1) output += '\n';
  }

  frame.value = output;
  raf = requestAnimationFrame(render);
}

let resizeObserver: ResizeObserver | null = null;

onMounted(() => {
  measureCols();
  resizeObserver = new ResizeObserver(measureCols);
  if (container.value) resizeObserver.observe(container.value);
  raf = requestAnimationFrame(render);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  resizeObserver?.disconnect();
});
</script>

<style scoped>
.wave-ascii pre {
  font-family: var(--font-mono);
}
</style>
