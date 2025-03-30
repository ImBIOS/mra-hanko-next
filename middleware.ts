import * as jose from "jose";
import { NextRequest, NextResponse } from "next/server";

// Function to mock user role retrieval (this would be a DB call in a real app)
async function getUserRole(userId: string): Promise<string> {
  // In a real application, you would fetch the user role from a database
  // For this example, we'll use a simple mapping
  const userRoles: Record<string, string> = {
    // You'd replace these IDs with actual user IDs after testing
    "user-id-1": "admin",
    "user-id-2": "user",
    // Default role for new users
    default: "user",
  };

  return userRoles[userId] || userRoles.default;
}

export async function middleware(req: NextRequest) {
  // Get Hanko session cookie
  const hankoJwt = req.cookies.get("hanko")?.value;

  // If no session token, redirect to login
  if (!hankoJwt) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    // Verify and decode the JWT to get the user ID
    const jwtPayload = jose.decodeJwt(hankoJwt);
    const userId = jwtPayload.sub as string;

    // Get user role
    const userRole = await getUserRole(userId);

    // Define protected routes by role
    const protectedRoutes = {
      admin: ["/admin", "/settings"],
      user: ["/dashboard", "/profile"],
    };

    const path = req.nextUrl.pathname;

    // Admin route check
    if (protectedRoutes.admin.includes(path) && userRole !== "admin") {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }

    // User route check (allowing admin access to user routes)
    if (
      protectedRoutes.user.includes(path) &&
      userRole !== "user" &&
      userRole !== "admin"
    ) {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }

    return NextResponse.next();
  } catch (error) {
    // Invalid token, redirect to login
    console.error("Invalid or expired token", error);
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/profile/:path*",
    "/settings/:path*",
  ],
};
