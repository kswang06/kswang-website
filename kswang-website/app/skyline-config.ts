export type SkylineDepth = "back" | "middle" | "front";

export type SkylineBuilding = {
  id: string;
  height: number;
  facade?: "cool" | "warm";
  wide?: boolean;
  flicker?: boolean;
  hatch?: boolean;
};

// Heights are percentages of the row. Keep IDs unique when moving buildings.
export const skylineLayers: { depth: SkylineDepth; buildings: SkylineBuilding[] }[] = [
  {
    depth: "back",
    buildings: [
      { id: "back-1", height: 42, facade: "cool" },
      { id: "oscorp", height: 92, facade: "warm" },
      { id: "back-3", height: 49, wide: true },
      { id: "back-4", height: 75, facade: "cool", flicker: true, hatch: true },
      { id: "back-5", height: 55, facade: "warm" },
      { id: "back-6", height: 82, wide: true },
      { id: "back-7", height: 62, facade: "cool" },
      { id: "back-8", height: 46, facade: "warm", flicker: true },
      { id: "back-9", height: 73, wide: true },
      { id: "back-10", height: 57, facade: "cool" },
      { id: "northeastern", height: 104, facade: "warm" },
      { id: "back-12", height: 45, wide: true, flicker: true },
    ],
  },
  {
    depth: "middle",
    buildings: [
      { id: "middle-1", height: 57, facade: "cool" },
      { id: "middle-2", height: 38, facade: "warm" },
      { id: "middle-3", height: 69, wide: true },
      { id: "avengers", height: 158, facade: "cool", flicker: true },
      { id: "middle-5", height: 75, facade: "warm" },
      { id: "middle-6", height: 100, wide: true, hatch: true },
      { id: "middle-7", height: 47, facade: "cool" },
      { id: "baxter", height: 139, facade: "warm", flicker: true },
      { id: "middle-9", height: 53, wide: true },
      { id: "bugle", height: 122, facade: "cool" },
      { id: "fisk", height: 112, facade: "warm" },
      { id: "middle-12", height: 61, wide: true, flicker: true },
    ],
  },
  {
    depth: "front",
    buildings: [
      { id: "front-1", height: 32, facade: "cool" },
      { id: "front-2", height: 45, facade: "warm" },
      { id: "mansion", height: 56, wide: true },
      { id: "front-4", height: 40, facade: "cool", flicker: true, hatch: true },
      { id: "front-5", height: 23, facade: "warm" },
      { id: "front-6", height: 33, wide: true },
      { id: "front-7", height: 44, facade: "cool" },
      { id: "front-8", height: 27, facade: "warm", flicker: true },
      { id: "sanctum", height: 63, wide: true },
      { id: "front-10", height: 51, facade: "cool", hatch: true },
      { id: "front-11", height: 31, facade: "warm" },
      { id: "front-12", height: 42, wide: true, flicker: true },
    ],
  },
];

// A cameo can be switched off without removing its building.
export const skylineCameos = {
  ironMan: true,
  spiderMan: true,
  thor: true,
  humanTorch: true,
  xMen: true,
  sanctumCreature: true,
  guardians: true,
  watcher: true,
  jeffChase: true,
};
