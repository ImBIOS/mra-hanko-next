import { Hanko } from "@teamhanko/hanko-elements";

// User role types
export type UserRole = "admin" | "user" | "guest";

// Function to get user role from our API
export async function getUserRole(): Promise<UserRole> {
  try {
    // Make a request to our API endpoint
    const response = await fetch("/api/user/role", {
      method: "GET",
      credentials: "include", // Include cookies in the request
    });

    if (!response.ok) {
      console.error("Failed to fetch user role:", response.statusText);
      return "guest";
    }

    const data = await response.json();
    return data.role as UserRole;
  } catch (error) {
    console.error("Error fetching user role:", error);
    return "guest";
  }
}

// Function to check if user is authenticated
export async function isAuthenticated(): Promise<boolean> {
  try {
    const hankoApiUrl = process.env.NEXT_PUBLIC_HANKO_API_URL;
    if (!hankoApiUrl) return false;

    // Look for the Hanko cookie (session token)
    const cookies = document.cookie.split(";");
    const hankoSessionCookie = cookies.find((cookie) =>
      cookie.trim().startsWith("hanko=")
    );

    if (!hankoSessionCookie) {
      return false;
    }

    // If we have a token, verify it by trying to get the current user
    const hanko = new Hanko(hankoApiUrl);
    try {
      await hanko.user.getCurrent();
      return true;
    } catch {
      return false;
    }
  } catch (error) {
    console.error("Error checking authentication:", error);
    return false;
  }
}

// Function to get current user details
export async function getCurrentUser() {
  try {
    const hankoApiUrl = process.env.NEXT_PUBLIC_HANKO_API_URL;
    if (!hankoApiUrl) return null;

    const hanko = new Hanko(hankoApiUrl);
    return await hanko.user.getCurrent();
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}
