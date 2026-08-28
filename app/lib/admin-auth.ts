import { cookies } from "next/headers";

export const ADMIN_COOKIE = "crystal_clean_admin";

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();

  const adminCookie = cookieStore.get(ADMIN_COOKIE);

  return adminCookie?.value === "authenticated";
}