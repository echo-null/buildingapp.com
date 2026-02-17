<template>
  <div class="min-h-screen bg-paper text-ink">
    <component :is="'style'">
      @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Silkscreen:wght@400;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;1,8..60,400&display=swap');
    </component>

    <nav class="border-b border-ink-faint bg-paper">
      <div class="mx-auto max-w-5xl px-8 py-5 flex items-center justify-between">
        <NuxtLink :to="$localePath('/')" class="font-pixel text-sm tracking-wide text-ink transition-colors duration-200 hover:text-blueprint">
          {{ $t('siteTitle') }}
        </NuxtLink>
        <div class="flex items-center gap-5">
          <div class="hidden items-center gap-0.5 sm:flex">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.key"
              :to="$localePath(link.to)"
              class="px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted transition-all duration-200 hover:text-blueprint"
              active-class="!text-blueprint !font-medium"
            >
              {{ $t(`nav.${link.key}`) }}
            </NuxtLink>
          </div>
          <div class="flex border border-ink-faint font-mono text-[11px]">
            <button
              v-for="locale in $getLocales()"
              :key="locale.code"
              :class="[
                'px-2.5 py-1 transition-all duration-200 uppercase tracking-wider',
                locale.code === $getLocale()
                  ? 'bg-blueprint text-white font-medium'
                  : 'text-ink-muted hover:text-ink',
              ]"
              @click="$switchLocale(locale.code)"
            >
              {{ locale.code }}
            </button>
          </div>
        </div>
      </div>
    </nav>
    <main class="mx-auto max-w-5xl px-8 py-16">
      <slot />
    </main>
    <footer class="relative overflow-hidden">
      <div class="dash-separator mx-auto max-w-5xl" />
      <ClientOnly>
        <div class="py-4">
          <WaveAscii :rows="5" :color="currentModeColor" :opacity="0.18" :speed="0.6" />
        </div>
      </ClientOnly>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { MODE_COLORS, type RenderMode } from '~/composables/useModeColors';

const route = useRoute();

const ROUTE_MODE_MAP: Record<string, RenderMode> = {
  '/': 'ssg',
  '/lifecycle': 'lifecycle',
  '/ssr': 'ssr',
  '/ssg': 'ssg',
  '/spa': 'spa',
  '/isr': 'isr',
  '/swr': 'swr',
  '/hybrid': 'hybrid',
};

const currentModeColor = computed(() => {
  // Strip locale prefix (e.g. /fr/ssr → /ssr, /en/ → /)
  const path = route.path.replace(/^\/(fr|en)/, '') || '/';
  const mode = ROUTE_MODE_MAP[path] ?? 'ssg';
  return MODE_COLORS[mode];
});

const navLinks = [
  { to: "/", key: "home" },
  { to: "/lifecycle", key: "lifecycle" },
  { to: "/ssr", key: "ssr" },
  { to: "/ssg", key: "ssg" },
  { to: "/spa", key: "spa" },
  { to: "/isr", key: "isr" },
  { to: "/swr", key: "swr" },
  { to: "/hybrid", key: "hybrid" },
];
</script>
