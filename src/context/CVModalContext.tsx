"use client";

import { createContext, useContext, useMemo, useState } from "react";

type CVModalContextValue = {
  isOpen: boolean;
  openCV: () => void;
  closeCV: () => void;
};

const CVModalContext = createContext<CVModalContextValue | undefined>(undefined);

export function CVModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo(
    () => ({
      isOpen,
      openCV: () => setIsOpen(true),
      closeCV: () => setIsOpen(false),
    }),
    [isOpen]
  );

  return <CVModalContext.Provider value={value}>{children}</CVModalContext.Provider>;
}

export function useCVModal() {
  const ctx = useContext(CVModalContext);
  if (!ctx) {
    throw new Error("useCVModal must be used within a CVModalProvider");
  }
  return ctx;
}
