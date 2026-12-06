/* eslint-disable react-refresh/only-export-components */
import { createContext, use, type PropsWithChildren } from "react";

const AccordionItemContext = createContext<{ id: string }>({ id: "" });

export function useAccordionItemContext() {
  const ctx = use(AccordionItemContext);

  if (!ctx) {
    throw new Error(
      "AccordionItem-related components must be wrapped by AccordionItem",
    );
  }
  return ctx;
}

export default function AccordionItem({
  id,
  className,
  children,
}: PropsWithChildren<{
  id: string;
  className: string;
}>) {
  return (
    <AccordionItemContext.Provider value={{ id }}>
      <li className={className}>{children}</li>
    </AccordionItemContext.Provider>
  );
}
