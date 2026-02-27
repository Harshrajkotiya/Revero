"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface ActivationContextType {
  isActivated: boolean;
  activate: () => void;
}

const ActivationContext = createContext<ActivationContextType | undefined>(
  undefined,
);

export function ActivationProvider({ children }: { children: ReactNode }) {
  const [isActivated, setIsActivated] = useState(false);

  const activate = () => {
    setIsActivated(true);
  };

  return (
    <ActivationContext.Provider value={{ isActivated, activate }}>
      {children}
    </ActivationContext.Provider>
  );
}

export function useActivation() {
  const context = useContext(ActivationContext);
  if (context === undefined) {
    throw new Error("useActivation must be used within an ActivationProvider");
  }
  return context;
}
