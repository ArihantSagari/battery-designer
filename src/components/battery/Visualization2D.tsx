"use client";

interface Props {
  width: number;
  height: number;
  bolts: number;
  force?: number;
}

export default function Visualization2D({
  width,
  height,
  bolts,
  force,
}: Props) {
  // scale for UI
  const scale = 0.3;

  const w = width * scale;
  const h = height * scale;

  // Center of Gravity (middle of battery)
  const cog = { x: w / 2, y: h / 2 };

  // Bolt positions (corner model)
  const boltPositions = [
    { x: 10, y: 10, type: "Tension" },
    { x: w - 10, y: 10, type: "Tension" },
    { x: 10, y: h - 10, type: "Shear" },
    { x: w - 10, y: h - 10, type: "Shear" },
  ].slice(0, bolts);

  return (
    <div className="border rounded-xl p-4 bg-white space-y-3">
      <h3 className="text-sm font-semibold">
        Engineering Layout (2D Force Diagram)
      </h3>

      <div
        className="relative border bg-gray-50 mx-auto"
        style={{ width: w, height: h }}
      >
        {/* Battery Box */}
        <div className="absolute inset-0 border-2 border-black rounded" />

        {/* Center of Gravity */}
        <div
          className="absolute w-3 h-3 bg-blue-500 rounded-full"
          style={{
            left: cog.x - 6,
            top: cog.y - 6,
          }}
        />
        <span
          className="absolute text-[10px]"
          style={{ left: cog.x + 6, top: cog.y }}
        >
          CoG
        </span>

        {/* Load Arrow (Gravity) */}
        <div
          className="absolute flex flex-col items-center text-[10px]"
          style={{ left: cog.x - 5, top: cog.y + 10 }}
        >
          <div className="w-[2px] h-12 bg-red-500"></div>
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-6 border-l-transparent border-r-transparent border-t-red-500"></div>
          <span className="mt-1 text-red-600">
            Load ↓ {force ? `${force.toFixed(0)}N` : ""}
          </span>
        </div>

        {/* Bolts */}
        {boltPositions.map((b, i) => (
          <div key={i}>
            <div
              className="absolute w-3 h-3 bg-black rounded-full"
              style={{
                left: b.x,
                top: b.y,
              }}
            />
            <span
              className="absolute text-[9px] text-gray-700"
              style={{
                left: b.x + 5,
                top: b.y - 8,
              }}
            >
              {b.type}
            </span>
          </div>
        ))}
      </div>

      {/* Explanation */}
      <div className="text-xs text-gray-600 leading-relaxed">
        <p>
          • The blue point represents the <strong>center of gravity</strong>.
        </p>
        <p>
          • Red arrow shows the downward load due to battery weight.
        </p>
        <p>
          • Top bolts  <strong>tensile load</strong>.
        </p>
        <p>
          • Bottom bolts resist <strong>shear and sliding</strong>.
        </p>
      </div>
    </div>
  );
}