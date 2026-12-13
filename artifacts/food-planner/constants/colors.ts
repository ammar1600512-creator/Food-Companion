/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#23372D',
    tint: '#315B45',

    // Core surfaces
    background: '#F8F6EF',
    foreground: '#23372D',

    // Cards / elevated surfaces
    card: '#FFFDF8',
    cardForeground: '#23372D',

    // Primary action color (buttons, links, active states)
    primary: '#315B45',
    primaryForeground: '#FFFDF8',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#E9EEE5',
    secondaryForeground: '#315B45',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#EFEEE7',
    mutedForeground: '#777F75',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#D77955',
    accentForeground: '#FFFDF8',

    // Destructive actions (delete, error states)
    destructive: '#B94B3C',
    destructiveForeground: '#FFFDF8',

    // Borders and input outlines
    border: '#E5E2D8',
    input: '#E5E2D8',
    sage: '#DCE7D9',
    tomato: '#C95D42',
    butter: '#F3E8C8',
    forest: '#254B39',
    paleSage: '#F0F4EC',
    overlay: 'rgba(18, 35, 24, 0.18)',
    overlayStrong: 'rgba(29, 44, 34, 0.68)',
    overlayBackdrop: 'rgba(25, 35, 27, 0.42)',
    progressTrack: 'rgba(255, 253, 248, 0.2)',
  },

  // Border radius (in px). Sync from the sibling web artifact's --radius
  // CSS variable. This value applies to cards, buttons, inputs, and modals.
  radius: 18,
};

export default colors;
