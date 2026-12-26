import { Button } from "@throwbackui/react/button";
import { ButtonGroup } from "@throwbackui/react/button-group";

export default function ButtonGroupBasic() {
  return (
    <ButtonGroup aria-label="Message actions">
      <Button variant="secondary">Reply</Button>
      <Button variant="secondary">Forward</Button>
      <Button variant="secondary">Archive</Button>
    </ButtonGroup>
  );
}
