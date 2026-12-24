import { supabaseAdmin } from "@/lib/supabase-admin";

const SESSION_GAP_MS = 30 * 60_000;

export const pagePath = (path: string) => path.split("?")[0] || "/";

export type VisitHistory = {
  /** Pages in this visit, oldest first, including the current one. */
  pages: string[];
  /** The page was opened again straight after itself, such as a refresh. */
  repeat: boolean;
  /** When this visitor was last here before this visit. */
  lastSeen: string | null;
};

type Row = { path: string; created_at: string };

/** Rows are newest first and start with the current page. A 30 minute gap starts a new visit. */
export function readHistory(rows: Row[], currentPath: string): VisitHistory {
  if (!rows.length) return { pages: [pagePath(currentPath)], repeat: false, lastSeen: null };
  let end = 1;
  while (
    end < rows.length &&
    Date.parse(rows[end - 1].created_at) - Date.parse(rows[end].created_at) < SESSION_GAP_MS
  ) {
    end += 1;
  }
  const visit = rows.slice(0, end).map((row) => pagePath(row.path));
  return {
    pages: [...visit].reverse(),
    repeat: visit.length > 1 && visit[0] === visit[1],
    lastSeen: rows[end]?.created_at ?? null,
  };
}

/** Matched on IP and browser together, because many phones share one IP on mobile networks. */
export async function visitHistory(ip: string | null, userAgent: string | null, currentPath: string) {
  if (!ip || !userAgent) return readHistory([], currentPath);
  const { data } = await supabaseAdmin
    .from("site_visits")
    .select("path, created_at")
    .eq("ip", ip)
    .eq("user_agent", userAgent)
    .order("created_at", { ascending: false })
    .limit(40);
  return readHistory(data || [], currentPath);
}
