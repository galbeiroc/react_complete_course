import type { PropsWithChildren } from "react";

interface IAccordionProps {
  className: string;
}

export default function Accordion({
  className,
  children,
}: PropsWithChildren<IAccordionProps>) {
  return <ul className={className}>{children}</ul>;
}
