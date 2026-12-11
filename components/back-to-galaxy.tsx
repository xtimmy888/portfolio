"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

/**
 * Returns to the galaxy home on the star selector (page 2), not the intro,
 * playing the zoom-out of the current section's star on the way.
 */
export function BackToGalaxy() {
  const router = useRouter();
  const pathname = usePathname();
  const go = () => {
    const section = pathname.split("/")[1];
    try {
      sessionStorage.setItem("galaxyEnter", section ? `back:${section}` : "select");
    } catch {
      /* ignore */
    }
    router.push("/");
  };
  return (
    <button
      onClick={go}
      className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
    >
      <ArrowLeft className="h-4 w-4" />
      back to the galaxy
    </button>
  );
}
