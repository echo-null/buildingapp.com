<template>
  <div class="fixed bottom-0 left-0 right-0 z-40 border-t-2 border-blueprint bg-paper/95 backdrop-blur-sm shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
    <div class="mx-auto max-w-5xl px-8 py-3 flex items-center justify-between gap-6">
      <div class="flex items-center gap-3">
        <div class="h-2 w-2 rounded-full animate-pulse" :style="{ background: dotColor || 'var(--color-blueprint)' }" />
        <span class="font-pixel text-[11px] tracking-wide text-ink">{{ title }}</span>
      </div>
      <div class="flex items-center gap-6 font-mono text-[11px]">
        <div class="flex items-center gap-2">
          <span class="text-ink-muted">{{ $t('renderInfo.renderedOn') }}</span>
          <span class="font-semibold" :style="{ color: renderedOn === $t('renderInfo.server') ? 'var(--color-mode-ssr)' : 'var(--color-mode-spa)' }">{{ renderedOn }}</span>
        </div>
        <div class="hidden sm:flex items-center gap-2">
          <span class="text-ink-muted">{{ $t('renderInfo.currentTime') }}</span>
          <span class="text-ink font-medium tabular-nums">{{ now }}</span>
        </div>
        <div v-if="serverTime" class="hidden md:flex items-center gap-2">
          <span class="text-ink-muted">{{ $t('renderInfo.serverTime') }}</span>
          <span class="text-ink font-medium tabular-nums">{{ serverTime }}</span>
        </div>
      </div>
    </div>
  </div>
  <!-- Spacer to prevent content from being hidden behind the fixed bar -->
  <div class="h-14" />
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  dotColor?: string;
  serverTime?: string;
}>();

const renderedOn = computed(() => {
  const { $t } = useNuxtApp();
  return import.meta.server ? $t('renderInfo.server') : $t('renderInfo.client');
});
const now = ref(new Date().toLocaleTimeString());

onMounted(() => {
  const interval = setInterval(() => {
    now.value = new Date().toLocaleTimeString();
  }, 1000);
  onUnmounted(() => clearInterval(interval));
});
</script>
