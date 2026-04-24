import { MaterialType } from "./types";

export const GRAVITY = 9.81;

export function calculateForce(mass: number) {
  return mass * GRAVITY;
}

export function calculateBoltForce(
  totalForce: number,
  bolts: number,
  safetyFactor: number
) {
  return (totalForce * safetyFactor) / bolts;
}

export function recommendBolt(force: number) {
  if (force < 200) return "M6";
  if (force < 500) return "M8";
  return "M10";
}

export function calculateWallThickness(
  force: number,
  material: MaterialType
) {
  let k = 0.7;

  if (material === "Polycarbonate") k = 0.6;
  if (material === "Steel") k = 0.4;

  return Number((k * Math.cbrt(force)).toFixed(2));
}