import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

 function middleware(req) {
  const { pathname } = req.nextUrl;

  // Allow public routes
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/public")
  ) {
    return NextResponse.next();
  }

  // Get token from cookies
  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET); // must be a string
    return NextResponse.next();
  } catch (err) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

// Protect only these routes
export const config = {
  matcher: ["/dashboard/:path*", "/createposts/:path*", "/userprofile/:path*"],
};
export default middleware