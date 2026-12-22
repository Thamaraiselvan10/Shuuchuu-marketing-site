// The app's 10 real accent themes (mirrors src/data/themes.js in the desktop app).
// Shuuchuu Blue is the site default, as in the app (first in the list; also the fallback in global.css and Layout.astro). Changed from Ember on 2026-12-22.
export interface Accent {
  id: string;
  name: string;
  vibe: string;
  primary: string;
  secondary: string;
}

export const ACCENTS: Accent[] = [
  { id: "shuuchuu", name: "Shuuchuu Blue", vibe: "The calm, focused original", primary: "#4988C4", secondary: "#569CD6" },
  { id: "shuuchuu-ember", name: "Shuuchuu Ember", vibe: "The warm, glowing signature", primary: "#E0572F", secondary: "#F08A5D" },
  { id: "neon-rain", name: "Neon Rain", vibe: "A cyberpunk city after midnight rain", primary: "#D6336C", secondary: "#22B8CF" },
  { id: "desert-spice", name: "Desert Spice", vibe: "Dunes, dust and a distant sun", primary: "#C27C2A", secondary: "#E0A458" },
  { id: "emerald-court", name: "Emerald Court", vibe: "A quiet heist in a green-lit room", primary: "#2F9E6B", secondary: "#4CC38A" },
  { id: "sakura-drift", name: "Sakura Drift", vibe: "Spring petals on a school-day breeze", primary: "#D9628F", secondary: "#F08CB0" },
  { id: "midnight-orbit", name: "Midnight Orbit", vibe: "Starships, silence and violet space", primary: "#7C6CF0", secondary: "#A29BFE" },
  { id: "deep-current", name: "Deep Current", vibe: "Teal water, far below the surface", primary: "#1C9AB0", secondary: "#4FC3D9" },
  { id: "golden-hour", name: "Golden Hour", vibe: "Warm light just before sunset", primary: "#BC7F0E", secondary: "#E2AC3A" },
  { id: "noir-ink", name: "Noir Ink", vibe: "Black-and-white detective rain", primary: "#7C8AA0", secondary: "#A0ACBF" },
];
