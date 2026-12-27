"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Search, Sun, Menu, X } from "lucide-react";
import { nav } from "@/data/site";
import { CommandPalette } from "./CommandPalette";

const themeListeners = new Set<() => void>();
const subscribeTheme = (cb: () => void) => { themeListeners.add(cb); return () => { themeListeners.delete(cb); }; };
const readTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function Header() {
  const path = usePathname();
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "dark");
  const [palOpen, setPalOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    themeListeners.forEach((l) => l());
    try { localStorage.setItem("theme", next); } catch {}
  };

  return (
    <>
      <Link href="/contact#book" className="block bg-lime px-4 py-2.5 text-center text-sm font-semibold text-lime-ink no-underline">
        Free 15-minute discovery call with Ojas · Book a slot →
      </Link>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-6 py-4" aria-label="Main">
          <Link href="/" className="font-display text-2xl font-bold text-ink no-underline">
            Feat<span className="text-accent">Stacks</span>
          </Link>
          <div className="hidden items-center gap-6 text-[15px] font-medium lg:flex">
            {nav.map((n) => {
              const active = path === n.href;
              return (
                <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined} onClick={() => setMenu(false)} className={active ? "border-b-2 border-accent pb-1 text-ink no-underline" : "text-soft no-underline hover:text-ink"}>
                  {n.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPalOpen(true)} className="hidden min-h-10 items-center gap-2 rounded-[10px] border border-line2 px-3 text-sm text-muted md:inline-flex" aria-label="Search the site">
              <Search size={15} aria-hidden /> Search <kbd className="rounded-md border border-line2 px-1.5 text-xs">Ctrl K</kbd>
            </button>
            <button type="button" onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-[10px] border border-line2 text-text" aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
              {theme === "dark" ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
            </button>
            <Link href="/contact" className="hidden min-h-10 items-center rounded-[10px] bg-invert px-5 font-semibold text-invert-ink no-underline sm:inline-flex">
              Start a project
            </Link>
            <button type="button" onClick={() => setMenu((m) => !m)} className="grid h-10 w-10 place-items-center rounded-[10px] border border-line2 text-text lg:hidden" aria-label="Open menu" aria-expanded={menu}>
              {menu ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </nav>
        {menu && (
          <div className="border-t border-line px-6 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="rounded-lg px-3 py-3 text-text no-underline hover:bg-surface">{n.label}</Link>
              ))}
              <Link href="/contact" onClick={() => setMenu(false)} className="mt-2 rounded-xl bg-brand px-4 py-3 text-center font-semibold text-brand-ink no-underline">Start a project</Link>
            </div>
          </div>
        )}
      </header>
      {palOpen && <CommandPalette onClose={() => setPalOpen(false)} />}
    </>
  );
}
