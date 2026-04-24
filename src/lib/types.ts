export type MaterialType = "ABS" | "Polycarbonate" | "Steel";

export interface BatterySpec {
  capacity: string;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
}

export interface UserInput {
  capacity: string;
  material: MaterialType;
  bolts: number;
  safetyFactor: number;
}

export interface CalculationResult {
  totalForce: number;
  boltForce: number;
  recommendedBolt: string;
  wallThickness: number;
}

export interface ComparisonResult {
  userBolt?: string;
  recommendedBolt: string;
  isSafe: boolean;
}