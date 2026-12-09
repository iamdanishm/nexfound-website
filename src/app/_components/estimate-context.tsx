"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { calculateScopeEstimate, type SoftwareType, type LoginAccess, type PaymentType, type ProjectStage } from "@/lib/scope-pricing";

function useSelections() {
  const [softwareType, setSoftwareType] = useState<SoftwareType | null>(null);
  const [loginAccess, setLoginAccess] = useState<LoginAccess | null>(null);
  const [payments, setPayments] = useState<PaymentType | null>(null);
  const [stage, setStage] = useState<ProjectStage | null>(null);
  const inputs = softwareType && loginAccess && payments && stage
    ? { softwareType, loginAccess, payments, stage }
    : null;
  const estimate = inputs && calculateScopeEstimate(inputs);
  return { softwareType, setSoftwareType, loginAccess, setLoginAccess, payments, setPayments, stage, setStage, estimate };
}

const EstimateContext = createContext<ReturnType<typeof useSelections> | null>(null);

export function EstimateProvider({ children }: { children: ReactNode }) {
  const selections = useSelections();
  return <EstimateContext.Provider value={selections}>{children}</EstimateContext.Provider>;
}

export function useEstimate() {
  const value = useContext(EstimateContext);
  if (!value) throw new Error("An estimate provider is required");
  return value;
}
