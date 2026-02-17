<template>
  <div class="space-y-0">

    <!-- Header -->
    <section class="animate-section pb-12">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="font-pixel text-3xl leading-tight tracking-wide" style="color: var(--color-mode-ssg)">
            SSG
          </h1>
          <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">Static Site {{ $t('generation') }}</p>
          <p class="mt-2 font-mono text-xs italic" style="color: var(--color-mode-ssg)">{{ $t('tagline') }}</p>
          <p class="mt-3 max-w-lg text-sm leading-relaxed text-ink-light text-justify">{{ $t('subtitle') }}</p>
        </div>
        <RenderingBadge mode="SSG" color="ssg" :subtitle="$t('badgeSubtitle')" />
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_01 — SSG Explained: Build → Hydrate → SPA -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_01</div>
      <div class="flex-1">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ $t('ssgExplained') }}</div>
        <div class="border border-ink-faint p-6 space-y-4">
          <p class="text-sm text-ink-light text-justify">{{ $t('afterFirstPaint') }}</p>

          <!-- Build → Hydrate → SPA flow -->
          <div class="flex items-center gap-0 overflow-x-auto">
            <div class="flex-1 text-center border border-ink-faint px-4 py-3 min-w-[120px] transition-colors duration-300 hover:border-ink-light" style="background: var(--color-mode-ssg-bg)">
              <div class="font-pixel text-xs" style="color: var(--color-mode-ssg)">BUILD</div>
              <div class="font-mono text-[9px] text-ink-muted mt-1">{{ $t('buildPhase') }}</div>
            </div>
            <div class="w-6 h-px bg-ink-faint shrink-0 relative">
              <div class="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-ink-faint" />
            </div>
            <div class="flex-1 text-center border border-ink-faint px-4 py-3 min-w-[120px] transition-colors duration-300 hover:border-ink-light" style="background: var(--color-mode-ssg-bg)">
              <div class="font-pixel text-xs" style="color: var(--color-mode-ssg)">HYDRATE</div>
              <div class="font-mono text-[9px] text-ink-muted mt-1">{{ $t('hydratePhase') }}</div>
            </div>
            <div class="w-6 h-px bg-ink-faint shrink-0 relative">
              <div class="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-ink-faint" />
            </div>
            <div class="flex-1 text-center border border-ink-faint px-4 py-3 min-w-[120px] transition-colors duration-300 hover:border-ink-light" style="background: var(--color-mode-spa-bg)">
              <div class="font-pixel text-xs" style="color: var(--color-mode-spa)">SPA</div>
              <div class="font-mono text-[9px] text-ink-muted mt-1">{{ $t('spaPhase') }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_02 — How it works -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_02</div>
      <div class="flex-1">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ $t('howItWorks') }}</div>
        <div class="border border-ink-faint p-6">
          <ol class="space-y-4 text-sm text-ink-light">
            <li v-for="i in 4" :key="i" class="flex gap-3">
              <span class="flex h-6 w-6 shrink-0 items-center justify-center border border-ink-faint font-pixel text-xs" style="color: var(--color-mode-ssg)">{{ i }}</span>
              <span>{{ $t(`step${i}`) }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_03 — Live Demo -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_03</div>
      <div class="flex-1">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ $t('liveDemo') }}</div>
        <div class="border border-ink-faint p-6" style="background: var(--color-mode-ssg-bg)">
          <p class="mb-4 text-sm text-ink-light">{{ $t('liveDemoDesc') }}</p>

          <!-- Legend -->
          <div class="mb-4 flex gap-4 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            <span><span style="color: var(--color-mode-ssg)">■</span> build-time frozen</span>
            <span><span style="color: var(--color-mode-spa)">●</span> client-side live</span>
          </div>

          <div v-if="data" class="space-y-3">
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-ssg)">■</span> {{ $t('preRenderedAt') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-ssg)">{{ data.time }}</div>
            </div>
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-ssg)">■</span> {{ $t('frozenRandom') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-ssg)">{{ data.random }}</div>
            </div>
          </div>

          <div class="mt-3 border border-ink-faint bg-paper-warm p-3">
            <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
              <span style="color: var(--color-mode-spa)">●</span> {{ $t('clientClock') }}
            </div>
            <div class="font-mono text-sm" style="color: var(--color-mode-spa)">{{ clientTime }}</div>
          </div>

          <div class="mt-3 border p-3" style="border-color: var(--color-mode-ssg-light); background: var(--color-mode-ssg-bg)">
            <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted mb-1">
              <span style="color: var(--color-mode-spa)">●</span> {{ $t('interactiveCounter') }}
            </div>
            <div class="flex items-center gap-3">
              <button
                class="border px-3 py-1 text-sm font-mono transition-colors hover:bg-paper-warm"
                style="border-color: var(--color-mode-ssg); color: var(--color-mode-ssg)"
                @click="count--"
              >-</button>
              <span class="font-mono text-lg" style="color: var(--color-mode-ssg)">{{ count }}</span>
              <button
                class="border px-3 py-1 text-sm font-mono transition-colors hover:bg-paper-warm"
                style="border-color: var(--color-mode-ssg); color: var(--color-mode-ssg)"
                @click="count++"
              >+</button>
            </div>
            <p class="mt-1 text-[11px] text-ink-muted">{{ $t('counterNote') }}</p>
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_04 — Pros & Cons + Config -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_04</div>
      <div class="flex-1 space-y-4">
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

    <RenderInfo :title="$t('renderInfoTitle')" dot-color="var(--color-mode-ssg)" :server-time="data?.time" />
  </div>
</template>

<script setup lang="ts">
const configCode = `routeRules: {
  '/ssg': { prerender: true }
}

// Or generate entire site:
// nuxt generate`;

const { data } = await useFetch("/api/time");
const count = ref(0);

const quizOpts = computed(() => {
  const { $t } = useNuxtApp();
  return [
    $t('quizOptions.0') !== 'quizOptions.0' ? $t('quizOptions.0') : 'On every user request',
    $t('quizOptions.1') !== 'quizOptions.1' ? $t('quizOptions.1') : 'At build time only',
    $t('quizOptions.2') !== 'quizOptions.2' ? $t('quizOptions.2') : 'In the browser after JavaScript loads',
    $t('quizOptions.3') !== 'quizOptions.3' ? $t('quizOptions.3') : 'SSG pages cannot fetch data',
  ];
});

const clientTime = ref(new Date().toLocaleTimeString());
onMounted(() => {
  const interval = setInterval(() => {
    clientTime.value = new Date().toLocaleTimeString();
  }, 1000);
  onUnmounted(() => clearInterval(interval));
});
</script>
