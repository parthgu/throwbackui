"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@throwbackui/react/accordion";

export default function AccordionMultiple() {
  return (
    <Accordion multiple defaultValue={["ingredients", "method"]} className="max-w-md">
      <AccordionItem value="ingredients">
        <AccordionTrigger>Ingredients</AccordionTrigger>
        <AccordionContent>
          <ul className="list-disc ps-5">
            <li>200 g flour</li>
            <li>2 eggs</li>
            <li>300 ml milk</li>
          </ul>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="method">
        <AccordionTrigger>Method</AccordionTrigger>
        <AccordionContent>
          <p>Whisk everything together and let it rest for half an hour.</p>
          <p>Fry thin pancakes in a hot pan, one minute on each side.</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="storage">
        <AccordionTrigger>Storage</AccordionTrigger>
        <AccordionContent>The batter keeps for a day in the fridge.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
