import type { PropsWithChildren } from "react";
import { useAccordionContext } from "../../hooks/useAccordionContext";

export default function AccordionContent({
  id,
  className,
  children,
}: PropsWithChildren<{ id: string; className: string  }>) {
  const { openItemId } = useAccordionContext();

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
