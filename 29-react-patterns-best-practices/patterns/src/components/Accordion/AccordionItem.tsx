import type { PropsWithChildren } from "react";

type IAccordionItemProps = {
  className: string;
  title: string;
};

export default function AccordionItem({
  className,
  title,
  children,
}: PropsWithChildren<IAccordionItemProps>) {
  return (
    <li className={className}>
      <h3>{title}</h3>
      <div>{children}</div>
    </li>
  );
}
