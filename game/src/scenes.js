// Scene registry and exact difference definitions for all 6 paintings (57 diffs total).
// Coordinates (x, y) are normalized [0..1] of a 588x452 painting panel.
// Radius r is in panel pixels at 588x452 scale.

export const PANEL_W = 588;
export const PANEL_H = 452;

export const SCENES = [
  {
    id: 'harbor',
    index: 0,
    title: 'Lantern Harbor',
    tier: 'Apprentice',
    timeLimit: 150,
    accent: '#f0b857',
    diffs: [
      { x: 0.14, y: 0.28, r: 26, type: 'light', label: 'Lighthouse beacon' },
      { x: 0.56, y: 0.52, r: 28, type: 'color', label: 'Sailboat banner color' },
      { x: 0.34, y: 0.44, r: 26, type: 'count', label: 'Quay lantern count' },
      { x: 0.68, y: 0.19, r: 25, type: 'extra', label: 'Extra dusk gull' },
      { x: 0.22, y: 0.78, r: 26, type: 'missing', label: 'Floating mooring barrel' },
      { x: 0.84, y: 0.45, r: 26, type: 'pattern', label: 'Cottage window lattice' },
      { x: 0.77, y: 0.81, r: 28, type: 'moved', label: 'Shifted deck lantern' },
    ],
  },
  {
    id: 'glasshouse',
    index: 1,
    title: 'Orchid Glasshouse',
    tier: 'Adept',
    timeLimit: 160,
    accent: '#e47eb8',
    diffs: [
      { x: 0.50, y: 0.18, r: 27, type: 'light', label: 'Hanging brass lamp' },
      { x: 0.25, y: 0.54, r: 28, type: 'color', label: 'Orchid blossom hue' },
      { x: 0.76, y: 0.27, r: 25, type: 'missing', label: 'Perched glasshouse finch' },
      { x: 0.52, y: 0.76, r: 26, type: 'extra', label: 'Extra pond lily bloom' },
      { x: 0.34, y: 0.86, r: 27, type: 'pattern', label: 'Stone walkway tile pattern' },
      { x: 0.78, y: 0.81, r: 28, type: 'resized', label: 'Copper watering can size' },
      { x: 0.14, y: 0.74, r: 26, type: 'count', label: 'Terracotta pot count' },
      { x: 0.87, y: 0.58, r: 28, type: 'moved', label: 'Shifted firefly cloche' },
    ],
  },
  {
    id: 'observatory',
    index: 2,
    title: 'Rooftop Observatory',
    tier: 'Expert',
    timeLimit: 165,
    accent: '#88b4ff',
    diffs: [
      { x: 0.18, y: 0.16, r: 27, type: 'pattern', label: 'Ringed planet tilt' },
      { x: 0.79, y: 0.15, r: 27, type: 'extra', label: 'Comet streak in sky' },
      { x: 0.20, y: 0.60, r: 28, type: 'resized', label: 'Armillary sphere size' },
      { x: 0.49, y: 0.46, r: 28, type: 'color', label: 'Telescope collar band' },
      { x: 0.86, y: 0.52, r: 25, type: 'light', label: 'Distant clocktower dial' },
      { x: 0.67, y: 0.73, r: 27, type: 'missing', label: 'Brass star dividers' },
      { x: 0.35, y: 0.75, r: 26, type: 'count', label: 'Candelabra flame count' },
      { x: 0.14, y: 0.83, r: 28, type: 'moved', label: 'Moved observatory cat' },
      { x: 0.56, y: 0.22, r: 26, type: 'pattern', label: 'Dome rim rivet motif' },
    ],
  },
  {
    id: 'market',
    index: 3,
    title: 'Night Market',
    tier: 'Artisan',
    timeLimit: 175,
    accent: '#f5884a',
    diffs: [
      { x: 0.16, y: 0.40, r: 28, type: 'color', label: 'Spice stall awning stripe' },
      { x: 0.48, y: 0.16, r: 26, type: 'count', label: 'Festoon lantern count' },
      { x: 0.85, y: 0.32, r: 25, type: 'light', label: 'Corner shop sign glow' },
      { x: 0.65, y: 0.44, r: 25, type: 'missing', label: 'Hanging copper kettle' },
      { x: 0.30, y: 0.13, r: 24, type: 'extra', label: 'Rooftop nightbird' },
      { x: 0.72, y: 0.25, r: 25, type: 'pattern', label: 'Silk banner emblem' },
      { x: 0.26, y: 0.75, r: 27, type: 'resized', label: 'Cobalt spice amphora size' },
      { x: 0.52, y: 0.78, r: 28, type: 'moved', label: 'Shifted brass tea tray' },
      { x: 0.40, y: 0.60, r: 25, type: 'color', label: 'Spice mound pigment' },
      { x: 0.84, y: 0.74, r: 27, type: 'count', label: 'Lacquer bowl stack' },
    ],
  },
  {
    id: 'reef',
    index: 4,
    title: 'Coral Reef',
    tier: 'Master',
    timeLimit: 185,
    accent: '#48d6c8',
    diffs: [
      { x: 0.16, y: 0.15, r: 25, type: 'extra', label: 'Extra silver surface fish' },
      { x: 0.78, y: 0.24, r: 27, type: 'color', label: 'Bioluminescent jellyfish hue' },
      { x: 0.48, y: 0.31, r: 26, type: 'missing', label: 'Temple arch sun medallion' },
      { x: 0.28, y: 0.37, r: 28, type: 'resized', label: 'Gliding sea turtle size' },
      { x: 0.56, y: 0.78, r: 27, type: 'light', label: 'Giant clam pearl glow' },
      { x: 0.64, y: 0.52, r: 26, type: 'pattern', label: 'Reef angelfish markings' },
      { x: 0.40, y: 0.54, r: 25, type: 'count', label: 'Rising bubble count' },
      { x: 0.14, y: 0.68, r: 27, type: 'color', label: 'Staghorn coral palette' },
      { x: 0.30, y: 0.85, r: 28, type: 'moved', label: 'Shifted crimson starfish' },
      { x: 0.87, y: 0.66, r: 26, type: 'extra', label: 'Golden seahorse in kelp' },
      { x: 0.74, y: 0.86, r: 25, type: 'missing', label: 'Sunken gold coin cluster' },
    ],
  },
  {
    id: 'alpine',
    index: 5,
    title: 'Alpine Village',
    tier: 'Grandmaster',
    timeLimit: 200,
    accent: '#a9d7ff',
    diffs: [
      { x: 0.22, y: 0.14, r: 26, type: 'pattern', label: 'Crescent moon orientation' },
      { x: 0.74, y: 0.22, r: 25, type: 'extra', label: 'High ridge beacon cabin' },
      { x: 0.33, y: 0.30, r: 25, type: 'count', label: 'Chimney smoke puffs' },
      { x: 0.16, y: 0.47, r: 25, type: 'light', label: 'Chalet attic window glow' },
      { x: 0.60, y: 0.50, r: 26, type: 'color', label: 'Lodge shutter color' },
      { x: 0.84, y: 0.38, r: 24, type: 'missing', label: 'Steeple weathervane' },
      { x: 0.44, y: 0.58, r: 27, type: 'resized', label: 'Village snowman size' },
      { x: 0.74, y: 0.64, r: 28, type: 'moved', label: 'Moved wooden skis' },
      { x: 0.49, y: 0.77, r: 26, type: 'light', label: 'Stone bridge lantern' },
      { x: 0.20, y: 0.79, r: 27, type: 'pattern', label: 'Sleigh side ornament' },
      { x: 0.87, y: 0.82, r: 26, type: 'extra', label: 'Curled winter fox' },
      { x: 0.62, y: 0.87, r: 26, type: 'count', label: 'Snowy fence post count' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

export function getSceneById(id) {
  return SCENES.find((s) => s.id === id) || SCENES[0];
}

export function getSceneDiffs(id) {
  return getSceneById(id).diffs;
}
