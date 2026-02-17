<template>
  <div class="space-y-0">

    <!-- Header -->
    <section class="animate-section pb-12">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="font-pixel text-3xl leading-tight tracking-wide" style="color: var(--color-mode-spa)">
            SPA
          </h1>
          <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">Single Page {{ $t('application') }}</p>
          <p class="mt-2 font-mono text-xs italic" style="color: var(--color-mode-spa)">{{ $t('tagline') }}</p>
          <p class="mt-3 max-w-lg text-sm leading-relaxed text-ink-light text-justify">{{ $t('subtitle') }}</p>
        </div>
        <RenderingBadge mode="SPA" color="spa" :subtitle="$t('badgeSubtitle')" />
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
              <span class="flex h-6 w-6 shrink-0 items-center justify-center border border-ink-faint font-pixel text-xs" style="color: var(--color-mode-spa)">{{ i }}</span>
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
        <div class="border border-ink-faint p-6" style="background: var(--color-mode-spa-bg)">
          <p class="mb-4 text-sm text-ink-light">{{ $t('liveDemoDesc') }}</p>

          <!-- Legend -->
          <div class="mb-4 flex gap-4 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            <span><span style="color: var(--color-mode-spa)">●</span> client-side only</span>
          </div>

          <div v-if="pending" class="border border-ink-faint bg-paper-warm p-4 text-center">
            <div class="inline-block h-5 w-5 animate-spin rounded-full border-2 border-t-transparent" style="border-color: var(--color-mode-spa); border-top-color: transparent" />
            <p class="mt-2 text-sm text-ink-muted">{{ $t('fetching') }}</p>
          </div>

          <div v-else-if="data" class="space-y-3">
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-spa)">●</span> {{ $t('fetchedAt') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-spa)">{{ data.time }}</div>
            </div>
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-spa)">●</span> {{ $t('randomValue') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-spa)">{{ data.random }}</div>
            </div>
          </div>

          <button
            class="mt-4 border px-4 py-2 text-sm font-mono uppercase tracking-wider transition-colors hover:bg-paper-warm"
            style="border-color: var(--color-mode-spa); color: var(--color-mode-spa)"
            @click="refresh"
          >
            {{ $t('refetchBtn') }}
          </button>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_03 — Client-Only + View Source -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_03</div>
      <div class="flex-1 space-y-4">
        <div class="border border-ink-faint p-6" style="background: var(--color-mode-spa-bg)">
          <h3 class="mb-2 font-mono text-[12px] font-semibold uppercase tracking-wider" style="color: var(--color-mode-spa)">{{ $t('clientOnly') }}</h3>
          <p class="text-sm text-ink-light mb-3">{{ $t('clientOnlyDesc') }}</p>
          <ClientOnly>
            <div class="border border-ink-faint bg-paper-warm p-3 text-sm space-y-1">
              <div><span style="color: var(--color-mode-spa)">{{ $t('clientOnlyText') }}</span></div>
              <div class="text-ink-muted">window.innerWidth = <span style="color: var(--color-mode-spa)">{{ windowWidth }}px</span></div>
              <div class="text-ink-muted">navigator.language = <span style="color: var(--color-mode-spa)">{{ navLang }}</span></div>
              <div class="text-ink-muted">window.devicePixelRatio = <span style="color: var(--color-mode-spa)">{{ dpr }}</span></div>
            </div>
            <template #fallback>
              <div class="border border-ink-faint bg-paper-warm p-3 text-sm text-ink-muted animate-pulse">{{ $t('loadingClientOnly') }}</div>
            </template>
          </ClientOnly>
        </div>

        <Collapsible :title="$t('viewSource')">
          <div class="border border-ink-faint bg-paper-warm p-3 font-mono text-xs text-ink-muted leading-relaxed">
            <div class="text-ink-faint">&lt;!DOCTYPE html&gt;</div>
            <div class="text-ink-faint">&lt;html&gt;</div>
            <div class="text-ink-faint">&lt;head&gt;...&lt;/head&gt;</div>
            <div class="text-ink-faint">&lt;body&gt;</div>
            <div class="ml-4" style="color: var(--color-mode-spa)">&lt;div id="__nuxt"&gt;&lt;/div&gt;</div>
            <div class="ml-4 text-ink-faint">&lt;script src="/entry.js"&gt;&lt;/script&gt;</div>
            <div class="text-ink-faint">&lt;/body&gt;</div>
            <div class="text-ink-faint">&lt;/html&gt;</div>
            <p class="mt-3 font-body text-ink-muted">{{ $t('viewSourceNote') }}</p>
          </div>
        </Collapsible>

        <Collapsible :title="$t('prosCons')">
          <div class="space-y-2 text-sm">
            <div v-for="i in 3" :key="`pro${i}`" class="flex items-start gap-2">
              <span class="font-mono text-green">+</span>
              <span class="text-ink-light">{{ $t(`pro${i}`) }}</span>
            </div>
            <div v-for="i in 3" :key="`con${i}`" class="flex items-start gap-2">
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
        :correct-index="2"
        :explanation="$t('quizExplanation')"
      />
    </section>

    <RenderInfo :title="$t('renderInfoTitle')" dot-color="var(--color-mode-spa)" />
  </div>
</template>

<script setup lang="ts">
const configCode = `routeRules: {
  '/spa': { ssr: false }
}

// Or for the entire app:
// ssr: false`;

const { data, pending, refresh } = await useFetch("/api/time", { server: false });

const quizOpts = computed(() => {
  const { $t } = useNuxtApp();
  return [
    $t('quizOptions.0') !== 'quizOptions.0' ? $t('quizOptions.0') : 'For better SEO',
    $t('quizOptions.1') !== 'quizOptions.1' ? $t('quizOptions.1') : 'For faster initial page load',
    $t('quizOptions.2') !== 'quizOptions.2' ? $t('quizOptions.2') : 'For authenticated dashboards where SEO does not matter',
    $t('quizOptions.3') !== 'quizOptions.3' ? $t('quizOptions.3') : 'For static content like blog posts',
  ];
});

const windowWidth = ref(0);
const navLang = ref("");
const dpr = ref(0);

onMounted(() => {
  windowWidth.value = window.innerWidth;
  navLang.value = navigator.language;
  dpr.value = window.devicePixelRatio;
  window.addEventListener("resize", () => {
    windowWidth.value = window.innerWidth;
  });
});
</script>
