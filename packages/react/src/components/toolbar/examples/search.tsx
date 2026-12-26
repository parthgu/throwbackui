import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@throwbackui/react/toolbar";
import { FolderPlusIcon, UploadIcon } from "lucide-react";

export default function ToolbarSearch() {
  return (
    <Toolbar aria-label="Files">
      <ToolbarGroup aria-label="Add files">
        <ToolbarButton>
          <UploadIcon />
          Upload
        </ToolbarButton>
        <ToolbarButton size="icon-sm" aria-label="New folder">
          <FolderPlusIcon />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#trash">Trash</ToolbarLink>
      <ToolbarInput type="search" aria-label="Search files" placeholder="Search files" />
    </Toolbar>
  );
}
