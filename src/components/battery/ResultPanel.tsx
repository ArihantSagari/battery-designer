import { Badge } from "@/components/ui/badge";

export default function ResultPanel({ result }: any) {
  return (
    <div className="space-y-2">
      <p>Design Force: {result.forces.designForce.toFixed(2)} N</p>
      <p>Load per Bolt: {result.forces.perBoltForce.toFixed(2)} N</p>

      <p>
        Bolt: <Badge>{result.bolt.recommended}</Badge>
      </p>

      <p>
        Shear Stress: {(result.bolt.shearStress / 1e6).toFixed(2)} MPa
      </p>

      <p>
        Wall:{" "}
        <span className={result.wall.safe ? "text-green-600" : "text-red-600"}>
          {result.wall.safe ? "Safe" : "Unsafe"}
        </span>
      </p>

      <p>Thickness: {result.material.thickness} mm</p>
    </div>
  );
}