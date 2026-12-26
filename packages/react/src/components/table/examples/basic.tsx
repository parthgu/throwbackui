import { Badge } from "@throwbackui/react/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@throwbackui/react/table";

const invoices = [
  { number: "2041", customer: "Alder Studio", status: "Paid", amount: "$1,240.00" },
  { number: "2042", customer: "Corner Bakery", status: "Late", amount: "$312.50" },
  { number: "2043", customer: "Elm Dental", status: "Open", amount: "$1,575.00" },
] as const;

const variants = { Paid: "secondary", Late: "destructive", Open: "default" } as const;

export default function TableBasic() {
  return (
    <Table>
      <TableCaption>Invoices from December</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map(({ number, customer, status, amount }) => (
          <TableRow key={number}>
            <TableCell className="tabular-nums">{number}</TableCell>
            <TableCell>{customer}</TableCell>
            <TableCell>
              <Badge variant={variants[status]}>{status}</Badge>
            </TableCell>
            <TableCell className="text-end tabular-nums">{amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-end tabular-nums">$3,127.50</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
