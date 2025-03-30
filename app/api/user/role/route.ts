import * as jose from "jose";
import { NextRequest, NextResponse } from "next/server";

// Mock database of user roles - in a real app, this would be a database query
const userRoles: Record<string, string> = {
  "user-id-1": "admin",
  "user-id-2": "user",
  // Default role for new users
  default: "user",
};

export async function GET(req: NextRequest) {
  try {
    // Get Hanko session token from cookie
    const hankoJwt = req.cookies.get("hanko")?.value;

    if (!hankoJwt) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Decode the JWT to get the user ID
    const jwtPayload = jose.decodeJwt(hankoJwt);
    const userId = jwtPayload.sub as string;

    if (!userId) {
      return NextResponse.json(
        { error: "Invalid authentication token" },
        { status: 401 }
      );
    }

    // Get user role (with fallback to default)
    const role = userRoles[userId] || userRoles.default;

    // Return the user's role
    return NextResponse.json({ userId, role });
  } catch (error) {
    console.error("Error retrieving user role:", error);
    return NextResponse.json(
      { error: "Failed to retrieve user role" },
      { status: 500 }
    );
  }
}
