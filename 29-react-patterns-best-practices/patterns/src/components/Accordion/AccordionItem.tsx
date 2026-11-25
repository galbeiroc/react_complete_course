import type { PropsWithChildren } from "react";

export default function AccordionItem({
  className,
  children,
}: PropsWithChildren<{
  className: string;
}>) {
  return <li className={className}>{children}</li>;
}
