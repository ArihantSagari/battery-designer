"use client";

import { useState } from "react";
import { BATTERY_DB } from "@/lib/constants";
import { calculateDesign } from "@/lib/engine";
import { generateExplanation } from "@/lib/explanations";
import { exportReport } from "@/lib/exportReport";
import { getLayoutExplanation } from "@/lib/layoutExplanation";

import Visualization2D from "@/components/battery/Visualization2D";
import InputPanel from "@/components/battery/InputPanel";
import ResultPanel from "@/components/battery/ResultPanel";
import ExplanationPanel from "@/components/battery/ExplanationPanel";
import ComparisonTable from "@/components/battery/ComparisonTable";
import StatusBanner from "@/components/battery/StatusBanner";
import LayoutExplanationPanel from "@/components/battery/LayoutExplanationPanel";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function BatteryDesignerPage() {
  // ===== STATE =====
  const [capacity, setCapacity] = useState("100Ah");
  const [material, setMaterial] = useState("ABS");
  const [wallType, setWallType] = useState("Concrete");
  const [bolts, setBolts] = useState(4);
  const [safetyFactor, setSafetyFactor] = useState(2);

  // ===== DATA =====
  const battery =
    BATTERY_DB.find((b) => b.capacity === capacity) ||
    BATTERY_DB[0];

  // ===== CALCULATION =====
  const result = calculateDesign({
    weight: battery.weight,
    bolts,
    material: material as any,
    wallType: wallType as any,
    safetyFactor,
  });

  const explanation = generateExplanation(result);

  const layoutExplanation = getLayoutExplanation(result, {
    bolts,
    wallType,
  });

  // ===== HANDLERS =====
  const handleExport = () => {
    exportReport(result, battery, {
      material,
      wallType,
      bolts,
      safetyFactor,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">

        {/* ===== HEADER ===== */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Battery Engineering Designer
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Mechanical design validation for wall-mounted battery systems
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline">v1.0</Badge>

            <Button
              onClick={handleExport}
              className="transition hover:scale-[1.02] active:scale-[0.98]"
            >
              Export PDF
            </Button>
          </div>
        </div>

        {/* ===== STATUS ===== */}
        <StatusBanner safe={result.overallSafe} />

        {/* ===== MAIN GRID ===== */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* ===== INPUT PANEL ===== */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm border rounded-xl sticky top-6">
              <CardHeader>
                <CardTitle>Input Parameters</CardTitle>
              </CardHeader>

              <CardContent>
                <InputPanel
                  capacity={capacity}
                  setCapacity={setCapacity}
                  material={material}
                  setMaterial={setMaterial}
                  wallType={wallType}
                  setWallType={setWallType}
                  bolts={bolts}
                  setBolts={setBolts}
                  sf={safetyFactor}
                  setSf={setSafetyFactor}
                />
              </CardContent>
            </Card>
          </div>

          {/* ===== OUTPUT PANEL ===== */}
          <div className="lg:col-span-2 space-y-6">

            {/* ===== BATTERY + VISUAL ===== */}
            <Card className="shadow-sm border rounded-xl">
              <CardHeader>
                <CardTitle>Battery & Mount Layout</CardTitle>
              </CardHeader>

              <CardContent className="grid md:grid-cols-2 gap-6 items-center">

                {/* Battery Info */}
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-500">Battery Capacity</p>
                    <p className="font-medium">{capacity}</p>
                  </div>

                  <div>
                    <p className="text-gray-500">Battery Weight</p>
                    <p className="font-medium">{battery.weight} kg</p>
                  </div>

                  <div>
                    <p className="text-gray-500">Dimensions</p>
                    <p className="font-medium">
                      {battery.dimensions.length} ×{" "}
                      {battery.dimensions.width} ×{" "}
                      {battery.dimensions.height} mm
                    </p>
                  </div>
                </div>

                {/* 2D Visualization */}
                <Visualization2D
                  width={battery.dimensions.length}
                  height={battery.dimensions.height}
                  bolts={bolts}
                />
              </CardContent>
            </Card>

            {/* ===== 2D ANALYSIS ===== */}
            <Card className="shadow-sm border rounded-xl">
              <CardHeader>
                <CardTitle>2D Mounting Analysis</CardTitle>
              </CardHeader>

              <CardContent>
                <LayoutExplanationPanel
                  explanations={layoutExplanation}
                />
              </CardContent>
            </Card>

            {/* ===== RESULTS ===== */}
            <Card className="shadow-sm border rounded-xl">
              <CardHeader>
                <CardTitle>Engineering Results</CardTitle>
              </CardHeader>

              <CardContent>
                <ResultPanel result={result} />
              </CardContent>
            </Card>

            {/* ===== SAFETY ===== */}
            <Card className="shadow-sm border rounded-xl">
              <CardHeader>
                <CardTitle>Safety Evaluation</CardTitle>
              </CardHeader>

              <CardContent>
                <ComparisonTable result={result} />
              </CardContent>
            </Card>

            {/* ===== EXPLANATION ===== */}
            <Card className="shadow-sm border rounded-xl">
              <CardHeader>
                <CardTitle>Engineering Explanation</CardTitle>
              </CardHeader>

              <CardContent>
                <ExplanationPanel explanation={explanation} />
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}