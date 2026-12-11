import { supabase } from "@/lib/supabase";

// Wrapper to bypass strict auto-generated types while keeping the client functional
export function fromTable(table: string) {
  return (supabase as any).from(table);
}

export function rpcFunction(functionName: string, params?: Record<string, any>) {
  return (supabase as any).rpc(functionName, params);
}
