import { createContext, useState, type PropsWithChildren } from "react";

interface AccordionContextValue {
  openItemId: string | null;
  toggleItem: (id: string) => void;
}
// eslint-disable-next-line react-refresh/only-export-components
export const AccordionCxt = createContext<AccordionContextValue>({
  openItemId: null,
  toggleItem: () => {},
});

export function AccordionContext({ children }: PropsWithChildren) {
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  function toggleItem(id: string) {
    setOpenItemId((prevId) => (prevId === id ? null : id));
  }

  const contextValue: AccordionContextValue = {
    openItemId,
    toggleItem,
  };
  return (
    <AccordionCxt.Provider value={contextValue}>
      {children}
    </AccordionCxt.Provider>
  );
}
