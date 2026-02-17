<template>
  <div class="space-y-0">

    <!-- Header -->
    <section class="animate-section pb-12">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="font-pixel text-3xl leading-tight tracking-wide" style="color: var(--color-mode-isr)">
            ISR
          </h1>
          <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">Incremental Static {{ $t('regeneration') }}</p>
          <p class="mt-2 font-mono text-xs italic" style="color: var(--color-mode-isr)">{{ $t('tagline') }}</p>
          <p class="mt-3 max-w-lg text-sm leading-relaxed text-ink-light text-justify">{{ $t('subtitle') }}</p>
        </div>
        <RenderingBadge mode="ISR" color="isr" :subtitle="$t('badgeSubtitle')" />
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_01 — How it works -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_01</div>
      <div class="flex-1">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ $t('howItWorks') }}</div>
        <div class="border border-ink-faint p-6">
          <ol class="space-y-4 text-sm text-ink-light">
            <li v-for="i in 4" :key="i" class="flex gap-3">
              <span class="flex h-6 w-6 shrink-0 items-center justify-center border border-ink-faint font-pixel text-xs" style="color: var(--color-mode-isr)">{{ i }}</span>
              <span>{{ $t(`step${i}`) }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_02 — Live Demo -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_02</div>
      <div class="flex-1">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ $t('liveDemo') }}</div>
        <div class="border border-ink-faint p-6" style="background: var(--color-mode-isr-bg)">
          <p class="mb-4 text-sm text-ink-light">{{ $t('liveDemoDesc') }}</p>

          <!-- Legend -->
          <div class="mb-4 flex gap-4 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            <span><span style="color: var(--color-mode-isr)">■</span> cached server data</span>
            <span><span style="color: var(--color-mode-isr)">●</span> client-side</span>
          </div>

          <div v-if="data" class="space-y-3">
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-isr)">■</span> {{ $t('cachedServerTime') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-isr)">{{ data.time }}</div>
            </div>
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-isr)">■</span> {{ $t('cachedRandom') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-isr)">{{ data.random }}</div>
            </div>
          </div>

          <div class="mt-3 border border-ink-faint bg-paper-warm p-3">
            <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
              <span style="color: var(--color-mode-isr)">●</span> {{ $t('clientClock') }}
            </div>
            <div class="font-mono text-sm" style="color: var(--color-mode-isr)">{{ clientTime }}</div>
          </div>

          <!-- Cache age bar -->
          <div class="mt-3 border p-3" style="border-color: var(--color-mode-isr-light); background: var(--color-mode-isr-bg)">
            <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted mb-1">{{ $t('cacheAge') }}</div>
            <div class="h-2 bg-paper-warm overflow-hidden border border-ink-faint">
              <div
                class="h-full transition-all duration-1000"
                style="background: var(--color-mode-isr)"
                :style="{ width: `${Math.min(cacheAge / 60 * 100, 100)}%` }"
              />
            </div>
            <div class="flex justify-between mt-1 text-[10px] font-mono text-ink-muted">
              <span>{{ $t('fresh') }}</span>
              <span style="color: var(--color-mode-isr)">{{ cacheAge }}s</span>
              <span>{{ $t('stale') }}</span>
            </div>
          </div>

          <p class="mt-3 text-[11px] text-ink-muted">{{ $t('hardRefreshNote') }}</p>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_03 — ISR vs SSG + Config -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_03</div>
      <div class="flex-1 space-y-4">
        <Collapsible :title="$t('isrVsSsg')">
          <div class="space-y-3 text-sm text-ink-light">
            <div class="grid grid-cols-2 gap-3">
              <div class="border border-ink-faint bg-paper-warm p-3">
                <div class="text-[10px] font-mono font-medium mb-1" style="color: var(--color-mode-ssg)">SSG</div>
                <p>{{ $t('isrVsSsgSSG') }}</p>
              </div>
              <div class="border border-ink-faint bg-paper-warm p-3">
                <div class="text-[10px] font-mono font-medium mb-1" style="color: var(--color-mode-isr)">ISR</div>
                <p>{{ $t('isrVsSsgISR') }}</p>
              </div>
            </div>
            <p>{{ $t('isrVsSsgNote') }}</p>
          </div>
        </Collapsible>

        <Collapsible :title="$t('prosCons')">
          <div class="space-y-2 text-sm">
            <div v-for="i in 3" :key="`pro${i}`" class="flex items-start gap-2">
              <span class="font-mono text-green">+</span>
              <span class="text-ink-light">{{ $t(`pro${i}`) }}</span>
            </div>
            <div v-for="i in 2" :key="`con${i}`" class="flex items-start gap-2">
              <span class="font-mono text-red">-</span>
              <span class="text-ink-light">{{ $t(`con${i}`) }}</span>
            </div>
          </div>
        </Collapsible>

        <CodeBlock filename="nuxt.config.ts" lang="ts" :code="configCode" />
      </div>
    </section>

    <div class="dash-separator" />

    <!-- Quiz -->
    <section class="animate-section py-12">
      <InteractiveQuiz
        :title="$t('quizTitle')"
        :question="$t('quizQuestion')"
        :options="quizOpts"
        :correct-index="1"
        :explanation="$t('quizExplanation')"
      />
    </section>

    <RenderInfo :title="$t('renderInfoTitle')" dot-color="var(--color-mode-isr)" :server-time="data?.time" />
  </div>
</template>

<script setup lang="ts">
const configCode = `routeRules: {
  '/isr': { isr: 60 }  // revalidate every 60s
}`;

const { data } = await useFetch("/api/time");

const quizOpts = computed(() => {
  const { $t } = useNuxtApp();
  return [
    $t('quizOptions.0') !== 'quizOptions.0' ? $t('quizOptions.0') : 'They see an error page',
    $t('quizOptions.1') !== 'quizOptions.1' ? $t('quizOptions.1') : 'They get the stale cached version while the server regenerates in the background',
    $t('quizOptions.2') !== 'quizOptions.2' ? $t('quizOptions.2') : 'They wait for the server to fully re-render the page',
    $t('quizOptions.3') !== 'quizOptions.3' ? $t('quizOptions.3') : 'The page falls back to client-side rendering',
  ];
});

const clientTime = ref(new Date().toLocaleTimeString());
const cacheAge = ref(0);

onMounted(() => {
  const interval = setInterval(() => {
    clientTime.value = new Date().toLocaleTimeString();
    cacheAge.value = Math.min(cacheAge.value + 1, 60);
  }, 1000);
  onUnmounted(() => clearInterval(interval));
});
</script>
