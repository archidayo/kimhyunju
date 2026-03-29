import React, { createContext, useContext, useState, useEffect } from "react";
import { AppState, SiteContent, SiteTheme } from "../types";
import { INITIAL_STATE } from "../constants";

interface SiteContextType {
  state: AppState;
  updateTheme: (theme: Partial<SiteTheme>) => void;
  updateContent: (content: Partial<SiteContent>) => void;
  resetToDefault: () => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem("site_state");
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem("site_state", JSON.stringify(state));
  }, [state]);

  const updateTheme = (theme: Partial<SiteTheme>) => {
    setState((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...theme },
    }));
  };

  const updateContent = (content: Partial<SiteContent>) => {
    setState((prev) => ({
      ...prev,
      content: { ...prev.content, ...content },
    }));
  };

  const resetToDefault = () => {
    setState(INITIAL_STATE);
  };

  return (
    <SiteContext.Provider value={{ state, updateTheme, updateContent, resetToDefault }}>
      <div style={{
        backgroundColor: state.theme.backgroundColor,
        color: state.theme.textColor,
        fontFamily: state.theme.fontFamily,
        minHeight: "100vh"
      }}>
        {children}
      </div>
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within a SiteProvider");
  return context;
};
