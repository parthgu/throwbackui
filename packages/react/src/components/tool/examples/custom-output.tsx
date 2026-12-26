import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@throwbackui/react/table";
import { Tool, ToolContent, ToolHeader, ToolOutput } from "@throwbackui/react/tool";

export default function ToolCustomOutput() {
  return (
    <Tool defaultOpen className="max-w-md">
      <ToolHeader title="Compare train times" state="output-available" stateLabel="3 results" />
      <ToolContent>
        <ToolOutput
          label="Lisbon to Porto"
          output={
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Leaves</TableHead>
                  <TableHead>Arrives</TableHead>
                  <TableHead className="text-end">Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>08:09</TableCell>
                  <TableCell>11:18</TableCell>
                  <TableCell className="text-end">€28</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>09:39</TableCell>
                  <TableCell>12:58</TableCell>
                  <TableCell className="text-end">€25</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>11:09</TableCell>
                  <TableCell>14:18</TableCell>
                  <TableCell className="text-end">€32</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          }
        />
      </ToolContent>
    </Tool>
  );
}
