"use client";

import { usePathname } from "next/navigation";

/** Shows its children only on pages under one of these paths, so a layout can
 *  give browsing pages a footer without giving one to checkout or a console. */
export function ShowOn({ prefixes, children }: { prefixes: string[]; children: React.ReactNode }) {
  const pathname = usePathname();
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`)) ? children : null;
}
