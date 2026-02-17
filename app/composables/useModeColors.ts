/**
 * Single source of truth for rendering mode colors.
 * Maps to CSS custom properties defined in main.css.
 */

export type RenderMode = 'ssr' | 'ssg' | 'spa' | 'isr' | 'swr' | 'hybrid' | 'lifecycle'

export const MODE_COLORS: Record<RenderMode, string> = {
  ssr: 'var(--color-mode-ssr)',
  ssg: 'var(--color-mode-ssg)',
  spa: 'var(--color-mode-spa)',
  isr: 'var(--color-mode-isr)',
  swr: 'var(--color-mode-swr)',
  hybrid: 'var(--color-mode-hybrid)',
  lifecycle: 'var(--color-mode-lifecycle)',
}

export const MODE_COLORS_BG: Record<RenderMode, string> = {
  ssr: 'var(--color-mode-ssr-bg)',
  ssg: 'var(--color-mode-ssg-bg)',
  spa: 'var(--color-mode-spa-bg)',
  isr: 'var(--color-mode-isr-bg)',
  swr: 'var(--color-mode-swr-bg)',
  hybrid: 'var(--color-mode-hybrid-bg)',
  lifecycle: 'var(--color-mode-lifecycle-bg)',
}

export const MODE_COLORS_LIGHT: Record<RenderMode, string> = {
  ssr: 'var(--color-mode-ssr-light)',
  ssg: 'var(--color-mode-ssg-light)',
  spa: 'var(--color-mode-spa-light)',
  isr: 'var(--color-mode-isr-light)',
  swr: 'var(--color-mode-swr-light)',
  hybrid: 'var(--color-mode-hybrid-light)',
  lifecycle: 'var(--color-mode-lifecycle-light)',
}

export function useModeColors() {
  return { MODE_COLORS, MODE_COLORS_BG, MODE_COLORS_LIGHT }
}
