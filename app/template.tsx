"use client";

import { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    // Bu div her sayfa geçişinde yeniden oluşur ve animasyonu başlatır
    <div className="page-transition">
      {children}
    </div>
  );
}