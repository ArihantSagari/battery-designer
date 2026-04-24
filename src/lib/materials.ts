export type MaterialKey = "ABS" | "Polycarbonate" | "Aluminum" | "Steel";

export const MATERIALS = {
  ABS: {
    density: 1050, // kg/m3
    yieldStrength: 40e6, // Pa
    safetyFactor: 2,
  },
  Polycarbonate: {
    density: 1200,
    yieldStrength: 65e6,
    safetyFactor: 2,
  },
  Aluminum: {
    density: 2700,
    yieldStrength: 150e6,
    safetyFactor: 2,
  },
  Steel: {
    density: 7850,
    yieldStrength: 250e6,
    safetyFactor: 2.5,
  },
};