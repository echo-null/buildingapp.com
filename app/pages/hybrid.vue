<template>
  <div class="space-y-0">

    <!-- Header -->
    <section class="animate-section pb-12">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="font-pixel text-3xl leading-tight tracking-wide" style="color: var(--color-mode-hybrid)">
            HYBRID
          </h1>
          <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">{{ $t('hybrid') }} Rendering</p>
          <p class="mt-4 max-w-lg text-sm leading-relaxed text-ink-light text-justify">{{ $t('subtitle') }}</p>
        </div>
        <RenderingBadge mode="Hybrid" color="hybrid" :subtitle="$t('badgeSubtitle')" />
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_01 — Route Rules Config -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_01</div>
      <div class="flex-1 min-w-0">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ $t('routeRulesTitle') }}</div>
        <div class="border border-ink-faint p-6" style="background: var(--color-mode-hybrid-bg)">
          <p class="mb-4 text-sm text-ink-light">{{ $t('routeRulesDesc') }}</p>
          <CodeBlock filename="nuxt.config.ts" lang="ts" :code="routeRulesCode" />
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_02 — Route Cards with mode colors -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_02</div>
      <div class="flex-1 min-w-0">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">Route Map</div>
        <div class="grid gap-px bg-ink-faint sm:grid-cols-2 lg:grid-cols-4 border border-ink-faint">
          <NuxtLink
            v-for="route in routes"
            :key="route.path"
            :to="$localePath(route.path)"
            class="group bg-paper p-4 transition-all duration-300 ease-out hover:bg-paper-warm"
          >
            <div class="mb-2 flex items-center justify-between">
              <code class="text-sm font-medium text-ink">{{ route.path }}</code>
              <span
                class="px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider"
                :style="{ color: modeColor(route.mode), background: modeBg(route.mode) }"
              >
                {{ route.mode }}
              </span>
            </div>
            <p class="text-[11px] text-ink-muted group-hover:text-ink-light transition-colors">{{ $t(`routes.${route.key}`) }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_03 — When to use + Decision tree -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_03</div>
      <div class="flex-1 min-w-0">
        <div class="grid gap-6 lg:grid-cols-2">
          <div class="border border-ink-faint p-6">
            <h2 class="mb-3 font-mono text-[12px] font-semibold uppercase tracking-wider text-ink">{{ $t('whenToUse') }}</h2>
            <div class="space-y-3 text-sm">
              <div v-for="m in ['SSR', 'SSG', 'SPA', 'ISR', 'SWR']" :key="m" class="flex gap-3">
                <span class="shrink-0 font-mono font-medium w-10" :style="{ color: modeColor(m) }">{{ m }}</span>
                <span class="text-ink-light">{{ $t(`when${m}`) }}</span>
              </div>
            </div>
          </div>

          <!-- Interactive decision tree -->
          <div class="border border-ink-faint p-6">
            <h2 class="mb-3 font-mono text-[12px] font-semibold uppercase tracking-wider text-ink">{{ $t('decisionGuide') }}</h2>
            <div v-if="!decisionResult" class="space-y-3">
              <p class="text-sm text-ink-light">{{ currentQuestion.question }}</p>
              <div class="flex gap-2">
                <button
                  v-for="option in currentQuestion.options"
                  :key="option.label"
                  class="border border-ink-faint px-4 py-2 text-sm font-mono transition-all hover:bg-paper-warm"
                  style="color: var(--color-mode-hybrid)"
                  @click="answerDecision(option.next)"
                >
                  {{ option.label }}
                </button>
              </div>
              <div class="flex items-center gap-1 mt-2">
                <div
                  v-for="i in decisionQuestions.length"
                  :key="i"
                  class="h-1 w-6"
                  :style="{ background: i - 1 <= decisionStep ? 'var(--color-mode-hybrid)' : 'var(--color-ink-faint)' }"
                />
              </div>
            </div>
            <div v-else class="space-y-3">
              <div class="border p-4" :style="{ borderColor: modeLight(decisionResult), background: modeBg(decisionResult) }">
                <div class="text-lg font-pixel" :style="{ color: modeColor(decisionResult) }">
                  {{ decisionResult }}
                </div>
                <p class="mt-1 text-sm text-ink-light">{{ $t(`result${decisionResult}`) }}</p>
              </div>
              <button
                class="border border-ink-faint px-4 py-2 text-sm font-mono text-ink-light transition-colors hover:bg-paper-warm"
                @click="resetDecision"
              >
                {{ $t('tryAgain') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_04 — E-commerce example -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_04</div>
      <div class="flex-1 min-w-0">
        <Collapsible :title="$t('ecommerceTitle')">
          <div class="space-y-3 text-sm text-ink-light">
            <p>{{ $t('ecommerceDesc') }}</p>
            <div class="grid gap-3 sm:grid-cols-2">
              <div class="border border-ink-faint bg-paper-warm p-3">
                <code class="text-xs" style="color: var(--color-mode-ssr)">/products/:id</code>
                <p class="mt-1">{{ $t('ecommerceSSR') }}</p>
              </div>
              <div class="border border-ink-faint bg-paper-warm p-3">
                <code class="text-xs" style="color: var(--color-mode-ssg)">/about, /terms</code>
                <p class="mt-1">{{ $t('ecommerceSSG') }}</p>
              </div>
              <div class="border border-ink-faint bg-paper-warm p-3">
                <code class="text-xs" style="color: var(--color-mode-spa)">/dashboard/**</code>
                <p class="mt-1">{{ $t('ecommerceSPA') }}</p>
              </div>
              <div class="border border-ink-faint bg-paper-warm p-3">
                <code class="text-xs" style="color: var(--color-mode-isr)">/blog/:slug</code>
                <p class="mt-1">{{ $t('ecommerceISR') }}</p>
              </div>
            </div>
            <CodeBlock filename="nuxt.config.ts" lang="ts" :code="ecommerceCode" />
          </div>
        </Collapsible>
      </div>
    </section>

    <div class="dash-separator" />

    <RenderInfo :title="$t('renderInfoTitle')" dot-color="var(--color-mode-hybrid)" :server-time="serverTime" />
  </div>
</template>

<script setup lang="ts">
import { MODE_COLORS, MODE_COLORS_BG, MODE_COLORS_LIGHT, type RenderMode } from '~/composables/useModeColors';

const serverTime = ref("");
onServerPrefetch(() => {
  serverTime.value = new Date().toLocaleTimeString();
});

function modeColor(mode: string): string {
  return MODE_COLORS[(mode.toLowerCase()) as RenderMode] ?? '';
}
function modeBg(mode: string): string {
  return MODE_COLORS_BG[(mode.toLowerCase()) as RenderMode] ?? '';
}
function modeLight(mode: string): string {
  return MODE_COLORS_LIGHT[(mode.toLowerCase()) as RenderMode] ?? '';
}

const routeRulesCode = `routeRules: {
  '/': { prerender: true },
  '/ssr': { ssr: true },
  '/ssg': { prerender: true },
  '/spa': { ssr: false },
  '/isr': { isr: 60 },
  '/swr': { swr: 30 },
  '/lifecycle': { ssr: true },
  '/hybrid': { ssr: true },
}`;

const ecommerceCode = `routeRules: {
  '/products/**': { ssr: true },
  '/about': { prerender: true },
  '/terms': { prerender: true },
  '/dashboard/**': { ssr: false },
  '/blog/**': { isr: 300 },
}`;

const routes = [
  { path: "/", mode: "SSG", key: "home" },
  { path: "/ssr", mode: "SSR", key: "ssr" },
  { path: "/ssg", mode: "SSG", key: "ssg" },
  { path: "/spa", mode: "SPA", key: "spa" },
  { path: "/isr", mode: "ISR", key: "isr" },
  { path: "/swr", mode: "SWR", key: "swr" },
  { path: "/lifecycle", mode: "SSR", key: "lifecycle" },
  { path: "/hybrid", mode: "SSR", key: "hybrid" },
];

const decisionStep = ref(0);
const decisionResult = ref("");

const decisionQuestions = computed(() => {
  const { $t } = useNuxtApp();
  return [
    {
      question: $t('q1'),
      options: [
        { label: $t('q1Yes'), next: "seo-yes" },
        { label: $t('q1No'), next: "SPA" },
      ],
    },
    {
      question: $t('q2'),
      options: [
        { label: $t('q2Yes'), next: "SSR" },
        { label: $t('q2No'), next: "step3" },
      ],
    },
    {
      question: $t('q3'),
      options: [
        { label: $t('q3Rarely'), next: "SSG" },
        { label: $t('q3Often'), next: "step4" },
      ],
    },
    {
      question: $t('q4'),
      options: [
        { label: $t('q4Yes'), next: "SWR" },
        { label: $t('q4No'), next: "ISR" },
      ],
    },
  ];
});

const currentQuestion = computed(() => decisionQuestions.value[decisionStep.value]);

function answerDecision(next: string) {
  if (["SSR", "SSG", "SPA", "ISR", "SWR"].includes(next)) {
    decisionResult.value = next;
  } else if (next === "seo-yes") {
    decisionStep.value = 1;
  } else if (next === "step3") {
    decisionStep.value = 2;
  } else if (next === "step4") {
    decisionStep.value = 3;
  }
}

function resetDecision() {
  decisionStep.value = 0;
  decisionResult.value = "";
}
</script>
