// One tripod shot of the same house at different hours. Every photo in public/images/day/ is pixel aligned
// with the others, so replacing one means replacing the whole set.
export const summerStates = ['night', 'dawn', 'noon', 'gold', 'dusk'] as const;
export const winterStates = ['winter-night', 'winter-dusk', 'winter-day'] as const;
export type SceneState = (typeof summerStates)[number] | (typeof winterStates)[number];

/** Average colour of the top edge of each photo, used to continue the sky above the frame. */
export const skyTops: Record<SceneState, [number, number, number]> = {
  night: [0, 16, 64],
  dawn: [142, 159, 221],
  noon: [56, 135, 223],
  gold: [100, 143, 196],
  dusk: [39, 59, 109],
  'winter-night': [0, 21, 66],
  'winter-dusk': [113, 131, 188],
  'winter-day': [138, 182, 229],
};

/** Sky area of the photos in % of the frame: horizon on both sides, roof, chimney and gable in between. */
export const skyClip = [
  [0, -40], [100, -40], [100, 73], [89.4, 73], [89.4, 63.4], [85.6, 54.4], [82.3, 44.9], [79.3, 44.9], [76.7, 41.6],
  [74, 44.9], [68.9, 44.9], [68.9, 41.2], [67.6, 40.4], [66.6, 41.4], [66.6, 44.9], [42.9, 44.9], [39.6, 63.8], [39.6, 73], [0, 73],
].map(([x, y]) => `${x}% ${y}%`).join(', ');

/** Root path like in the JSON content: the preview build adds its base path later, and prune-images matches it. */
export const imageBase = '/images/day';

/** Two widths of one hour. Phones crop the frame to the house, so they still need more than the screen width. */
export const sceneSrcset = (state: SceneState) => `${imageBase}/${state}-960.webp 960w, ${imageBase}/${state}.webp 1536w`;
