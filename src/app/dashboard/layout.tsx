import type { ReactNode } from "react";
import { requireStaff } from "@/lib/auth";
import { loadStaffState } from "@/lib/data/load";
import { StoreProvider } from "@/lib/store/store-provider";

// Auth resolves per-request; opt this segment out of instant navigation so the
// layout may read cookies() without a Suspense boundary (Next 16 cacheComponents).
export const instant = false;

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await requireStaff();
  const state = await loadStaffState();

  return (
    <StoreProvider mode="server" initialState={state} initialSession={session}>
      {children}
    </StoreProvider>
  );
}
