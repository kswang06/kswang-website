export type SkylineDepth = "back" | "middle" | "front";

export type SkylineBuilding = {
  id: string;
  height: number;
  wide?: boolean;
  webAnchor?: boolean;
};

// Heights are percentages of the row. Keep IDs unique when moving buildings.
export const skylineLayers: { depth: SkylineDepth; buildings: SkylineBuilding[] }[] = [
  {
    depth: "back",
    buildings: [
      { id: "back-1", height: 42 },
      { id: "back-2", height: 92 },
      { id: "back-3", height: 49, wide: true },
      { id: "back-4", height: 75 },
      { id: "back-5", height: 55 },
      { id: "back-6", height: 82, wide: true },
      { id: "back-7", height: 62 },
      { id: "back-8", height: 46 },
      { id: "back-9", height: 73, wide: true },
      { id: "back-10", height: 57 },
      { id: "back-11", height: 104 },
      { id: "back-12", height: 45, wide: true },
    ],
  },
  {
    depth: "middle",
    buildings: [
      { id: "middle-1", height: 57 },
      { id: "middle-2", height: 38 },
      { id: "middle-3", height: 69, wide: true },
      { id: "middle-4", height: 158, webAnchor: true },
      { id: "middle-5", height: 75 },
      { id: "middle-6", height: 100, wide: true },
      { id: "middle-7", height: 47 },
      { id: "middle-8", height: 139, webAnchor: true },
      { id: "middle-9", height: 53, wide: true },
      { id: "middle-10", height: 122, webAnchor: true },
      { id: "middle-11", height: 112 },
      { id: "middle-12", height: 61, wide: true },
    ],
  },
  {
    depth: "front",
    buildings: [
      { id: "front-1", height: 32 },
      { id: "front-2", height: 45 },
      { id: "front-3", height: 56, wide: true },
      { id: "front-4", height: 40 },
      { id: "front-5", height: 23 },
      { id: "front-6", height: 33, wide: true },
      { id: "front-7", height: 44 },
      { id: "front-8", height: 27 },
      { id: "front-9", height: 63, wide: true },
      { id: "front-10", height: 51 },
      { id: "front-11", height: 31 },
      { id: "front-12", height: 42, wide: true },
    ],
  },
];

// A cameo can be switched off without removing its building.
export const skylineCameos = {
  ironMan: true,
  spiderMan: true,
};
