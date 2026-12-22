"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { DeduciaAIChatModal } from "@/components/ai/DeduciaAIChatModal";

export type AIModeOption =
  | "Deducia AI Mode"
  | "Voice OS Architect"
  | "Deep Research"
  | "Quick Answers";

interface DeduciaAIContextValue {
  isOpen: boolean;
  openAIChat: (initialPrompt?: string, mode?: AIModeOption) => void;
  closeAIChat: () => void;
}

const DeduciaAIContext = createContext<DeduciaAIContextValue>({
  isOpen: false,
  openAIChat: () => {},
  closeAIChat: () => {},
});

export function DeduciaAIProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string>("");
  const [promptNonce, setPromptNonce] = useState(0);
  const [activeMode, setActiveMode] = useState<AIModeOption>("Deducia AI Mode");

  const openAIChat = useCallback(
    (initialPrompt?: string, mode?: AIModeOption) => {
      if (mode) setActiveMode(mode);
      if (initialPrompt && initialPrompt.trim()) {
        setQueuedPrompt(initialPrompt.trim());
        setPromptNonce((n) => n + 1);
      }
      setIsOpen(true);
    },
    []
  );

  const closeAIChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <DeduciaAIContext.Provider value={{ isOpen, openAIChat, closeAIChat }}>
      {children}
      <DeduciaAIChatModal
        isOpen={isOpen}
        onClose={closeAIChat}
        queuedPrompt={queuedPrompt}
        promptNonce={promptNonce}
        initialMode={activeMode}
      />
    </DeduciaAIContext.Provider>
  );
}

export function useDeduciaAI() {
  return useContext(DeduciaAIContext);
}
