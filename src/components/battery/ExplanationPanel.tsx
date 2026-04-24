export default function ExplanationPanel({ explanation }: any) {
  return (
    <div className="space-y-2 text-sm text-gray-700">
      <p>{explanation.force}</p>
      <p>{explanation.bolt}</p>
      <p>{explanation.wall}</p>
      <p>{explanation.material}</p>
      <p className="font-semibold">{explanation.final}</p>
    </div>
  );
}