import { Alert, AlertDescription } from "@/components/ui/alert";

export default function StatusBanner({ safe }: { safe: boolean }) {
  return (
    <Alert className={safe ? "border-green-500" : "border-red-500"}>
      <AlertDescription>
        {safe ? "Design is SAFE" : "Design is UNSAFE – Check parameters"}
      </AlertDescription>
    </Alert>
  );
}