import { Progress } from "@throwbackui/react/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@throwbackui/react/table";

const budgets = [
  { name: "Travel", used: 82 },
  { name: "Equipment", used: 35 },
  { name: "Training", used: 8 },
];

export default function ProgressFlat() {
  return (
    <div className="w-full max-w-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Budget</TableHead>
            <TableHead className="w-1/2">Used</TableHead>
            <TableHead className="text-end">
              <span className="sr-only">Percent</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {budgets.map(({ name, used }) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell>
                <Progress variant="flat" value={used} aria-label={`${name} budget used`} />
              </TableCell>
              <TableCell className="text-end tabular-nums">{used}%</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
