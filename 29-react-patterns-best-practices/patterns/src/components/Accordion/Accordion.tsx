import type { PropsWithChildren } from "react";
import { AccordionContext } from "../../context/AccordionContext";
import AccordionItem from "./AccordionItem";
import AccordionTitle from "./AccordionTitle";
import AccordionContent from "./AccordionContent";

interface IAccordionProps {
  className: string;
}

export default function Accordion({
  className,
  children,
}: PropsWithChildren<IAccordionProps>) {
  return (
    <AccordionContext>
      <ul className={className}>{children}</ul>
    </AccordionContext>
  );
}

Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent;
