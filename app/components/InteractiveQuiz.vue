<template>
  <div class="border border-ink-faint p-6">
    <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ title }}</div>

    <div v-if="!answered" class="space-y-2">
      <p class="mb-4 text-[13px] text-ink-light">{{ question }}</p>
      <button
        v-for="(option, i) in options"
        :key="i"
        class="flex w-full items-center gap-3 border border-ink-faint bg-paper p-3.5 text-left text-[13px] transition-all duration-300 ease-out hover:border-blueprint hover:bg-blueprint-bg"
        @click="answer(i)"
      >
        <span class="flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[10px] font-semibold text-ink-muted">
          {{ String.fromCharCode(65 + i) }}
        </span>
        <span class="text-ink-light">{{ option }}</span>
      </button>
    </div>

    <div v-else class="space-y-2">
      <div
        v-for="(option, i) in options"
        :key="i"
        :class="[
          'flex items-center gap-3 border p-3.5 text-[13px]',
          i === correctIndex
            ? 'border-green/30 bg-green/5'
            : i === selectedIndex && i !== correctIndex
              ? 'border-red/30 bg-red/5'
              : 'border-ink-faint opacity-40',
        ]"
      >
        <span
          :class="[
            'flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[10px] font-semibold',
            i === correctIndex ? 'text-green' : 'text-ink-muted',
          ]"
        >
          {{ i === correctIndex ? '&#10003;' : String.fromCharCode(65 + i) }}
        </span>
        <span class="text-ink-light">{{ option }}</span>
      </div>

      <div :class="['mt-3 p-3.5 text-[13px]', isCorrect ? 'bg-green/5 text-green' : 'bg-red/5 text-red']">
        {{ isCorrect ? $t('quiz.correct') : $t('quiz.incorrect') }}
        {{ explanation }}
      </div>

      <button
        class="mt-2 border border-ink-faint px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-ink-muted transition-colors duration-200 hover:border-blueprint hover:text-blueprint"
        @click="reset"
      >
        {{ $t('quiz.tryAgain') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}>();

const answered = ref(false);
const selectedIndex = ref(-1);
const isCorrect = ref(false);

function answer(i: number) {
  selectedIndex.value = i;
  isCorrect.value = i === props.correctIndex;
  answered.value = true;
}

function reset() {
  answered.value = false;
  selectedIndex.value = -1;
  isCorrect.value = false;
}
</script>
