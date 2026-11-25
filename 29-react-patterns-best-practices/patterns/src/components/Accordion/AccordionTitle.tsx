import type { PropsWithChildren } from "react";
import { useAccordionContext } from "../../hooks/useAccordionContext";
import { useAccordionItemContext } from "./AccordionItem";

export default function AccordionTitle({
  className,
  children,
}: PropsWithChildren<{ className?: string }>) {
  const { toggleItem } = useAccordionContext();
  const { id } = useAccordionItemContext();

  return (
    <h3 className={className} onClick={() => toggleItem(id)}>
      {children}
    </h3>
  );
}
