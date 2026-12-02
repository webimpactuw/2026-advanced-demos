import { NextResponse } from "next/server";

// POST /api/logout → forget the cookie, go back to the login page
export async function POST(request) {
  const response = NextResponse.redirect(new URL("/login", request.url), 303);
  response.cookies.delete("user");
  return response;
}
