import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@throwbackui/react/breadcrumb";
import { HouseIcon } from "lucide-react";

const folders = ["Photos", "Trips", "Lisbon"];

export default function BreadcrumbCustomSeparator() {
  return (
    <Breadcrumb aria-label="Albums">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home" aria-label="Home" className="-mx-1 p-1">
            <HouseIcon aria-hidden="true" className="size-4" />
          </BreadcrumbLink>
        </BreadcrumbItem>
        {folders.map((folder) => (
          <Fragment key={folder}>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href={`#${folder.toLowerCase()}`}>{folder}</BreadcrumbLink>
            </BreadcrumbItem>
          </Fragment>
        ))}
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Sunset at the river.jpg</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
