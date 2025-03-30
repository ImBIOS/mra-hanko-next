### **Project: Multi-Role Authentication with Hanko and Next.js Middleware**

#### **Objective:**

Implement role-based authentication in a Next.js app using **Hanko** for authentication and **Next.js Middleware** to protect routes based on user roles.

---

## **Project Breakdown**

### **1. Setup & Initialization**

- [ ] Create a new Next.js app (`npx create-next-app@latest hanko-rbac`)
- [ ] Install required dependencies:
  ```bash
  npm install @hanko/next
  ```
- [ ] Sign up for **Hanko** and set up an authentication instance
- [ ] Configure the **Hanko API** in `.env.local`:
  ```
  NEXT_PUBLIC_HANKO_API_URL=https://your-hanko-instance.com
  ```
- [ ] Create **Hanko authentication components** (login, register, logout)

---

### **2. User Role Management in Hanko**

- [ ] **Create a role system** by extending Hanko's authentication flow
- [ ] Store user roles in a **database** (e.g., Supabase, Prisma + PostgreSQL, or a JSON object for simplicity)
- [ ] Implement an API route (`/api/user/role`) to retrieve user roles
- [ ] Assign user roles on signup using a server-side function

---

### **3. Implement Middleware for Route Protection**

- [ ] Use **Next.js Middleware** (`middleware.ts`) to:
  - **Verify Hanko authentication** (check session token)
  - **Fetch user role** from the database
  - **Redirect unauthorized users** to `/unauthorized`

Example `middleware.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { getUserRole } from "./lib/auth"; // Function to fetch role from DB

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("hanko"); // Get Hanko session token
  if (!token) return NextResponse.redirect("/login"); // Redirect if not logged in

  const userRole = await getUserRole(token); // Fetch user role from DB

  const protectedRoutes = {
    admin: ["/admin", "/settings"],
    user: ["/dashboard", "/profile"],
  };

  const path = req.nextUrl.pathname;

  if (protectedRoutes.admin.includes(path) && userRole !== "admin") {
    return NextResponse.redirect("/unauthorized"); // Restrict access
  }

  if (protectedRoutes.user.includes(path) && userRole === "guest") {
    return NextResponse.redirect("/unauthorized");
  }

  return NextResponse.next();
}
```

---

### **4. Creating Protected Pages**

- [ ] **Admin Dashboard (`/admin`)**: Only accessible to `admin` users
- [ ] **User Dashboard (`/dashboard`)**: Accessible to `user` and `admin`
- [ ] **Unauthorized Page (`/unauthorized`)**: Displays an error message

Example `pages/admin.tsx`:

```tsx
import { useEffect, useState } from "react";
import { getUserRole } from "@/lib/auth";
import { useRouter } from "next/router";

export default function AdminPage() {
  const [role, setRole] = useState("");
  const router = useRouter();

  useEffect(() => {
    async function checkRole() {
      const role = await getUserRole();
      if (role !== "admin") router.push("/unauthorized");
      setRole(role);
    }
    checkRole();
  }, []);

  if (role !== "admin") return <p>Loading...</p>;

  return <h1>Admin Panel - Welcome, Admin!</h1>;
}
```

---

### **5. Testing & Debugging**

- [ ] Test role-based access by logging in as different users
- [ ] Try accessing **admin-only pages** as a non-admin
- [ ] Ensure that non-authenticated users get redirected to `/login`
- [ ] Verify that unauthorized users see `/unauthorized`

---

### **6. Deployment & Final Checks**

- [ ] Deploy the app on **Vercel or Netlify**
- [ ] Set up **production environment variables**
- [ ] Test authentication in a live environment

---

## **Next Steps** (Optional Features)

- [ ] Implement **Role-Based UI** (show/hide buttons based on user role)
- [ ] Create an **Admin Panel** to manage user roles dynamically
- [ ] Add **email-based role assignment** on signup
- [ ] Use **JWTs or Hanko API** to store user roles instead of a database

---

### **Deliverables**

✅ **Authenticated Next.js App** with **Hanko**
✅ **Middleware-based Role Protection**
✅ **Admin & User Dashboards**
✅ **Unauthorized & Login Handling**
