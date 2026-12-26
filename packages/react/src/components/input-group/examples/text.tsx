import { Field, FieldLabel } from "@throwbackui/react/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@throwbackui/react/input-group";

export default function InputGroupWithText() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Field>
        <FieldLabel>Price in US dollars</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput inputMode="decimal" placeholder="0.00" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>Shop address</FieldLabel>
        <InputGroup>
          <InputGroupInput defaultValue="harbor-books" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>.example.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
}
