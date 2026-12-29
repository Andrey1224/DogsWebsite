import Link from 'next/link';
import type { ReactNode } from 'react';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14 space-y-6">
      <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 text-xl font-bold text-white">{children}</h3>;
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#ff6b00]! underline hover:text-white!"
    >
      {children}
    </a>
  );
}

export function InternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-[#ff6b00]! underline hover:text-white!">
      {children}
    </Link>
  );
}
