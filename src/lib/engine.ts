import { MATERIALS } from "./materials";
import { WALLS } from "./walls";
import { BOLTS } from "./bolts";

const GRAVITY = 9.81;
const DYNAMIC_FACTOR = 1.3;

export interface Input {
  weight: number; // kg
  bolts: number;
  material: keyof typeof MATERIALS;
  wallType: keyof typeof WALLS;
  safetyFactor: number;
}

export function calculateDesign(input: Input) {
  const { weight, bolts, material, wallType, safetyFactor } = input;

  // 1. DESIGN FORCE
  const F_design =
    weight * GRAVITY * safetyFactor * DYNAMIC_FACTOR;

  // 2. LOAD PER CRITICAL BOLT (top bolts)
  const effectiveBolts = Math.max(2, Math.floor(bolts / 2));
  const F_bolt = F_design / effectiveBolts;

  // 3. SELECT BOLT BASED ON SHEAR
  const boltResults = BOLTS.map((bolt) => {
    const area_m2 = bolt.area * 1e-6;

    const shearStress = F_bolt / area_m2;

    const allowable =
      0.6 * 250e6; // steel bolt approx

    const safe = shearStress < allowable;

    return {
      ...bolt,
      shearStress,
      safe,
    };
  });

  const recommendedBolt =
    boltResults.find((b) => b.safe) || boltResults[boltResults.length - 1];

  // 4. WALL CHECK
  const wallCapacity = WALLS[wallType].pullOutStrength;
  const wallSafe = F_bolt < wallCapacity;

  // 5. MATERIAL THICKNESS
  const mat = MATERIALS[material];
  const allowableStress = mat.yieldStrength / mat.safetyFactor;

  const thickness =
    Math.sqrt(F_design / allowableStress) * 1000; // mm approx

  const materialSafe = thickness > 2; // basic threshold

  return {
    inputs: input,

    forces: {
      designForce: F_design,
      perBoltForce: F_bolt,
    },

    bolt: {
      recommended: recommendedBolt.size,
      shearStress: recommendedBolt.shearStress,
      safe: recommendedBolt.safe,
    },

    wall: {
      type: wallType,
      capacity: wallCapacity,
      safe: wallSafe,
    },

    material: {
      type: material,
      thickness: Number(thickness.toFixed(2)),
      safe: materialSafe,
    },

    overallSafe:
      recommendedBolt.safe && wallSafe && materialSafe,
  };
}