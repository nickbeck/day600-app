// Design tokens from CLAUDE.md — dark, sporty scoreboard aesthetic.
// ember = "you", volt = "opponent". Don't reassign these per-component.
export const Colors = {
  ink: '#0B0F14',
  panel: '#131A21',
  panel2: '#1B242D',
  line: '#2A3540',
  ember: '#FF5B2E',
  emberDim: '#5C2A18',
  volt: '#2EE6A6',
  voltDim: '#164236',
  paper: '#F2EFEA',
  muted: '#6B7684',
  gold: '#FFD166',
} as const;

// Bebas Neue: display/headline numbers. Inter: body text. JetBrains Mono: labels/data readouts.
export const Fonts = {
  display: 'BebasNeue_400Regular',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  mono: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;
