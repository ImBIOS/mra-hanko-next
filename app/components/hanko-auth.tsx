"use client";

import { Hanko, register } from "@teamhanko/hanko-elements";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function HankoAuth() {
  const router = useRouter();
  const hankoApiUrl = process.env.NEXT_PUBLIC_HANKO_API_URL || "";
  const [hanko, setHanko] = useState<Hanko | undefined>();

  useEffect(() => {
    if (hankoApiUrl) {
      setHanko(new Hanko(hankoApiUrl));
    }
  }, [hankoApiUrl]);

  const redirectAfterLogin = useCallback(() => {
    // Redirect to dashboard after successful login
    router.push("/dashboard");
  }, [router]);

  useEffect(() => {
    if (!hanko) return;

    return hanko.onSessionCreated(() => {
      redirectAfterLogin();
    });
  }, [hanko, redirectAfterLogin]);

  useEffect(() => {
    if (!hankoApiUrl) return;

    register(hankoApiUrl).catch((error) => {
      console.error("Error registering Hanko elements:", error);
    });
  }, [hankoApiUrl]);

  // @ts-expect-error - This is a custom element
  return <hanko-auth />;
}
