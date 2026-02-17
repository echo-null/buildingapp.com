<template>
  <div class="inline-flex items-center gap-2.5 border border-ink-faint px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider">
    <div class="h-1.5 w-1.5 rounded-full animate-pulse" :style="dotStyle" />
    <span class="font-medium text-ink">{{ mode }}</span>
    <span v-if="subtitle" class="text-ink-muted">{{ subtitle }}</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  mode: string;
  subtitle?: string;
  color?: string;
}>();

const dotStyle = computed(() =>
  props.color
    ? { backgroundColor: `var(--color-mode-${props.color})` }
    : { backgroundColor: 'var(--color-blueprint)' }
);
</script>
