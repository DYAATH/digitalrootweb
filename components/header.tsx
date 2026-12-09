"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";
import { Mark } from "./mark";

type Theme = "system" | "light" | "dark";
const storageKey = "digitalroot-theme";

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const themeTransition = useRef<number>(null);
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const sync = () => {
      const value = document.documentElement.dataset.theme;
      setTheme(value === "light" || value === "dark" ? value : "system");
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const frame = requestAnimationFrame(sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);
  useEffect(() => () => {
    if (themeTransition.current !== null) window.clearTimeout(themeTransition.current);
    delete document.documentElement.dataset.themeSwitching;
  }, []);

  function changeTheme(value: Theme) {
    if (themeTransition.current !== null) window.clearTimeout(themeTransition.current);
    document.documentElement.dataset.themeSwitching = "";
    themeTransition.current = window.setTimeout(() => {
      delete document.documentElement.dataset.themeSwitching;
    }, 240);
    setTheme(value);
    if (value === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
    try {
      if (value === "system") localStorage.removeItem(storageKey);
      else localStorage.setItem(storageKey, value);
    } catch {
      // El selector sigue funcionando cuando el navegador bloquea el almacenamiento.
    }
  }

  function links() {
    return navigation.map(({ href, label }) => {
      const current = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
      return <Link key={href} href={href} prefetch={false} aria-current={current ? "page" : undefined} onClick={() => {
        if (menu.current?.open) menu.current.open = false;
      }}>{label}</Link>;
    });
  }

  return (
    <header className="site-header">
      <div className="frame header-inner">
        <Link className="wordmark" href="/" prefetch={false} aria-label="DigitalRoot, inicio"><Mark /> DigitalRoot</Link>
        <nav className="desktop-nav" aria-label="Principal">{links()}</nav>
        <div className="header-controls">
          <label className="theme-control">
            <span className="sr-only">Tema</span>
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="3.6" stroke="currentColor" strokeWidth="1.35" /><path d="M10 1v3m0 12v3M1 10h3m12 0h3M3.7 3.7 6 6m8 8 2.3 2.3M16.3 3.7 14 6m-8 8-2.3 2.3" stroke="currentColor" strokeWidth="1.3" /></svg>
            <select value={theme} onChange={(event) => changeTheme(event.target.value as Theme)}>
              <option value="system">Sistema</option>
              <option value="light">Claro</option>
              <option value="dark">Oscuro</option>
            </select>
          </label>
          <details ref={menu} className="mobile-menu" onKeyDown={(event) => {
            if (event.key === "Escape" && menu.current?.open) {
              menu.current.open = false;
              trigger.current?.focus();
            }
          }}>
            <summary ref={trigger}>
              Menú
              <svg viewBox="0 0 20 20" width="19" height="19" fill="none" aria-hidden="true"><path d="M2 5.5h16m-16 4.5h16m-16 4.5h16" stroke="currentColor" strokeWidth="1.4" /></svg>
            </summary>
            <nav aria-label="Principal móvil">{links()}</nav>
          </details>
        </div>
      </div>
    </header>
  );
}
