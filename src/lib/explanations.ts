export function generateExplanation(result: any) {
  return {
    force: `Design load includes gravity, safety factor, and dynamic effects.`,

    bolt: `Bolt selected (${result.bolt.recommended}) ensures shear stress is within allowable limits.`,

    wall: result.wall.safe
      ? `Wall can load safely.`
      : `Wall may fail due to insufficient pull-out strength.`,

    material: `Thickness calculated based on material yield strength and safety factor.`,

    final: result.overallSafe
      ? "Design is SAFE."
      : "Design is NOT SAFE. Adjust parameters.",
  };
}