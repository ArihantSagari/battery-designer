"use client";

export async function exportReport(
  result: any,
  battery: any,
  inputs: any
) {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF();

  const PAGE_WIDTH = 210;
  const PAGE_HEIGHT = 297;

  let y = 20;

  // ===== HEADER =====
  const drawHeader = () => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Battery Engineering Report", 20, 15);

    doc.setDrawColor(200);
    doc.line(20, 18, PAGE_WIDTH - 20, 18);
  };

  // ===== FOOTER =====
  const drawFooter = (page: number) => {
    doc.setFontSize(10);
    doc.text(
      `Page ${page}`,
      PAGE_WIDTH / 2,
      PAGE_HEIGHT - 10,
      { align: "center" }
    );
  };

  let page = 1;
  drawHeader();

  const checkPage = () => {
    if (y > PAGE_HEIGHT - 20) {
      drawFooter(page);
      doc.addPage();
      page++;
      y = 20;
      drawHeader();
    }
  };

  const title = (text: string) => {
    checkPage();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(text, 20, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
  };

  const row = (label: string, value: string) => {
    checkPage();
    doc.setFont("helvetica", "bold");
    doc.text(label, 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(value, 90, y);
    y += 7;
  };

  const line = (text: string) => {
    checkPage();
    doc.text(text, 20, y);
    y += 6;
  };

  // ===== SECTION 1 =====
  title("1. Input Parameters");
  row("Battery Capacity:", battery.capacity);
  row("Weight:", `${battery.weight} kg`);
  row(
    "Dimensions:",
    `${battery.dimensions.length} x ${battery.dimensions.width} x ${battery.dimensions.height} mm`
  );
  row("Material:", inputs.material);
  row("Wall Type:", inputs.wallType);
  row("Bolts:", String(inputs.bolts));
  row("Safety Factor:", String(inputs.safetyFactor));

  y += 4;

  // ===== SECTION 2 =====
  title("2. Load Calculation");
  line("Formula: F = m × g × Safety Factor × Dynamic Factor");
  line(
    `${battery.weight} × 9.81 × ${inputs.safetyFactor} × 1.3`
  );
  row(
    "Design Load:",
    `${result.forces.designForce.toFixed(2)} N`
  );

  y += 4;

  // ===== SECTION 3 =====
  title("3. Bolt Analysis");
  row(
    "Load per Bolt:",
    `${result.forces.perBoltForce.toFixed(2)} N`
  );
  row("Recommended Bolt:", result.bolt.recommended);
  row(
    "Shear Stress:",
    `${(result.bolt.shearStress / 1e6).toFixed(2)} MPa`
  );
  row(
    "Bolt Status:",
    result.bolt.safe ? "SAFE" : "UNSAFE"
  );

  y += 4;

  // ===== SECTION 4 =====
  title("4. Wall Safety Check");
  row("Wall Type:", result.wall.type);
  row("Capacity:", `${result.wall.capacity} N`);
  row(
    "Wall Status:",
    result.wall.safe ? "SAFE" : "UNSAFE"
  );

  y += 4;

  // ===== SECTION 5 =====
  title("5. Material & Thickness");
  row("Material:", result.material.type);
  row(
    "Required Thickness:",
    `${result.material.thickness} mm`
  );
  row(
    "Material Status:",
    result.material.safe ? "SAFE" : "UNSAFE"
  );

  y += 4;

  // ===== SECTION 6 =====
  title("6. Mounting Layout Explanation (2D)");
  line("• Battery is mounted using corner bolt configuration.");
  line("• Top bolts carry tensile load due to gravity.");
  line("• Bottom bolts resist shear and prevent slipping.");
  line("• Proper spacing improves load distribution.");

  y += 4;

  // ===== FINAL =====
  title("7. Final Result");
  doc.setFont("helvetica", "bold");
  line(
    result.overallSafe
      ? "DESIGN IS SAFE FOR INSTALLATION"
      : "DESIGN IS NOT SAFE – MODIFY PARAMETERS"
  );

  // ===== FOOTER LAST PAGE =====
  drawFooter(page);

  // ===== SAVE =====
  doc.save("battery-engineering-report.pdf");
}