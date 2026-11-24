import { useContext } from "react";
import { AccordionCxt } from "../context/AccordionContext";

export const useAccordionContext = () => {
  const ctx = useContext(AccordionCxt);

  if (!ctx) {
    throw new Error(
      "Accordion-related components must be wrapped by Accordion",
    );
  }

  return ctx;
};
