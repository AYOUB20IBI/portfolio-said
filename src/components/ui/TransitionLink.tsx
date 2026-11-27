"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useApp } from "@/components/providers/AppProvider";

type Props = ComponentProps<typeof Link> & { href: string };

/** Internal link that plays the curtain transition (and smooth scrolls hash links). */
export function TransitionLink({ href, onClick, ...rest }: Props) {
  const { navigate } = useApp();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return <Link href={href} onClick={handle} scroll={false} {...rest} />;
}
