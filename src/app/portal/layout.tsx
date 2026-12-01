import type { ReactNode } from "react";
import { requireClient } from "@/lib/auth";
import { loadPortalState } from "@/lib/data/load";
import { StoreProvider } from "@/lib/store/store-provider";
import { PortalShell } from "@/components/portal/shell";

export const instant = false;

export default async function PortalLayout({ children }: { children: ReactNode }) {
  const session = await requireClient();
  const state = await loadPortalState(session.clientId);

  return (
    <StoreProvider mode="server" initialState={state} initialSession={session}>
      <PortalShell>{children}</PortalShell>
    </StoreProvider>
  );
}
