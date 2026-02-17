<template>
  <div class="space-y-0">

    <!-- Hero -->
    <section class="animate-section pb-20 relative overflow-hidden">
      <ClientOnly>
        <div class="absolute inset-0 -left-8 -right-8 -top-8">
          <WaveAscii :rows="18" color="var(--color-blueprint)" :opacity="0.14" :speed="0.8" />
        </div>
      </ClientOnly>
      <div class="relative">
        <h1 class="font-pixel text-4xl leading-tight tracking-wide text-ink">
          NUXT<br><span class="text-blueprint">{{ $t('rendering') }}</span><br>EXPLORER
        </h1>
        <p class="mt-6 max-w-lg text-lg leading-relaxed text-ink-light text-justify">
          {{ $t('subtitle') }}
        </p>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_01 — Lifecycle -->
    <section class="animate-section relative flex gap-6 py-16">
      <div class="fig-label shrink-0 pt-1">Fig_01</div>
      <div class="flex-1">
        <h2 class="font-pixel text-sm tracking-wide text-ink-muted mb-4">{{ $t('sections.lifecycle') }}</h2>
        <NuxtLink
          :to="$localePath('/lifecycle')"
          class="group block border border-ink-faint p-8 transition-all duration-300 ease-out"
          :style="{ '--hover-color': MODE_COLORS.lifecycle, '--hover-bg': MODE_COLORS_BG.lifecycle }"
          style="--hover-color: var(--color-mode-lifecycle); --hover-bg: var(--color-mode-lifecycle-bg)"
          @mouseenter="($event.currentTarget as HTMLElement).style.borderColor = MODE_COLORS.lifecycle; ($event.currentTarget as HTMLElement).style.background = MODE_COLORS_BG.lifecycle"
          @mouseleave="($event.currentTarget as HTMLElement).style.borderColor = ''; ($event.currentTarget as HTMLElement).style.background = ''"
        >
          <div class="flex items-baseline gap-4 mb-3">
            <span class="font-pixel text-xl text-ink transition-colors duration-300" style="color: var(--color-mode-lifecycle)">
              {{ $t('modes.lifecycle.title') }}
            </span>
            <span class="font-mono text-[10px] uppercase tracking-wider" style="color: var(--color-mode-lifecycle)">
              {{ $t('modes.lifecycle.tag') }}
            </span>
          </div>
          <p class="text-sm leading-relaxed text-ink-light text-justify">{{ $t('modes.lifecycle.description') }}</p>
          <div class="mt-4 font-mono text-[10px] text-ink-muted transition-colors duration-300">&rarr; explore</div>
        </NuxtLink>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_02 — Rendering Types -->
    <section class="animate-section relative flex gap-6 py-16">
      <div class="fig-label shrink-0 pt-1">Fig_02</div>
      <div class="flex-1">
        <h2 class="font-pixel text-sm tracking-wide text-ink-muted mb-6">{{ $t('sections.rendering') }}</h2>

        <div class="grid gap-px bg-ink-faint sm:grid-cols-2 lg:grid-cols-3 border border-ink-faint">
          <NuxtLink
            v-for="mode in renderingModes"
            :key="mode.to"
            :to="$localePath(mode.to)"
            class="group bg-paper p-6 transition-all duration-300 ease-out hover:bg-paper-warm"
          >
            <div class="flex items-baseline justify-between mb-2">
              <span class="font-pixel text-base transition-colors duration-300" :style="{ color: MODE_COLORS[mode.key] }">
                {{ $t(`modes.${mode.key}.title`) }}
              </span>
              <span class="font-mono text-[9px] uppercase tracking-wider" :style="{ color: MODE_COLORS[mode.key] }">
                {{ $t(`modes.${mode.key}.tag`) }}
              </span>
            </div>
            <p class="text-[13px] leading-relaxed text-ink-light">{{ $t(`modes.${mode.key}.description`) }}</p>
          </NuxtLink>
          <!-- Empty cell to fill the 3-col grid -->
          <div class="hidden lg:block bg-paper" />
          <!-- Hybrid — full width row -->
          <NuxtLink
            :to="$localePath('/hybrid')"
            class="group bg-paper p-6 transition-all duration-300 ease-out hover:bg-paper-warm border-t border-dashed border-ink-faint sm:col-span-2 lg:col-span-3"
          >
            <div class="flex items-baseline gap-3 mb-2">
              <span class="font-pixel text-base transition-colors duration-300" style="color: var(--color-mode-hybrid)">
                {{ $t('modes.hybrid.title') }}
              </span>
              <span class="font-mono text-[9px] uppercase tracking-wider" style="color: var(--color-mode-hybrid)">
                {{ $t('modes.hybrid.tag') }}
              </span>
            </div>
            <p class="text-[13px] leading-relaxed text-ink-light">{{ $t('modes.hybrid.description') }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- Interactive 2-axis chart (breakout — no fig label) -->
    <section class="animate-section py-20 bg-paper-warm border-y border-ink-faint relative overflow-hidden">
      <ClientOnly>
        <div class="absolute inset-0 flex items-end opacity-60">
          <WaveAscii :rows="6" color="var(--color-blueprint)" :opacity="0.06" :speed="0.4" />
        </div>
      </ClientOnly>
      <div class="relative">
      <h2 class="font-pixel text-base tracking-wide text-ink mb-3">{{ $t('chart2d.title') }}</h2>
      <p class="text-sm text-ink-light mb-8">{{ $t('chart2d.intro') }}</p>

      <div class="border border-ink-faint bg-paper p-4 sm:p-6">
        <div class="flex justify-center">
          <svg viewBox="0 0 620 440" class="w-full max-w-[640px]" xmlns="http://www.w3.org/2000/svg">
            <!-- Dot grid background -->
            <defs>
              <pattern id="dotgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="0.7" fill="var(--color-ink-faint)" opacity="0.5" />
              </pattern>
            </defs>
            <rect x="70" y="40" width="490" height="320" fill="url(#dotgrid)" />

            <!-- Axes -->
            <line x1="70" y1="360" x2="570" y2="360" stroke="var(--color-ink-muted)" stroke-width="1" />
            <line x1="70" y1="360" x2="70" y2="30" stroke="var(--color-ink-muted)" stroke-width="1" />
            <!-- X arrow -->
            <polygon points="570,360 562,356 562,364" fill="var(--color-ink-muted)" />
            <!-- Y arrow -->
            <polygon points="70,30 66,38 74,38" fill="var(--color-ink-muted)" />

            <!-- X tick lines -->
            <line x1="120" y1="360" x2="120" y2="355" stroke="var(--color-ink-faint)" stroke-width="1" />
            <line x1="315" y1="360" x2="315" y2="355" stroke="var(--color-ink-faint)" stroke-width="1" />
            <line x1="530" y1="360" x2="530" y2="355" stroke="var(--color-ink-faint)" stroke-width="1" />

            <!-- X axis tick labels -->
            <text x="120" y="385" fill="var(--color-ink-muted)" font-size="11" text-anchor="middle" style="font-family: var(--font-mono)">{{ $t('chart2d.xBuild') }}</text>
            <text x="315" y="385" fill="var(--color-ink-muted)" font-size="11" text-anchor="middle" style="font-family: var(--font-mono)">{{ $t('chart2d.xRequest') }}</text>
            <text x="530" y="385" fill="var(--color-ink-muted)" font-size="11" text-anchor="middle" style="font-family: var(--font-mono)">{{ $t('chart2d.xAfter') }}</text>

            <!-- Axis titles -->
            <text x="315" y="420" fill="var(--color-ink)" font-size="12" text-anchor="middle" style="font-family: var(--font-pixel)">{{ $t('chart2d.xAxis') }} &rarr;</text>
            <text x="22" y="200" fill="var(--color-ink)" font-size="12" text-anchor="middle" style="font-family: var(--font-pixel)" transform="rotate(-90, 22, 200)">{{ $t('chart2d.yAxis') }} &uarr;</text>

            <!-- Y axis labels -->
            <text x="60" y="352" fill="var(--color-ink-muted)" font-size="10" text-anchor="end" style="font-family: var(--font-mono)">{{ $t('chart2d.yFrozen') }}</text>
            <text x="60" y="50" fill="var(--color-ink-muted)" font-size="10" text-anchor="end" style="font-family: var(--font-mono)">{{ $t('chart2d.yFresh') }}</text>

            <!-- Mode dots -->
            <g v-for="mode in chart2dModes" :key="'c2d-' + mode.key">
              <!-- Pulse ring on selected -->
              <circle
                v-if="selectedChartMode === mode.key"
                :cx="chartX(mode.xPct)"
                :cy="chartY(mode.yPct)"
                r="24"
                :style="{ fill: MODE_COLORS_BG[mode.key], stroke: MODE_COLORS_LIGHT[mode.key], strokeWidth: 1.5, transition: 'all 0.3s ease' }"
              />
              <!-- Main dot -->
              <circle
                :cx="chartX(mode.xPct)"
                :cy="chartY(mode.yPct)"
                :r="selectedChartMode === mode.key ? 14 : 11"
                :style="{
                  fill: MODE_COLORS[mode.key],
                  opacity: selectedChartMode === null ? 1 : selectedChartMode === mode.key ? 1 : 0.2,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                }"
                @click="selectedChartMode = selectedChartMode === mode.key ? null : mode.key"
              />
              <!-- Label -->
              <text
                :x="chartX(mode.xPct)"
                :y="chartY(mode.yPct) + (mode.labelBelow ? 28 : -20)"
                :style="{
                  fill: MODE_COLORS[mode.key],
                  opacity: selectedChartMode === null ? 1 : selectedChartMode === mode.key ? 1 : 0.2,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                }"
                font-size="13"
                font-weight="700"
                text-anchor="middle"
                style="font-family: var(--font-pixel)"
                @click="selectedChartMode = selectedChartMode === mode.key ? null : mode.key"
              >{{ mode.key.toUpperCase() }}</text>
            </g>
          </svg>
        </div>

        <!-- Selected mode description -->
        <div v-if="selectedChartMode" class="mt-6 border-t border-ink-faint pt-5 text-center">
          <span class="font-pixel text-base" :style="{ color: MODE_COLORS[selectedChartMode as RenderMode] }">{{ (selectedChartMode as string).toUpperCase() }}</span>
          <p class="mt-2 text-sm text-ink-light max-w-md mx-auto leading-relaxed">{{ $t(`chart2d.${selectedChartMode}`) }}</p>
        </div>
        <div v-else class="mt-4 text-center">
          <div class="font-mono text-[10px] text-ink-muted uppercase tracking-wider">{{ $t('chart2d.selectMode') }}</div>
        </div>
      </div>
      </div>
    </section>

    <!-- Callout + How it works -->
    <section class="py-16 text-center relative overflow-hidden">
      <ClientOnly>
        <div class="absolute inset-0 flex items-end">
          <WaveAscii :rows="8" color="var(--color-ink)" :opacity="0.05" :speed="0.5" />
        </div>
      </ClientOnly>
      <div class="relative">
        <p class="font-body text-xl italic text-ink max-w-lg mx-auto leading-relaxed">
          &ldquo;{{ $t('callout') }}&rdquo;
        </p>
        <div class="mt-10 max-w-2xl mx-auto text-left space-y-4 text-[14px] leading-relaxed text-ink-light text-justify">
          <p>{{ $t('howItWorksP1') }}</p>
          <p>{{ $t('howItWorksP2') }}</p>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_03 — Radar -->
    <section class="animate-section relative flex gap-6 py-16">
      <div class="fig-label shrink-0 pt-1">Fig_03</div>
      <div class="flex-1 min-w-0">
        <h2 class="font-pixel text-base tracking-wide text-ink mb-3">{{ $t('radar.title') }}</h2>
        <p class="text-sm text-ink-light mb-6">{{ $t('radar.intro') }}</p>

        <div class="border border-ink-faint p-6">
          <!-- Mode selector -->
          <div class="flex flex-wrap gap-2 mb-6 justify-center">
            <button
              v-for="mode in radarModes"
              :key="mode"
              class="font-pixel text-xs px-4 py-2 border transition-all duration-200"
              :style="{
                color: isRadarSelected(mode) ? '#faf8f4' : MODE_COLORS[mode as RenderMode],
                borderColor: MODE_COLORS[mode as RenderMode],
                background: isRadarSelected(mode) ? MODE_COLORS[mode as RenderMode] : 'transparent',
              }"
              @click="toggleRadarMode(mode)"
            >
              {{ mode.toUpperCase() }}
            </button>
          </div>

          <!-- SVG Radar -->
          <div class="flex justify-center">
            <svg viewBox="0 0 500 460" class="w-full max-w-[520px]" xmlns="http://www.w3.org/2000/svg">
              <!-- Grid pentagons -->
              <polygon
                v-for="level in 5"
                :key="'grid-' + level"
                :points="radarGridPoints(level)"
                fill="none"
                :stroke="level === 5 ? 'var(--color-ink-faint)' : 'var(--color-ink-faint)'"
                :stroke-width="level === 5 ? 1 : 0.5"
                :stroke-dasharray="level < 5 ? '3 3' : 'none'"
              />

              <!-- Axis lines -->
              <line
                v-for="(_, i) in radarAxes"
                :key="'axis-' + i"
                :x1="radarCx"
                :y1="radarCy"
                :x2="radarPoint(i, 5).x"
                :y2="radarPoint(i, 5).y"
                stroke="var(--color-ink-faint)"
                stroke-width="0.5"
              />

              <!-- Scale ticks along top axis -->
              <text
                v-for="level in 5"
                :key="'scale-' + level"
                :x="radarPoint(0, level).x + 10"
                :y="radarPoint(0, level).y + 3"
                fill="var(--color-ink-muted)"
                font-size="9"
                style="font-family: var(--font-mono)"
              >{{ level }}</text>

              <!-- Mode polygons -->
              <g v-for="mode in radarModes" :key="'poly-' + mode">
                <polygon
                  :points="radarPolygonPoints(mode)"
                  :style="{
                    fill: MODE_COLORS[mode as RenderMode],
                    stroke: MODE_COLORS[mode as RenderMode],
                    fillOpacity: !hasRadarSelection ? 0.1 : isRadarSelected(mode) ? 0.2 : 0.02,
                    strokeOpacity: !hasRadarSelection ? 0.6 : isRadarSelected(mode) ? 1 : 0.08,
                    strokeWidth: isRadarSelected(mode) ? 2.5 : 1.2,
                    transition: 'all 0.35s ease',
                    cursor: 'pointer',
                  }"
                  @click="toggleRadarMode(mode)"
                />
                <!-- Vertex dots -->
                <circle
                  v-for="(axis, i) in radarAxes"
                  :key="'dot-' + mode + '-' + axis"
                  :cx="radarPoint(i, radarData[mode][axis]).x"
                  :cy="radarPoint(i, radarData[mode][axis]).y"
                  :r="isRadarSelected(mode) ? 4 : 2.5"
                  :style="{
                    fill: MODE_COLORS[mode as RenderMode],
                    opacity: !hasRadarSelection ? 0.7 : isRadarSelected(mode) ? 1 : 0.06,
                    transition: 'all 0.35s ease',
                    cursor: 'pointer',
                  }"
                  @click="toggleRadarMode(mode)"
                />
                <!-- Value labels on selected mode -->
                <text
                  v-if="isRadarSelected(mode)"
                  v-for="(axis, i) in radarAxes"
                  :key="'val-' + mode + '-' + axis"
                  :x="radarPoint(i, radarData[mode][axis]).x"
                  :y="radarPoint(i, radarData[mode][axis]).y - 8"
                  :style="{ fill: MODE_COLORS[mode as RenderMode], transition: 'all 0.35s ease' }"
                  font-size="10"
                  font-weight="700"
                  text-anchor="middle"
                  style="font-family: var(--font-mono)"
                >{{ radarData[mode][axis] }}</text>
              </g>

              <!-- Axis labels -->
              <text
                v-for="(axis, i) in radarAxes"
                :key="'label-' + axis"
                :x="radarLabelPos(i).x"
                :y="radarLabelPos(i).y"
                :text-anchor="radarLabelPos(i).anchor"
                fill="var(--color-ink)"
                font-size="12"
                font-weight="600"
                style="font-family: var(--font-pixel)"
              >{{ $t(`radar.${axis}`) }}</text>
            </svg>
          </div>

          <!-- Selected mode scores -->
          <div v-if="hasRadarSelection" class="mt-6 border-t border-ink-faint pt-4">
            <div class="flex flex-wrap justify-center gap-6">
              <div
                v-for="mode in selectedRadarModes"
                :key="'detail-' + mode"
                class="flex items-center gap-3"
              >
                <span class="font-pixel text-xs" :style="{ color: MODE_COLORS[mode as RenderMode] }">{{ mode.toUpperCase() }}</span>
                <span class="font-mono text-[11px] text-ink-muted">
                  {{ radarAxes.map(axis => `${radarData[mode][axis]}`).join(' · ') }}
                </span>
              </div>
            </div>
          </div>
          <div v-else class="mt-4 text-center">
            <div class="font-mono text-[10px] text-ink-muted uppercase tracking-wider">{{ $t('radar.selectToCompare') }}</div>
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_04 — Spectrum + Comparison -->
    <section class="animate-section relative flex gap-6 py-16">
      <div class="fig-label shrink-0 pt-1">Fig_04</div>
      <div class="flex-1 space-y-8">
        <div>
          <h2 class="font-pixel text-base tracking-wide text-ink mb-3">{{ $t('modesOverview.title') }}</h2>
          <p class="text-sm text-ink-light">
            <span class="font-medium" style="color: var(--color-mode-ssr)">{{ $t('modesOverview.ssrDefault') }}</span>
            {{ $t('modesOverview.ssrDefaultDesc') }}
          </p>
        </div>

        <!-- Comparison table -->
        <div class="border border-ink-faint">
          <table class="w-full text-[13px]">
            <thead>
              <tr class="border-b border-ink-faint bg-paper-warm">
                <th class="px-5 py-3 text-left font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">{{ $t('comparison.feature') }}</th>
                <th
                  v-for="(mode, idx) in tableModes"
                  :key="mode"
                  class="px-5 py-3 text-left font-mono text-[10px] font-semibold uppercase tracking-wider"
                  :style="{ color: MODE_COLORS[tableModesLower[idx] as RenderMode] }"
                >{{ mode }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in tableRows" :key="row.key" :class="['border-b border-ink-faint transition-colors duration-200', i % 2 === 0 ? 'bg-paper' : 'bg-paper-warm/50']">
                <td class="px-5 py-3 font-medium text-ink-light">{{ $t(`comparison.${row.key}`) }}</td>
                <td v-for="mode in tableModesLower" :key="mode" class="px-5 py-3 text-ink-light">
                  <template v-if="row.key === 'seo'">
                    <span v-if="row.values[mode]" class="text-green font-mono text-xs">&#10003;</span>
                    <span v-else class="text-red font-mono text-xs">&#10007;</span>
                  </template>
                  <code v-else-if="row.key === 'config'" class="font-mono text-[11px]" :style="{ color: MODE_COLORS[mode as RenderMode] }">{{ $t(`comparison.${mode}.${row.key}`) }}</code>
                  <template v-else>{{ $t(`comparison.${mode}.${row.key}`) }}</template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_05 — Who Does the Work? -->
    <section class="animate-section relative flex gap-6 py-16">
      <div class="fig-label shrink-0 pt-1">Fig_05</div>
      <div class="flex-1 min-w-0">
        <h2 class="font-pixel text-base tracking-wide text-ink mb-3">{{ $t('whoDoesTheWork.title') }}</h2>
        <p class="text-sm text-ink-light mb-6">{{ $t('whoDoesTheWork.intro') }}</p>

        <div class="border border-ink-faint">
          <!-- Header -->
          <div class="grid grid-cols-[80px_1fr_1fr] border-b border-ink-faint bg-paper-warm">
            <div class="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted"></div>
            <div class="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted border-l border-ink-faint">{{ $t('whoDoesTheWork.uiJob') }}</div>
            <div class="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted border-l border-ink-faint">{{ $t('whoDoesTheWork.dataJob') }}</div>
          </div>
          <!-- Rows -->
          <div
            v-for="(mode, i) in workModes"
            :key="mode"
            :class="['grid grid-cols-[80px_1fr_1fr] border-b border-ink-faint last:border-b-0', i % 2 === 0 ? 'bg-paper' : 'bg-paper-warm/50']"
          >
            <div class="px-4 py-3 font-pixel text-xs flex items-center" :style="{ color: MODE_COLORS[mode as RenderMode] }">{{ mode.toUpperCase() }}</div>
            <div class="px-4 py-3 text-[13px] text-ink-light border-l border-ink-faint flex items-center">{{ $t(`whoDoesTheWork.${mode}.ui`) }}</div>
            <div class="px-4 py-3 text-[13px] text-ink-light border-l border-ink-faint flex items-center">{{ $t(`whoDoesTheWork.${mode}.data`) }}</div>
          </div>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_06 — SSR Errors -->
    <section class="animate-section relative flex gap-6 py-16">
      <div class="fig-label shrink-0 pt-1">Fig_06</div>
      <div class="flex-1">
        <h2 class="font-pixel text-base tracking-wide text-ink mb-2">{{ $t('ssrErrors.title') }}</h2>
        <p class="text-sm text-ink-light mb-6">{{ $t('ssrErrors.subtitle') }}</p>

        <div class="space-y-px border border-ink-faint">
          <Collapsible v-for="n in 5" :key="n" :title="$t(`ssrErrors.error${n}Title`)">
            <div class="space-y-2 text-[13px]">
              <p class="text-ink-light"><span class="font-mono text-[11px] font-medium text-red uppercase">{{ $t('cause') }}</span> {{ $t(`ssrErrors.error${n}Cause`) }}</p>
              <p class="text-ink-light"><span class="font-mono text-[11px] font-medium text-green uppercase">{{ $t('fix') }}</span> {{ $t(`ssrErrors.error${n}Fix`) }}</p>
            </div>
          </Collapsible>
        </div>
      </div>
    </section>

    <div class="dash-separator" />

    <!-- FIG_07 — Rules -->
    <section class="animate-section relative flex gap-6 py-12">
      <div class="fig-label shrink-0 pt-1">Fig_07</div>
      <div class="flex-1">
        <h2 class="font-pixel text-base tracking-wide text-ink mb-6">{{ $t('rules.title') }}</h2>
        <div class="grid gap-px bg-ink-faint sm:grid-cols-3 border border-ink-faint">
          <div v-for="i in 3" :key="i" class="bg-paper p-6">
            <div class="mb-4 font-pixel text-2xl text-blueprint">{{ i }}</div>
            <h3 class="mb-2 font-mono text-[12px] font-semibold uppercase tracking-wider text-ink">{{ $t(`rules.rule${i}Title`) }}</h3>
            <p class="text-[13px] leading-relaxed text-ink-light text-justify">{{ $t(`rules.rule${i}Desc`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <RenderInfo :title="$t('renderInfoTitle')" dot-color="var(--color-mode-ssg)" />
  </div>
</template>

<script setup lang="ts">
import { MODE_COLORS, MODE_COLORS_BG, MODE_COLORS_LIGHT, type RenderMode } from '~/composables/useModeColors';

const renderingModes: { to: string; key: RenderMode }[] = [
  { to: "/ssr", key: "ssr" },
  { to: "/ssg", key: "ssg" },
  { to: "/spa", key: "spa" },
  { to: "/isr", key: "isr" },
  { to: "/swr", key: "swr" },
];

const workModes = ["ssr", "ssg", "isr", "swr", "spa"];

// --- 2-axis chart ---
const chart2dModes: { key: RenderMode; xPct: number; yPct: number; labelBelow: boolean }[] = [
  { key: 'ssg', xPct: 10, yPct: 12, labelBelow: true },
  { key: 'isr', xPct: 28, yPct: 48, labelBelow: false },
  { key: 'swr', xPct: 48, yPct: 68, labelBelow: true },
  { key: 'ssr', xPct: 68, yPct: 92, labelBelow: true },
  { key: 'spa', xPct: 88, yPct: 70, labelBelow: false },
];

const chartPlot = { x: 70, y: 40, w: 490, h: 320 };
function chartX(pct: number) { return chartPlot.x + (pct / 100) * chartPlot.w; }
function chartY(pct: number) { return chartPlot.y + chartPlot.h - (pct / 100) * chartPlot.h; }

const selectedChartMode = ref<string | null>(null);

// --- Radar chart ---
const radarModes = ['ssr', 'ssg', 'isr', 'swr', 'spa'];
const radarAxes = ['seo', 'ttfb', 'freshness', 'scalability', 'simplicity'] as const;
const radarData: Record<string, Record<string, number>> = {
  ssr: { seo: 5, ttfb: 3, freshness: 5, scalability: 2, simplicity: 5 },
  ssg: { seo: 5, ttfb: 5, freshness: 1, scalability: 5, simplicity: 4 },
  isr: { seo: 5, ttfb: 4, freshness: 3, scalability: 4, simplicity: 2 },
  swr: { seo: 4, ttfb: 5, freshness: 4, scalability: 4, simplicity: 2 },
  spa: { seo: 1, ttfb: 2, freshness: 5, scalability: 5, simplicity: 4 },
};

const radarCx = 250;
const radarCy = 230;
const radarRadius = 160;
const radarMaxVal = 5;

function radarPoint(axisIndex: number, value: number): { x: number; y: number } {
  const angle = -Math.PI / 2 + (axisIndex * 2 * Math.PI) / radarAxes.length;
  const r = (value / radarMaxVal) * radarRadius;
  return {
    x: radarCx + r * Math.cos(angle),
    y: radarCy + r * Math.sin(angle),
  };
}

function radarPolygonPoints(mode: string): string {
  return radarAxes.map((axis, i) => {
    const pt = radarPoint(i, radarData[mode][axis]);
    return `${pt.x},${pt.y}`;
  }).join(' ');
}

function radarGridPoints(level: number): string {
  return radarAxes.map((_, i) => {
    const pt = radarPoint(i, level);
    return `${pt.x},${pt.y}`;
  }).join(' ');
}

function radarLabelPos(i: number): { x: number; y: number; anchor: string } {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
  const r = radarRadius + 28;
  let x = radarCx + r * Math.cos(angle);
  let y = radarCy + r * Math.sin(angle);
  const cosA = Math.cos(angle);
  let anchor = 'middle';
  if (cosA > 0.2) { anchor = 'start'; x += 4; }
  else if (cosA < -0.2) { anchor = 'end'; x -= 4; }
  if (Math.sin(angle) < -0.5) y -= 6;
  if (Math.sin(angle) > 0.5) y += 12;
  return { x, y, anchor };
}

const selectedRadarModes = ref<string[]>([]);
const hasRadarSelection = computed(() => selectedRadarModes.value.length > 0);

function toggleRadarMode(mode: string) {
  const idx = selectedRadarModes.value.indexOf(mode);
  if (idx >= 0) {
    selectedRadarModes.value.splice(idx, 1);
  } else {
    selectedRadarModes.value.push(mode);
  }
}

function isRadarSelected(mode: string): boolean {
  return selectedRadarModes.value.includes(mode);
}

const tableModes = ["SSR", "SSG", "ISR", "SWR", "SPA"];
const tableModesLower = ["ssr", "ssg", "isr", "swr", "spa"];

const tableRows = [
  { key: "htmlGenerated" },
  { key: "seo", values: { ssr: true, ssg: true, isr: true, swr: true, spa: false } as Record<string, boolean> },
  { key: "freshness" },
  { key: "ttfb" },
  { key: "serverLoad" },
  { key: "config" },
  { key: "bestFor" },
];
</script>
