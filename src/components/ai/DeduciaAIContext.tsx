"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { DeduciaAIChatModal } from "@/components/ai/DeduciaAIChatModal";
import { SidewaysInfoDrawer, type DrawerTab } from "@/components/layout/SidewaysInfoDrawer";

export type AIModeOption =
  | "General AI"
  | "Infrastructure Architect"
  | "Code & SaaS"
  | "Deep Answers";

interface DeduciaAIContextValue {
  isOpen: boolean;
  openAIChat: (initialPrompt?: string, mode?: AIModeOption) => void;
  closeAIChat: () => void;
  openSidewaysDrawer: (tab: DrawerTab) => void;
  closeSidewaysDrawer: () => void;
}

const DeduciaAIContext = createContext<DeduciaAIContextValue>({
  isOpen: false,
  openAIChat: () => {},
  closeAIChat: () => {},
  openSidewaysDrawer: () => {},
  closeSidewaysDrawer: () => {},
});

export function DeduciaAIProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState("");
  const [promptNonce, setPromptNonce] = useState(0);
  const [activeMode, setActiveMode] = useState<AIModeOption>("General AI");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>("products");

  const openAIChat = useCallback((initialPrompt?: string, mode?: AIModeOption) => {
    if (mode) setActiveMode(mode);
    if (initialPrompt && initialPrompt.trim()) {
      setQueuedPrompt(initialPrompt.trim());
      setPromptNonce((n) => n + 1);
    }
    setIsOpen(true);
  }, []);

  const closeAIChat = useCallback(() => setIsOpen(false), []);

  const openSidewaysDrawer = useCallback((tab: DrawerTab) => {
    setDrawerTab(tab);
    setDrawerOpen(true);
  }, []);

  const closeSidewaysDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <DeduciaAIContext.Provider
      value={{
        isOpen,
        openAIChat,
        closeAIChat,
        openSidewaysDrawer,
        closeSidewaysDrawer,
      }}
    >
      {children}
      <DeduciaAIChatModal
        isOpen={isOpen}
        onClose={closeAIChat}
        queuedPrompt={queuedPrompt}
        promptNonce={promptNonce}
        initialMode={activeMode}
      />
      <SidewaysInfoDrawer
        isOpen={drawerOpen}
        initialTab={drawerTab}
        onClose={closeSidewaysDrawer}
      />
    </DeduciaAIContext.Provider>
  );
}

export function useDeduciaAI() {
  return useContext(DeduciaAIContext);
}
