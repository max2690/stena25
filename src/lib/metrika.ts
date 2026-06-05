declare global {
  interface Window {
    ym?: (
      id: number,
      method: string,
      target: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

export function reachGoal(goal: string) {
  const id = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
  if (!id || typeof window === "undefined" || !window.ym) return;
  window.ym(Number(id), "reachGoal", goal);
}
