import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function useAdmin() {
  const [state, setState] = useState<{ loading: boolean; user: any; isAdmin: boolean }>({
    loading: true, user: null, isAdmin: false,
  });

  useEffect(() => {
    let cancelled = false;
    async function load(user: any) {
      if (!user) { if (!cancelled) setState({ loading: false, user: null, isAdmin: false }); return; }
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (!cancelled) setState({ loading: false, user, isAdmin: !!data });
    }
    supabase.auth.getUser().then(({ data }) => load(data.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      load(session?.user ?? null);
    });
    return () => { cancelled = true; subscription.unsubscribe(); };
  }, []);

  return state;
}