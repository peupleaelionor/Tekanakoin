/**
 * New work stays behind a flag. Off means it is not ready to be honest.
 * Voice, scan and AR need a real model. They stay off.
 */
export const flags = {
  themes: true,
  heroDynamic: true,
  kotyaBreath: true,
  haptics: true,
  voiceSearch: false,
  livingCategories: false,
  objectScan: false,
  arPreview: false,
  adaptiveLayout: false,
} as const;
