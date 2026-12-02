import { cookies } from "next/headers";
import { getUsers } from "./users";

// Returns the user if the username + password match, otherwise undefined
export function findUser(username, password) {
  return getUsers().find(
    (user) => user.username === username && user.password === password
  );
}

// Reads the "user" cookie and returns whoever is logged in (or null)
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const username = cookieStore.get("user")?.value;
  if (!username) return null;

  return getUsers().find((user) => user.username === username) || null;
}
