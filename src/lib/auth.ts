import { cookies } from "next/headers";
import { ownerPassword } from "@/lib/owner-password";

export const OWNER_COOKIE = "dasara_owner";

export function contactEmails() {
  const fromEnv = process.env.CONTACT_EMAIL;
  if (fromEnv) {
    return fromEnv
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return ["info.utsav@dasaradevelopers.com"];
}

export async function isOwnerAuthed() {
  const jar = await cookies();
  const password = ownerPassword();
  return password !== null && jar.get(OWNER_COOKIE)?.value === password;
}
