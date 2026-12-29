"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { stripLocalePrefix } from "@/lib/i18n/config";

/**
 * A nav link that marks itself as the current page for screen readers.
 *
 * Paths are compared without the locale prefix. During prerendering
 * usePathname() returns the internal path (/he/work); in a production browser
 * it returns the visible one (/work). Stripping the prefix makes both render
 * the same, so there is no hydration mismatch.
 */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const isCurrent = stripLocalePrefix(usePathname()) === stripLocalePrefix(href);

  return (
    <Link href={href} aria-current={isCurrent ? "page" : undefined}>
      {children}
    </Link>
  );
}
