export interface BoltSpec {
  size: string;
  diameter: number; // mm
  area: number; // mm² (stress area)
}

export const BOLTS: BoltSpec[] = [
  { size: "M3", diameter: 3, area: 5.03 },
  { size: "M4", diameter: 4, area: 8.78 },
  { size: "M5", diameter: 5, area: 14.2 },
  { size: "M6", diameter: 6, area: 20.1 },
  { size: "M8", diameter: 8, area: 36.6 },
  { size: "M10", diameter: 10, area: 58 },
  { size: "M12", diameter: 12, area: 84.3 },
  { size: "M14", diameter: 14, area: 115 },
  { size: "M16", diameter: 16, area: 157 },
  { size: "M18", diameter: 18, area: 192 },
  { size: "M20", diameter: 20, area: 245 },
  { size: "M22", diameter: 22, area: 303 },
  { size: "M24", diameter: 24, area: 353 },
];