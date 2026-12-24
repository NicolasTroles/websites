'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navLinks, requestPath, site } from '@/config/site.config';
import { Brand } from './Brand';

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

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
    <header className="bg-wall/95 fixed inset-x-0 top-0 z-50 backdrop-blur-md">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.brand}, página inicial`} onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-7 whitespace-nowrap xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-gold py-2 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link href={requestPath} className="btn btn-gold min-h-11 px-5">
            Solicitar consulta
          </Link>
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 grid h-12 w-12 place-items-center xl:hidden"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="menu"
        aria-label="Menu"
        hidden={!open}
        className="bg-wall border-paper/20 shell border-t pt-2 pb-6 xl:hidden"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="font-display border-paper/15 block border-b py-4 text-2xl"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href={requestPath}
          onClick={() => setOpen(false)}
          className="btn btn-gold mt-6 w-full"
        >
          Solicitar consulta
        </Link>
      </nav>
    </header>
  );
}
