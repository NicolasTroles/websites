'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navLinks, site } from '@/config/site.config';
import { Brand } from './Brand';

/** Transparent over the street, solid navy once the page reaches the white sections. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const track = document.getElementById('inicio');
    if (!track) return;
    // The strip under the header: solid as soon as the track leaves it.
    const observer = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
      rootMargin: '-80px 0px 0px 0px',
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${solid || open ? 'bg-navy' : ''}`}
    >
      <div className="shell flex h-20 items-center justify-between gap-6">
        <a href="#inicio" aria-label={`${site.brandFull}, início`} onClick={() => setOpen(false)}>
          <Brand />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-line py-2.5">
              {link.label}
            </a>
          ))}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 grid h-12 w-12 cursor-pointer place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="menu" aria-label="Menu" hidden={!open} className="shell pb-6 lg:hidden">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="block border-t border-white/20 py-4 text-xl font-semibold"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
