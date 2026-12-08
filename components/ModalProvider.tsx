// Shared modal context allowing any button to open the Quote or WhatsApp popup.
"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface ModalContextValue {
  quoteOpen: boolean;
  quotePresetCategory: string;
  whatsappOpen: boolean;
  whatsappPresetNeed: string;
  openQuoteModal: (presetCategory?: string) => void;
  closeQuoteModal: () => void;
  openWhatsAppModal: (presetNeed?: string) => void;
  closeWhatsAppModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePresetCategory, setQuotePresetCategory] = useState("Curtains");
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [whatsappPresetNeed, setWhatsappPresetNeed] = useState("Curtains");

  function openQuoteModal(presetCategory = "Curtains") {
    setQuotePresetCategory(presetCategory);
    setWhatsappOpen(false);
    setQuoteOpen(true);
  }

  function closeQuoteModal() {
    setQuoteOpen(false);
  }

  function openWhatsAppModal(presetNeed = "Curtains") {
    setWhatsappPresetNeed(presetNeed);
    setQuoteOpen(false);
    setWhatsappOpen(true);
  }

  function closeWhatsAppModal() {
    setWhatsappOpen(false);
  }

  return (
    <ModalContext.Provider
      value={{
        quoteOpen,
        quotePresetCategory,
        whatsappOpen,
        whatsappPresetNeed,
        openQuoteModal,
        closeQuoteModal,
        openWhatsAppModal,
        closeWhatsAppModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModals must be used inside ModalProvider");
  }
  return ctx;
}
