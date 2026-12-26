import { Button } from "@throwbackui/react/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@throwbackui/react/popover";

export default function PopoverBasic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Who can see this?</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Only your team</PopoverTitle>
          <PopoverDescription>
            Six people can open this project. Nobody outside the team can find it.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  );
}
