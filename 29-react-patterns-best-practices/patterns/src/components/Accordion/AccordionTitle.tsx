import type { PropsWithChildren } from "react";
import { useAccordionContext } from "../../hooks/useAccordionContext";

export default function AccordionTitle({
  id,
  className,
  children,
}: PropsWithChildren<{ id: string; className?: string }>) {
  const { toggleItem } = useAccordionContext();

  return (
    <h3 className={className} onClick={() => toggleItem(id)}>
      {children}
    </h3>
  );
}
