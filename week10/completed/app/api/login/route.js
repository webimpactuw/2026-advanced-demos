import { NextResponse } from "next/server";
import { findUser } from "@/lib/auth";

// POST /api/login  (the login form sends username + password here)
export async function POST(request) {
  const form = await request.formData();
  const user = findUser(form.get("username"), form.get("password"));

  // wrong username or password → back to the login page with an error
  if (!user) {
    return NextResponse.redirect(new URL("/login?error=1", request.url), 303);
  }

  // right → remember who they are in a cookie, then go home
  const response = NextResponse.redirect(new URL("/", request.url), 303);
  response.cookies.set("user", user.username, { httpOnly: true });
  return response;
}
