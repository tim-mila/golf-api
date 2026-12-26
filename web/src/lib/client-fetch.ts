"use client";

export type FetchOptions = {
  request: () => Promise<Response>;
  returnTo?: string;
};

export async function fetchWithAuth<T>(options: FetchOptions): Promise<T> {
  const res = await options.request();
  if (!res.ok) {
    if (res.status === 401) {
      window.location.assign(
        `/auth/login?returnTo=${encodeURIComponent(options.returnTo || "/dashboard")}`,
      );
    }
    throw new Error("Failed to fetch");
  }
  return res.json();
}
