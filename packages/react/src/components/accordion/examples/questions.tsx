"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@throwbackui/react/accordion";

const questions = [
  {
    question: "Can I change my plan later?",
    answer: "Yes, at any time. You pay the difference for the days that are left in the month.",
  },
  {
    question: "What happens to my files if I cancel?",
    answer: "You can download them for 60 days. After that, we delete them for good.",
  },
  {
    question: "Do you offer a discount for schools and charities?",
    answer: "Schools and registered charities pay half. Write to us with your school email address.",
  },
  {
    question: "Which cards do you accept?",
    answer: "Every major credit and debit card. Yearly plans can also be paid by bank transfer.",
  },
];

export default function AccordionQuestions() {
  return (
    <div className="w-full max-w-lg rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface px-5 py-1.5">
      <Accordion hiddenUntilFound headingLevel={3}>
        {questions.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger>{question}</AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
