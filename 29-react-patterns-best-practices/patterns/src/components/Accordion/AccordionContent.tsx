import type { PropsWithChildren } from "react";
import { useAccordionContext } from "../../hooks/useAccordionContext";
import { useAccordionItemContext } from "./AccordionItem";

export default function AccordionContent({
  className,
  children,
}: PropsWithChildren<{ className: string  }>) {
  const { openItemId } = useAccordionContext();
  const { id } = useAccordionItemContext();

  const isOpen = openItemId === id;

  return (
    <div
      className={
        isOpen ? `${className} open` : `${className} close`
      }
    >
      {children}
    </div>
  );
}
