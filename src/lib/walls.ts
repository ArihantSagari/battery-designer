export type WallType = "Concrete" | "Brick" | "Drywall";

export const WALLS = {
  Concrete: {
    pullOutStrength: 4000, // N per anchor
  },
  Brick: {
    pullOutStrength: 2000,
  },
  Drywall: {
    pullOutStrength: 800,
  },
};