"use client";

import { Hanko, register } from "@teamhanko/hanko-elements";
import { useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";

export default function HankoProfile() {
  const router = useRouter();
  const hankoApiUrl = process.env.NEXT_PUBLIC_HANKO_API_URL || "";

  const logout = useCallback(() => {
    router.push("/login");
  }, [router]);

  useEffect(() => {
    if (!hankoApiUrl) return;

    const hanko = new Hanko(hankoApiUrl);

    // Listen for logout event
    const unsubscribe = hanko.onSessionExpired(() => {
      logout();
    });

    // Register Hanko elements
    register(hankoApiUrl).catch((error) => {
      console.error("Error registering Hanko elements:", error);
    });

    return () => {
      unsubscribe();
    };
  }, [hankoApiUrl, logout]);

  // @ts-expect-error - This is a custom element
  return <hanko-profile />;
}
