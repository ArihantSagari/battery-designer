export default function LayoutExplanationPanel({
  explanations,
}: {
  explanations: string[];
}) {
  return (
    <div className="space-y-2 text-sm text-gray-700 leading-relaxed">
      {explanations.map((text, index) => (
        <p key={index}>• {text}</p>
      ))}
    </div>
  );
}