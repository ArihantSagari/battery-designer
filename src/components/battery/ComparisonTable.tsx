import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

export default function ComparisonTable({ result }: any) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Parameter</TableHead>
          <TableHead>Recommended</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow>
          <TableCell>Bolt</TableCell>
          <TableCell>{result.bolt.recommended}</TableCell>
          <TableCell>{result.bolt.safe ? "OK" : "Fail"}</TableCell>
        </TableRow>

        <TableRow>
          <TableCell>Wall</TableCell>
          <TableCell>{result.wall.type}</TableCell>
          <TableCell>{result.wall.safe ? "OK" : "Fail"}</TableCell>
        </TableRow>

        <TableRow>
          <TableCell>Material</TableCell>
          <TableCell>{result.material.type}</TableCell>
          <TableCell>{result.material.safe ? "OK" : "Fail"}</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}