import { Button } from "@throwbackui/react/button";
import { ButtonGroup, ButtonGroupSeparator } from "@throwbackui/react/button-group";

export default function ButtonGroupSeparated() {
  return (
    <ButtonGroup aria-label="Clipboard">
      <Button variant="ghost">Cut</Button>
      <ButtonGroupSeparator />
      <Button variant="ghost">Copy</Button>
      <ButtonGroupSeparator />
      <Button variant="ghost">Paste</Button>
    </ButtonGroup>
  );
}
