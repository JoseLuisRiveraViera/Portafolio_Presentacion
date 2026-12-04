"use client";

import { createContext, useContext, useEffect, useTransition, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ThemeProvider, useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown, Languages, Moon, Sun } from "lucide-react";
import { isLocale, localeCookie, type Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";

const LocaleContext = createContext<Locale>("es");

export function SitePreferencesProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);

  return (
    <LocaleContext.Provider value={locale}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange storageKey="jlrv-theme">
        {children}
      </ThemeProvider>
    </LocaleContext.Provider>
  );
}

export function useSiteLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: messages[locale] };
}

export function SitePreferences() {
  const { locale, t } = useSiteLocale();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  // The mobile browser bar follows the chosen theme.
  useEffect(() => {
    if (!resolvedTheme) return;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolvedTheme === "dark" ? "#171517" : "#fafafa");
  }, [resolvedTheme]);

  function changeLanguage(value: string) {
    if (!isLocale(value) || value === locale) return;
    document.cookie = `${localeCookie}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    startTransition(() => router.refresh());
  }

  // The new theme spreads as a circle from the toggle when the browser supports view transitions.
  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof document.startViewTransition !== "function" || reduceMotion) {
      setTheme(next);
      return;
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(() => {
      root.classList.remove("light", "dark");
      root.classList.add(next);
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  }

  return (
    <div className="site-preferences" role="group" aria-label={t.preferences.label}>
      <Select.Root value={locale} onValueChange={changeLanguage} disabled={pending}>
        <Select.Trigger className="language-control" aria-label={t.preferences.language} aria-busy={pending}>
          <Languages size={16} aria-hidden="true" />
          <Select.Value>{locale === "es" ? "Español" : "English"}</Select.Value>
          <Select.Icon asChild>
            <ChevronDown size={13} className="language-chevron" aria-hidden="true" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="language-menu" position="popper" align="end" sideOffset={8} collisionPadding={16}>
            <Select.Viewport>
              <Select.Item className="language-option" value="es" lang="es">
                <Select.ItemText>Español</Select.ItemText>
                <Select.ItemIndicator><Check size={16} aria-hidden="true" /></Select.ItemIndicator>
              </Select.Item>
              <Select.Item className="language-option" value="en" lang="en">
                <Select.ItemText>English</Select.ItemText>
                <Select.ItemIndicator><Check size={16} aria-hidden="true" /></Select.ItemIndicator>
              </Select.Item>
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
      <button type="button" className="theme-toggle" onClick={toggleTheme}>
        <Moon size={18} className="theme-when-light" aria-hidden="true" />
        <Sun size={18} className="theme-when-dark" aria-hidden="true" />
        <span className="sr-only theme-when-light">{t.preferences.dark}</span>
        <span className="sr-only theme-when-dark">{t.preferences.light}</span>
      </button>
      <span className="sr-only" role="status">{pending ? t.preferences.updating : ""}</span>
    </div>
  );
}
