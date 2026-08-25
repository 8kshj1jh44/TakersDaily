"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { MenuItem } from "@/data/menu";

type ModalName = "discount" | "contact" | "order" | null;

interface SiteContextValue {
  openModal: (name: Exclude<ModalName, null>) => void;
  openOrder: (item: MenuItem) => void;
  closeModal: () => void;
  activeModal: ModalName;
  orderItem: MenuItem | null;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalName>(null);
  const [orderItem, setOrderItem] = useState<MenuItem | null>(null);

  const openModal = useCallback((name: Exclude<ModalName, null>) => {
    setActiveModal(name);
  }, []);

  const openOrder = useCallback((item: MenuItem) => {
    setOrderItem(item);
    setActiveModal("order");
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    setOrderItem(null);
  }, []);

  const value = useMemo(
    () => ({ openModal, openOrder, closeModal, activeModal, orderItem }),
    [openModal, openOrder, closeModal, activeModal, orderItem]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used within a SiteProvider");
  }
  return ctx;
}