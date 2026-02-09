"use client";

import React from "react";

type VeilCtx = { veil: boolean; toggle: () => void };

const Ctx = React.createContext<VeilCtx | null>(null);

export function VeilProvider({ children }: { children: React.ReactNode }) {
  const [veil, setVeil] = React.useState(false);

  React.useEffect(() => {
    const saved = localStorage.getItem("vm-veil");
    if (saved) setVeil(saved === "1");
  }, []);

  React.useEffect(() => {
    localStorage.setItem("vm-veil", veil ? "1" : "0");
    document.documentElement.dataset.veil = veil ? "on" : "off";
  }, [veil]);

  return (
    <Ctx.Provider value={{ veil, toggle: () => setVeil((v) => !v) }}>
      {children}
    </Ctx.Provider>
  );
}

export function useVeil() {
  const v = React.useContext(Ctx);
  if (!v) throw new Error("useVeil must be used within VeilProvider");
  return v;
}
