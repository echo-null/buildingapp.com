<template>
  <div class="space-y-0">

    <!-- Header -->
    <section class="animate-section pb-12">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="font-pixel text-3xl leading-tight tracking-wide" style="color: var(--color-mode-lifecycle)">
            LIFECYCLE
          </h1>
          <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">Nuxt {{ $t('lifecycle') }}</p>
          <p class="mt-4 max-w-lg text-sm leading-relaxed text-ink-light text-justify">{{ $t('subtitle') }}</p>
        </div>
        <RenderingBadge mode="Lifecycle" color="lifecycle" :subtitle="$t('badgeSubtitle')" />
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_01 — Navigation type indicator -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_01</div>
      <div class="flex-1">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">Navigation Detected</div>
        <div
          class="border p-6"
          :style="{
            borderColor: wasClientNav ? 'var(--color-mode-spa-light)' : 'var(--color-mode-ssr-light)',
            background: wasClientNav ? 'var(--color-mode-spa-bg)' : 'var(--color-mode-ssr-bg)',
          }"
        >
          <!-- Legend -->
          <div class="mb-4 flex gap-4 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            <span><span style="color: var(--color-mode-ssr)">■</span> server hooks</span>
            <span><span style="color: var(--color-mode-spa)">●</span> client hooks</span>
          </div>

          <div class="flex items-center gap-3 mb-3">
            <div class="h-3 w-3 animate-pulse" :style="{ background: wasClientNav ? 'var(--color-mode-spa)' : 'var(--color-mode-ssr)' }" />
            <span class="text-lg font-pixel" :style="{ color: wasClientNav ? 'var(--color-mode-spa)' : 'var(--color-mode-ssr)' }">
              {{ wasClientNav ? $t('navIndicator.clientTitle') : $t('navIndicator.serverTitle') }}
            </span>
          </div>

          <p v-if="!wasClientNav" class="text-sm text-ink-light mb-4">{{ $t('navIndicator.serverDesc') }}</p>
          <p v-else class="text-sm text-ink-light mb-4">{{ $t('navIndicator.clientDesc') }}</p>

          <!-- Hooks comparison table -->
          <div class="grid grid-cols-2 gap-3 mb-4">
            <div class="border bg-paper p-3" style="border-color: var(--color-mode-ssr-light)">
              <h4 class="text-[10px] font-mono font-semibold uppercase tracking-wide mb-2" style="color: var(--color-mode-ssr)">
                ■ {{ $t('navIndicator.serverPath') }}
              </h4>
              <ul class="space-y-1 text-xs">
                <li class="flex items-center gap-2">
                  <span class="font-mono text-green">&#10003;</span>
                  <span class="text-ink-light">{{ $t('navIndicator.setupServer') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="font-mono text-green">&#10003;</span>
                  <span class="text-ink-light">{{ $t('navIndicator.onServerPrefetch') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="font-mono text-green">&#10003;</span>
                  <span class="text-ink-light">{{ $t('navIndicator.htmlPrerendered') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="font-mono text-green">&#10003;</span>
                  <span class="text-ink-light">{{ $t('navIndicator.onBeforeMount') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="font-mono text-green">&#10003;</span>
                  <span class="text-ink-light">{{ $t('navIndicator.onMountedHydration') }}</span>
                </li>
              </ul>
            </div>
            <div class="border bg-paper p-3" style="border-color: var(--color-mode-spa-light)">
              <h4 class="text-[10px] font-mono font-semibold uppercase tracking-wide mb-2" style="color: var(--color-mode-spa)">
                ● {{ $t('navIndicator.clientPath') }}
              </h4>
              <ul class="space-y-1 text-xs">
                <li class="flex items-center gap-2">
                  <span class="font-mono" style="color: var(--color-mode-spa)">&#10003;</span>
                  <span class="text-ink-light">{{ $t('navIndicator.setupClient') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="font-mono text-red">&#10007;</span>
                  <span class="text-ink-faint line-through">{{ $t('navIndicator.onServerPrefetch') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="font-mono text-red">&#10007;</span>
                  <span class="text-ink-faint line-through">{{ $t('navIndicator.htmlPrerendered') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="font-mono" style="color: var(--color-mode-spa)">&#10003;</span>
                  <span class="text-ink-light">{{ $t('navIndicator.onBeforeMount') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="font-mono" style="color: var(--color-mode-spa)">&#10003;</span>
                  <span class="text-ink-light">{{ $t('navIndicator.onMounted') }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="border border-ink-faint bg-paper-warm px-4 py-2.5 text-sm">
            <strong class="text-ink">{{ $t('navIndicator.tryIt') }}</strong>
            <span class="text-ink-light"> {{ $t('navIndicator.hardRefresh') }} </span>
            <kbd class="border border-ink-faint bg-paper px-1.5 py-0.5 text-xs font-mono text-ink-muted">Cmd+Shift+R</kbd>
            <span class="text-ink-light"> {{ $t('navIndicator.toSeeServer') }} </span>
            <NuxtLink :to="$localePath('/')" style="color: var(--color-mode-ssr)" class="underline underline-offset-2">{{ $t('navIndicator.home') }}</NuxtLink>
            <span class="text-ink-light"> {{ $t('navIndicator.toSeeClient') }}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_02 — Hook timeline -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_02</div>
      <div class="flex-1">
        <div class="grid gap-6 lg:grid-cols-2">
          <!-- Hook timeline -->
          <div>
            <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ $t('hookTimeline') }}</div>
            <div class="border border-ink-faint p-4">
              <div class="space-y-2">
                <div
                  v-for="(hook, i) in hooks"
                  :key="hook.name"
                  class="flex items-center gap-3 border p-3 transition-all duration-500"
                  :class="hook.fired ? 'border-ink-faint bg-paper-warm' : 'border-ink-faint/30 opacity-40'"
                >
                  <div class="flex h-7 w-7 items-center justify-center border border-ink-faint font-pixel text-xs" style="color: var(--color-mode-lifecycle)">
                    {{ i + 1 }}
                  </div>
                  <div class="flex-1">
                    <div class="flex items-center gap-2">
                      <span
                        class="text-xs"
                        :style="{ color: hook.env === 'server' ? 'var(--color-mode-ssr)' : hook.env === 'client' ? 'var(--color-mode-spa)' : 'var(--color-mode-ssg)' }"
                      >{{ hook.env === 'server' ? '■' : '●' }}</span>
                      <span class="font-mono text-sm font-medium text-ink">{{ hook.name }}</span>
                      <span
                        class="px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider"
                        :style="{
                          color: hook.env === 'server' ? 'var(--color-mode-ssr)' : hook.env === 'client' ? 'var(--color-mode-spa)' : 'var(--color-mode-ssg)',
                          background: hook.env === 'server' ? 'var(--color-mode-ssr-bg)' : hook.env === 'client' ? 'var(--color-mode-spa-bg)' : 'var(--color-mode-ssg-bg)',
                        }"
                      >
                        {{ $t(`hooks.${hook.key}.env`) }}
                      </span>
                    </div>
                    <p class="mt-0.5 text-[11px] text-ink-muted">{{ $t(`hooks.${hook.key}.description`) }}</p>
                  </div>
                  <span v-if="hook.fired" class="text-[10px] font-mono text-ink-muted">{{ hook.timestamp }}</span>
                </div>
              </div>

              <button
                class="mt-3 w-full border px-4 py-2 text-sm font-mono uppercase tracking-wider transition-colors hover:bg-paper-warm"
                style="border-color: var(--color-mode-lifecycle); color: var(--color-mode-lifecycle)"
                @click="triggerUpdate"
              >
                {{ $t('triggerUpdate', { count: counter }) }}
              </button>
            </div>
          </div>

          <!-- Explanation -->
          <div class="space-y-4">
            <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">{{ $t('howItWorksTitle') }}</div>

            <div class="border bg-paper p-4" style="border-color: var(--color-mode-ssr-light)">
              <h3 class="mb-2 font-mono text-[12px] font-medium uppercase tracking-wider" style="color: var(--color-mode-ssr)">■ {{ $t('howItWorksServerPhase') }}</h3>
              <p class="text-sm text-ink-light">{{ $t('howItWorksServerPhaseDesc') }}</p>
            </div>

            <div class="border bg-paper p-4" style="border-color: var(--color-mode-spa-light)">
              <h3 class="mb-2 font-mono text-[12px] font-medium uppercase tracking-wider" style="color: var(--color-mode-spa)">● {{ $t('howItWorksHydrationPhase') }}</h3>
              <p class="text-sm text-ink-light">{{ $t('howItWorksHydrationPhaseDesc') }}</p>
            </div>

            <div class="border bg-paper p-4" style="border-color: var(--color-mode-ssg-light)">
              <h3 class="mb-2 font-mono text-[12px] font-medium uppercase tracking-wider" style="color: var(--color-mode-ssg)">● {{ $t('howItWorksClientNav') }}</h3>
              <p class="text-sm text-ink-light">{{ $t('howItWorksClientNavDesc') }}</p>
            </div>

            <Collapsible :title="$t('keyConcepts', { ims, imc })">
              <ul class="space-y-2 text-sm text-ink-light">
                <li class="flex items-start gap-2">
                  <code class="shrink-0 border border-ink-faint bg-paper-warm px-1.5 py-0.5 text-xs" style="color: var(--color-mode-ssr)" v-text="ims" />
                  <span>{{ $t('keyConceptServer') }}</span>
                </li>
                <li class="flex items-start gap-2">
                  <code class="shrink-0 border border-ink-faint bg-paper-warm px-1.5 py-0.5 text-xs" style="color: var(--color-mode-spa)" v-text="imc" />
                  <span>{{ $t('keyConceptClient') }}</span>
                </li>
                <li class="flex items-start gap-2">
                  <code class="shrink-0 border border-ink-faint bg-paper-warm px-1.5 py-0.5 text-xs" style="color: var(--color-mode-ssg)">useAsyncData</code>
                  <span>{{ $t('keyConceptAsyncData') }}</span>
                </li>
                <li class="flex items-start gap-2">
                  <code class="shrink-0 border border-ink-faint bg-paper-warm px-1.5 py-0.5 text-xs" style="color: var(--color-mode-ssg)">useFetch</code>
                  <span>{{ $t('keyConceptFetch') }}</span>
                </li>
              </ul>
            </Collapsible>

            <CodeBlock filename="nuxt.config.ts" lang="ts" :code="configCode" />
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_03 — Interactive Rendering Flow Timeline -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_03</div>
      <div class="flex-1 min-w-0">
        <div class="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-3">{{ $t('renderingFlow.title') }}</div>
        <p class="text-sm text-ink-light mb-6">{{ $t('renderingFlow.intro') }}</p>

        <!-- Mode selector -->
        <div class="flex gap-px border border-ink-faint mb-8">
          <button
            v-for="m in flowModes"
            :key="m"
            class="flex-1 py-3 px-2 font-pixel text-xs uppercase tracking-wide transition-all duration-300 text-center"
            :style="{
              color: selectedFlow === m ? '#fff' : MODE_COLORS[m as RenderMode],
              background: selectedFlow === m ? MODE_COLORS[m as RenderMode] : 'transparent',
            }"
            @click="selectedFlow = m"
          >
            {{ m.toUpperCase() }}
          </button>
        </div>

        <!-- Flow timeline -->
        <div class="border border-ink-faint p-6">
          <!-- Phase headers -->
          <div class="grid grid-cols-4 gap-3 mb-6">
            <div v-for="phase in flowPhases" :key="phase" class="text-center">
              <div class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">{{ $t(`renderingFlow.${phase}`) }}</div>
            </div>
          </div>

          <!-- Flow cards -->
          <div class="grid grid-cols-4 gap-3 items-start">
            <div v-for="phase in flowPhases" :key="phase">
              <!-- Active card -->
              <div
                v-if="!isSkipped(selectedFlow, phase)"
                class="border p-4 transition-all duration-500 relative"
                :style="{
                  borderColor: MODE_COLORS[selectedFlow as RenderMode],
                  background: MODE_COLORS_BG[selectedFlow as RenderMode],
                }"
              >
                <!-- Timing badge -->
                <div
                  v-if="$t(`renderingFlow.${selectedFlow}.timing.${phase}`) !== `renderingFlow.${selectedFlow}.timing.${phase}` && $t(`renderingFlow.${selectedFlow}.timing.${phase}`)"
                  class="absolute -top-2.5 right-2 px-1.5 py-0.5 text-[9px] font-mono bg-paper border"
                  :style="{ color: MODE_COLORS[selectedFlow as RenderMode], borderColor: MODE_COLORS_LIGHT[selectedFlow as RenderMode] }"
                >
                  {{ $t(`renderingFlow.${selectedFlow}.timing.${phase}`) }}
                </div>

                <p class="text-[12px] leading-relaxed text-ink-light">{{ $t(`renderingFlow.${selectedFlow}.${phase}`) }}</p>
              </div>

              <!-- Skipped card -->
              <div
                v-else
                class="border border-dashed border-ink-faint p-4 opacity-40"
              >
                <div class="font-mono text-[10px] uppercase tracking-wider text-ink-muted text-center">{{ $t('renderingFlow.skip') }}</div>
                <p class="text-[11px] text-ink-faint text-center mt-1">{{ $t(`renderingFlow.${selectedFlow}.${phase}`) }}</p>
              </div>
            </div>
          </div>

          <!-- Arrows between phases -->
          <div class="grid grid-cols-4 gap-3 mt-2 mb-2">
            <div v-for="(phase, i) in flowPhases" :key="phase" class="flex justify-end items-center h-4">
              <div v-if="i < 3" class="w-full flex items-center justify-center">
                <div class="flex-1 h-px" :style="{ background: isSkipped(selectedFlow, phase) || isSkipped(selectedFlow, flowPhases[i+1]) ? 'var(--color-ink-faint)' : MODE_COLORS_LIGHT[selectedFlow as RenderMode] }" />
                <div
                  class="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] shrink-0"
                  :style="{ borderLeftColor: isSkipped(selectedFlow, phase) || isSkipped(selectedFlow, flowPhases[i+1]) ? 'var(--color-ink-faint)' : MODE_COLORS_LIGHT[selectedFlow as RenderMode] }"
                />
              </div>
            </div>
          </div>

          <!-- Revalidation loop indicator for ISR/SWR -->
          <div
            v-if="selectedFlow === 'isr' || selectedFlow === 'swr'"
            class="mt-4 border border-dashed p-3 flex items-center gap-3"
            :style="{ borderColor: MODE_COLORS_LIGHT[selectedFlow as RenderMode], background: MODE_COLORS_BG[selectedFlow as RenderMode] }"
          >
            <div class="shrink-0 font-mono text-[10px] uppercase tracking-wider px-2 py-1 border" :style="{ color: MODE_COLORS[selectedFlow as RenderMode], borderColor: MODE_COLORS[selectedFlow as RenderMode] }">
              {{ $t('renderingFlow.loop') }}
            </div>
            <p class="text-[12px] text-ink-light">{{ $t(`renderingFlow.${selectedFlow}.loop`) }}</p>
          </div>
        </div>

        <!-- Pros/Cons panel -->
        <div class="grid grid-cols-2 gap-px mt-4 border border-ink-faint">
          <div class="bg-paper p-5">
            <div class="flex items-center gap-2 mb-3">
              <span class="font-mono text-green text-sm">+</span>
              <span class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Avantages</span>
            </div>
            <p class="text-[13px] text-ink-light leading-relaxed">{{ $t(`renderingFlow.${selectedFlow}.pros`) }}</p>
          </div>
          <div class="bg-paper p-5">
            <div class="flex items-center gap-2 mb-3">
              <span class="font-mono text-red text-sm">-</span>
              <span class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Inconvénients</span>
            </div>
            <p class="text-[13px] text-ink-light leading-relaxed">{{ $t(`renderingFlow.${selectedFlow}.cons`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- Fetched data + Quiz -->
    <section class="animate-section py-12 space-y-6">
      <div class="border border-ink-faint p-4">
        <h3 class="mb-3 font-mono text-[12px] font-semibold uppercase tracking-wider text-ink">{{ $t('fetchedData') }}</h3>
        <p class="text-[11px] text-ink-muted mb-2">{{ $t('fetchedDataDesc') }}</p>
        <pre class="text-sm text-ink-light font-mono">{{ JSON.stringify(data, null, 2) }}</pre>
      </div>

      <InteractiveQuiz
        :title="$t('quizTitle')"
        :question="$t('quizQuestion')"
        :options="quizOpts"
        :correct-index="1"
        :explanation="$t('quizExplanation')"
      />
    </section>

    <RenderInfo :title="$t('renderInfoTitle')" dot-color="var(--color-mode-lifecycle)" :server-time="serverTime" />
  </div>
</template>

<script setup lang="ts">
import { MODE_COLORS, MODE_COLORS_BG, MODE_COLORS_LIGHT, type RenderMode } from '~/composables/useModeColors';

const flowModes = ['ssr', 'ssg', 'isr', 'swr', 'spa'];
const flowPhases = ['build', 'request', 'server', 'client'] as const;
const selectedFlow = ref('ssr');

const skippedPhases: Record<string, string[]> = {
  ssr: ['build'],
  ssg: ['server'],
  isr: [],
  swr: [],
  spa: ['server'],
};

function isSkipped(mode: string, phase: string): boolean {
  return skippedPhases[mode]?.includes(phase) ?? false;
}

const configCode = `routeRules: {
  '/lifecycle': { ssr: true }
}`;

const hookNames = ["setup()", "onServerPrefetch", "onBeforeMount", "onMounted", "onBeforeUpdate", "onUpdated", "onBeforeUnmount", "onUnmounted"];
const hookKeys = ["setup", "onServerPrefetch", "onBeforeMount", "onMounted", "onBeforeUpdate", "onUpdated", "onBeforeUnmount", "onUnmounted"];
const hookEnvs = ["both", "server", "client", "client", "client", "client", "client", "client"];

const hooks = ref(hookKeys.map((key, i) => ({
  name: hookNames[i],
  key,
  env: hookEnvs[i],
  fired: i === 0,
  timestamp: "",
})));

const _m = ["import", "meta"].join(".");
const ims = `${_m}.server`;
const imc = `${_m}.client`;
const serverTime = ref("");
const wasClientNav = ref(false);
const counter = ref(0);

const quizOpts = [
  "setup()",
  "onServerPrefetch",
  "onMounted",
  "onBeforeMount",
];

const { data } = await useAsyncData("lifecycle-data", () => $fetch("/api/time"));

hooks.value[0].fired = true;
hooks.value[0].timestamp = new Date().toLocaleTimeString();

onServerPrefetch(async () => {
  hooks.value[1].fired = true;
  hooks.value[1].timestamp = new Date().toLocaleTimeString();
  serverTime.value = new Date().toLocaleTimeString();
});

onBeforeMount(() => {
  wasClientNav.value = !hooks.value[1].fired;
  hooks.value[2].fired = true;
  hooks.value[2].timestamp = new Date().toLocaleTimeString();
});

onMounted(() => {
  hooks.value[3].fired = true;
  hooks.value[3].timestamp = new Date().toLocaleTimeString();
});

onBeforeUpdate(() => {
  if (!hooks.value[4].fired) {
    hooks.value[4].fired = true;
    hooks.value[4].timestamp = new Date().toLocaleTimeString();
  }
});
onUpdated(() => {
  if (!hooks.value[5].fired) {
    hooks.value[5].fired = true;
    hooks.value[5].timestamp = new Date().toLocaleTimeString();
  }
});

onBeforeUnmount(() => {
  hooks.value[6].fired = true;
  hooks.value[6].timestamp = new Date().toLocaleTimeString();
});

onUnmounted(() => {
  hooks.value[7].fired = true;
  hooks.value[7].timestamp = new Date().toLocaleTimeString();
});

onMounted(() => {
  setTimeout(() => {
    counter.value++;
  }, 800);
});

function triggerUpdate() {
  counter.value++;
}
</script>
