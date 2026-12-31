"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import ViewContactUs from "./ViewContactUs";
import { openContactModal } from "./openContactModal";

export function ContactButton({ children }: { children: React.ReactNode }) {
  return <button className="action" onClick={openContactModal}>{children} <ArrowUpRight size={18} /></button>;
}

export default function Navbar() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [contact, setContact] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const open = () => { setMenu(false); setContact(true); };
    window.addEventListener("open-contact-modal", open);
    return () => window.removeEventListener("open-contact-modal", open);
  }, []);

  return (
    <>
      <header className="mast" onKeyDown={event => {
        if (menu && event.key === "Escape") { setMenu(false); trigger.current?.focus(); }
      }} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
      }}>
        <div className="wrap bar">
          <Link className="brand" href="/" onClick={() => setMenu(false)}>
            <svg width="35" height="32" viewBox="0 0 35 32" aria-hidden>
              <path fill="currentColor" d="M10 2h10l-5 7h-2l-5 7 5 7h2l5 7H10L0 16Z"/>
              <path fill="var(--signal)" d="M14 9h8l3 4 7-11h-8l-3 5-3-5h-8l10 14-6 7h8l3-4 7 11h-8L14 16l5-7Z"/>
            </svg>
            CoreDigit X
          </Link>
          <button ref={trigger} className="round menu-trigger" aria-label="Toggle navigation" aria-expanded={menu}
            aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
          <nav id="navigation" aria-label="Main" data-open={menu}>
            {["Home", "Projects", "Services", "Process", "About"].map(label => {
              const href = label === "Home" ? "/" : `/${label}`;
              return <Link key={label} href={href} aria-current={path === href ? "page" : undefined}
                onClick={() => setMenu(false)}>{label}</Link>;
            })}
          </nav>
          <div className="tools">
            <button className="round" aria-label="Toggle color theme"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
              <Sun className="hidden dark:block" size={19} /><Moon className="dark:hidden" size={19} />
            </button>
            <ContactButton>Let’s talk</ContactButton>
          </div>
        </div>
      </header>
      <ViewContactUs isOpen={contact} onClose={() => setContact(false)} />
    </>
  );
}
