<template>
  <div class="bg-paper overflow-hidden transition-colors duration-200" :class="open ? 'bg-blueprint-bg' : ''">
    <button
      class="flex w-full items-center justify-between px-6 py-4 text-left transition-colors duration-200 hover:bg-blueprint-bg"
      @click="open = !open"
    >
      <span class="text-[13px] font-medium text-ink">{{ title }}</span>
      <svg
        :class="['h-3.5 w-3.5 text-ink-muted transition-transform duration-300 ease-out shrink-0 ml-4', open && 'rotate-180']"
        fill="none" viewBox="0 0 24 24" stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    <div v-show="open" class="border-t border-ink-faint px-6 py-4">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ title: string; defaultOpen?: boolean }>(), {
  defaultOpen: true,
});
const open = ref(props.defaultOpen);
</script>
