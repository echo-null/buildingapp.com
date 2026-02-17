<template>
  <div class="space-y-0">

    <!-- Header -->
    <section class="animate-section pb-12">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="font-pixel text-3xl leading-tight tracking-wide" style="color: var(--color-mode-ssr)">
            SSR
          </h1>
          <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">Server-Side {{ $t('rendering') }}</p>
          <p class="mt-2 font-mono text-xs italic" style="color: var(--color-mode-ssr)">{{ $t('tagline') }}</p>
          <p class="mt-3 max-w-lg text-sm leading-relaxed text-ink-light text-justify">{{ $t('subtitle') }}</p>
        </div>
        <RenderingBadge mode="SSR" color="ssr" :subtitle="$t('badgeSubtitle')" />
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
              <span class="flex h-6 w-6 shrink-0 items-center justify-center border border-ink-faint font-pixel text-xs" style="color: var(--color-mode-ssr)">{{ i }}</span>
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
        <div class="border border-ink-faint p-6" style="background: var(--color-mode-ssr-bg)">
          <p class="mb-4 text-sm text-ink-light">{{ $t('liveDemoDesc') }}</p>

          <!-- Legend -->
          <div class="mb-4 flex gap-4 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            <span><span style="color: var(--color-mode-ssr)">■</span> server-rendered</span>
            <span><span style="color: var(--color-mode-ssr)">●</span> client-side</span>
          </div>

          <div v-if="data" class="space-y-3">
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-ssr)">■</span> {{ $t('serverTimestamp') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-ssr)">{{ data.time }}</div>
            </div>
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-ssr)">■</span> {{ $t('randomValue') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-ssr)">{{ data.random }}</div>
            </div>
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-ssr)">■</span> {{ $t('serverPid') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-ssr)">{{ data.pid }}</div>
            </div>
            <div class="border border-ink-faint bg-paper-warm p-3">
              <div class="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span style="color: var(--color-mode-ssr)">●</span> {{ $t('refreshCount') }}
              </div>
              <div class="font-mono text-sm" style="color: var(--color-mode-ssr)">{{ refreshCount }}</div>
            </div>
          </div>

          <button
            class="mt-4 border px-4 py-2 text-sm font-mono uppercase tracking-wider transition-colors hover:bg-paper-warm"
            style="border-color: var(--color-mode-ssr); color: var(--color-mode-ssr)"
            @click="doRefresh"
          >
            {{ $t('refreshBtn') }}
          </button>
          <p class="mt-2 text-[11px] text-ink-muted">{{ $t('refreshNote') }}</p>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_03 — Pros & Cons + Config -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_03</div>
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

    <RenderInfo :title="$t('renderInfoTitle')" dot-color="var(--color-mode-ssr)" :server-time="data?.time" />
  </div>
</template>

<script setup lang="ts">
const configCode = `routeRules: {
  '/ssr': { ssr: true }  // default behavior
}`;

const { data, refresh } = await useFetch("/api/time");
const refreshCount = ref(0);

const quizOpts = computed(() => {
  const { $t } = useNuxtApp();
  return [
    $t('quizOptions.0') !== 'quizOptions.0' ? $t('quizOptions.0') : 'The page fully reloads from the server',
    $t('quizOptions.1') !== 'quizOptions.1' ? $t('quizOptions.1') : 'The client calls $fetch() to the API without a page reload',
    $t('quizOptions.2') !== 'quizOptions.2' ? $t('quizOptions.2') : 'The cached version is shown',
    $t('quizOptions.3') !== 'quizOptions.3' ? $t('quizOptions.3') : 'Nothing — SSR only works on first load',
  ];
});

async function doRefresh() {
  refreshCount.value++;
  await refresh();
}
</script>
