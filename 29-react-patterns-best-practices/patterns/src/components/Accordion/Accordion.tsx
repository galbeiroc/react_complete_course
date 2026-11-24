import type { PropsWithChildren } from "react";
import {AccordionContext} from "../../context/AccordionContext";

interface IAccordionProps {
  className: string;
}

export default function Accordion({
  className,
  children,
}: PropsWithChildren<IAccordionProps>) {
  return (
    <AccordionContext>
      <ul className={className}>{children}</ul>;
    </AccordionContext>
  );
}
