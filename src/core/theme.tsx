/**
 * DESIGN TOKENS — turns siteConfig.theme into CSS variables so templates
 * can style from a single central source (`var(--color-primary)` etc.).
 * Rendered once from the root route; safe during SSR (plain <style> tag).
 */
import { siteConfig, type SiteTheme } from "@/config/site";

export function themeToCssVariables(theme: SiteTheme): string {
  const { colors: c, typography: t, layout: l, shape: s, effects: e } = theme;
  return [
    `--color-background: ${c.background}`,
    `--color-foreground: ${c.foreground}`,
    `--color-primary: ${c.primary}`,
    `--color-primary-foreground: ${c.primaryForeground}`,
    `--color-secondary: ${c.secondary}`,
    `--color-accent: ${c.accent}`,
    `--color-muted: ${c.muted}`,
    `--color-muted-foreground: ${c.mutedForeground}`,
    `--color-border: ${c.border}`,
    `--color-card: ${c.card}`,
    `--color-success: ${c.success}`,
    `--color-warning: ${c.warning}`,
    `--color-error: ${c.error}`,
    `--font-heading: ${t.headingFont}`,
    `--font-body: ${t.bodyFont}`,
    `--font-nav: ${t.navFont}`,
    `--font-weight-heading: ${t.headingWeight}`,
    `--font-weight-body: ${t.bodyWeight}`,
    `--tracking-heading: ${t.headingTracking}`,
    `--leading-body: ${t.bodyLineHeight}`,
    `--container-width: ${l.containerWidth}`,
    `--prose-width: ${l.proseWidth}`,
    `--sidebar-width: ${l.sidebarWidth}`,
    `--spacing-section: ${l.sectionSpacing}`,
    `--grid-gap: ${l.gridGap}`,
    `--container-padding: ${l.containerPadding}`,
    `--radius-card: ${s.radiusCard}`,
    `--radius-button: ${s.radiusButton}`,
    `--radius-input: ${s.radiusInput}`,
    `--border-width: ${s.borderWidth}`,
    `--shadow-card: ${e.shadowCard}`,
    `--transition-base: ${e.transition}`,
    `--overlay: ${e.overlay}`,
  ].join(";\n  ");
}

export function ThemeTokens() {
  return (
    <style
      // Central design tokens derived from src/config/site.ts
      dangerouslySetInnerHTML={{
        __html: `:root {\n  ${themeToCssVariables(siteConfig.theme)};\n}`,
      }}
    />
  );
}
