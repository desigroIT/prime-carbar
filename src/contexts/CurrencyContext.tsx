"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

type Currency = "USD" | "EUR" | "LKR";

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  convertPrice: (priceUSD: number) => { amount: number; symbol: string };
}

const exchangeRates: Record<Currency, { rate: number; symbol: string }> = {
  USD: { rate: 1, symbol: "$" },
  EUR: { rate: 0.92, symbol: "€" },
  LKR: { rate: 320, symbol: "Rs" },
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD");

  const setCurrency = useCallback((curr: Currency) => {
    setCurrencyState(curr);
    if (typeof window !== "undefined") {
      localStorage.setItem("preferred-currency", curr);
    }
  }, []);

  const convertPrice = useCallback(
    (priceUSD: number) => {
      const { rate, symbol } = exchangeRates[currency];
      return {
        amount: Math.round(priceUSD * rate),
        symbol,
      };
    },
    [currency]
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return context;
}
