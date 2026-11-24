import type { PropsWithChildren } from "react";
import { useAccordionContext } from "../../hooks/useAccordionContext";

type IAccordionItemProps = {
  id: string;
  className: string;
  title: string;
};

export default function AccordionItem({
  id,
  className,
  title,
  children,
}: PropsWithChildren<IAccordionItemProps>) {
  const { openItemId, toggleItem } = useAccordionContext();

  const isOpen = openItemId === id;

  return (
    <li className={className}>
      <h3 onClick={() => toggleItem(id)}>{title}</h3>
      <div className={isOpen ? "accordion-item-content open" : "accordion-item-content"}>{children}</div>
    </li>
  );
}
