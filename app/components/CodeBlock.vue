<template>
  <div class="border border-ink-faint overflow-hidden">
    <div class="flex items-center justify-between border-b border-ink-faint bg-paper-warm px-4 py-2">
      <span class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">{{ filename }}</span>
      <span class="font-mono text-[10px] text-blueprint">{{ lang }}</span>
    </div>
    <pre class="overflow-x-auto bg-paper p-5 text-[13px] leading-relaxed whitespace-pre"><code class="font-mono text-ink-light">{{ code }}</code></pre>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  filename?: string;
  lang?: string;
  code: string;
}>();
</script>
