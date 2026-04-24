export function getLayoutExplanation(result: any, inputs: any) {
  const explanations: string[] = [];

  // ===== BASIC LAYOUT =====
  explanations.push(
    "The battery is mounted using a rectangular 4-point bolt configuration."
  );

  explanations.push(
    "Top bolts primarily carry tensile load due to the weight acting downward."
  );

  explanations.push(
    "Bottom bolts resist shear force and prevent sliding or rotation."
  );

  explanations.push(
    "Load distribution is not perfectly uniform; top bolts experience higher stress."
  );

  // ===== SAFETY EXPLANATION =====
  if (result.overallSafe) {
    explanations.push(
      "The design is safe because all components (bolts, wall, and material) operate within allowable limits."
    );

    explanations.push(
      "The selected bolt size can safely the applied shear and tensile forces."
    );

    explanations.push(
      "Wall strength is sufficient to resist pull-out forces."
    );

    explanations.push(
      "Material thickness prevents deformation or failure."
    );
  }

  // ===== FAILURE ANALYSIS =====
  if (!result.overallSafe) {
    explanations.push("The design is NOT safe due to one or more failures:");

    if (!result.bolt.safe) {
      explanations.push(
        "• Bolt Failure: Selected bolt cannot handle the applied shear load."
      );
    }

    if (!result.wall.safe) {
      explanations.push(
        "• Wall Failure: Wall pull-out strength is insufficient."
      );
    }

    if (!result.material.safe) {
      explanations.push(
        "• Material Failure: Thickness is not enough to withstand stress."
      );
    }

    explanations.push(
      "To fix this: increase bolt size, improve wall type, or increase thickness."
    );
  }

  return explanations;
}