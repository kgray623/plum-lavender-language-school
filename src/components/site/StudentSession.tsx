import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
const StudentContext = createContext({ signedIn: false, ready: false });
export function useStudentSession() { return useContext(StudentContext); }
export function StudentSession({ children }: { children: ReactNode }) {
  const [session, setSession] = useState({ signedIn: false, ready: false });
  const queryClient = useQueryClient();
  const router = useRouter();
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => setSession({ signedIn: Boolean(data.session), ready: true }));
    const { data } = supabase.auth.onAuthStateChange((event, current) => {
      if (!["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) return;
      setSession({ signedIn: Boolean(current), ready: true });
      void router.invalidate();
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, router]);
  return <StudentContext.Provider value={session}>{children}</StudentContext.Provider>;
}