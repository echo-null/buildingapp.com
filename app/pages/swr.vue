<template>
  <div class="space-y-0">

    <!-- Header -->
    <section class="animate-section pb-12">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="font-pixel text-3xl leading-tight tracking-wide" style="color: var(--color-mode-swr)">
            SWR
          </h1>
          <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">Stale-While-{{ $t('revalidate') }}</p>
          <p class="mt-2 font-mono text-xs italic" style="color: var(--color-mode-swr)">{{ $t('tagline') }}</p>
          <p class="mt-3 max-w-lg text-sm leading-relaxed text-ink-light text-justify">{{ $t('subtitle') }}</p>
        </div>
        <RenderingBadge mode="SWR" color="swr" :subtitle="$t('badgeSubtitle')" />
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
              <span class="flex h-6 w-6 shrink-0 items-center justify-center border border-ink-faint font-pixel text-xs" style="color: var(--color-mode-swr)">{{ i }}</span>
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
        <div class="border border-ink-faint p-6" style="background: var(--color-mode-swr-bg)">
          <p class="mb-4 text-sm text-ink-light">{{ $t('liveDemoDesc') }}</p>

          <!-- Legend -->
          <div class="mb-4 flex gap-4 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            <span><span style="color: var(--color-mode-swr)">■</span> cached server data</span>
            <span><span style="color: var(--color-mode-swr)">●</span> client-side</span>
          </div>

          <div v-if="data" class="space-y-3">
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-swr)">■</span> {{ $t('cachedServerTime') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-swr)">{{ data.time }}</div>
            </div>
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-swr)">■</span> {{ $t('cachedRandom') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-swr)">{{ data.random }}</div>
            </div>
          </div>

          <div class="mt-3 border border-ink-faint bg-paper-warm p-3">
            <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
              <span style="color: var(--color-mode-swr)">●</span> {{ $t('clientClock') }}
            </div>
            <div class="font-mono text-sm" style="color: var(--color-mode-swr)">{{ clientTime }}</div>
          </div>

          <!-- SWR timeline visualization -->
          <div class="mt-3 border p-3" style="border-color: var(--color-mode-swr-light); background: var(--color-mode-swr-bg)">
            <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted mb-2">{{ $t('swrTimeline') }}</div>
            <div class="space-y-2">
              <div v-for="(event, i) in swrTimeline" :key="i" class="flex items-center gap-2 text-xs">
                <div class="h-2 w-2" :style="{ background: event.active ? 'var(--color-mode-swr)' : 'var(--color-ink-faint)' }" />
                <span :class="event.active ? '' : 'text-ink-faint'" :style="event.active ? { color: 'var(--color-mode-swr)' } : {}">{{ event.label }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_03 — SWR vs ISR + Best Use Cases + Config -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_03</div>
      <div class="flex-1 space-y-4">
        <Collapsible :title="$t('swrVsIsr')">
          <div class="space-y-3 text-sm text-ink-light">
            <div class="grid grid-cols-2 gap-3">
              <div class="border border-ink-faint bg-paper-warm p-3">
                <div class="text-[10px] font-mono font-medium mb-1" style="color: var(--color-mode-isr)">ISR</div>
                <p>{{ $t('swrVsIsrISR') }}</p>
              </div>
              <div class="border border-ink-faint bg-paper-warm p-3">
                <div class="text-[10px] font-mono font-medium mb-1" style="color: var(--color-mode-swr)">SWR</div>
                <p>{{ $t('swrVsIsrSWR') }}</p>
              </div>
            </div>
            <p>{{ $t('swrVsIsrNote') }}</p>
          </div>
        </Collapsible>

        <div class="border border-ink-faint p-6">
          <h2 class="mb-3 font-mono text-[12px] font-semibold uppercase tracking-wider text-ink">{{ $t('bestUseCases') }}</h2>
          <ul class="space-y-1.5 text-sm text-ink-light">
            <li v-for="i in 4" :key="i" class="flex items-center gap-2">
              <span style="color: var(--color-mode-swr)">~</span> {{ $t(`useCase${i}`) }}
            </li>
          </ul>
        </div>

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
        :correct-index="0"
        :explanation="$t('quizExplanation')"
      />
    </section>

    <RenderInfo :title="$t('renderInfoTitle')" dot-color="var(--color-mode-swr)" :server-time="data?.time" />
  </div>
</template>

<script setup lang="ts">
const configCode = `routeRules: {
  '/swr': { swr: 30 }  // serve stale, revalidate every 30s
}`;

const { data } = await useFetch("/api/time");

const quizOpts = computed(() => {
  const { $t } = useNuxtApp();
  return [
    $t('quizOptions.0') !== 'quizOptions.0' ? $t('quizOptions.0') : 'The user who triggered the revalidation',
    $t('quizOptions.1') !== 'quizOptions.1' ? $t('quizOptions.1') : 'All users after the TTL expires',
    $t('quizOptions.2') !== 'quizOptions.2' ? $t('quizOptions.2') : 'Only bots and crawlers',
    $t('quizOptions.3') !== 'quizOptions.3' ? $t('quizOptions.3') : 'Nobody — SWR always shows fresh content',
  ];
});

const clientTime = ref(new Date().toLocaleTimeString());
const swrStep = ref(0);

const swrTimeline = computed(() => {
  const { $t } = useNuxtApp();
  return [
    { label: $t('timeline1'), active: swrStep.value >= 0 },
    { label: $t('timeline2'), active: swrStep.value >= 1 },
    { label: $t('timeline3'), active: swrStep.value >= 2 },
    { label: $t('timeline4'), active: swrStep.value >= 3 },
    { label: $t('timeline5'), active: swrStep.value >= 4 },
  ];
});

onMounted(() => {
  const interval = setInterval(() => {
    clientTime.value = new Date().toLocaleTimeString();
  }, 1000);

  let step = 0;
  const timeline = setInterval(() => {
    step++;
    swrStep.value = step;
    if (step >= 4) clearInterval(timeline);
  }, 1500);

  onUnmounted(() => {
    clearInterval(interval);
    clearInterval(timeline);
  });
});
</script>
