'use client';

import { useEffect, useState } from 'react';

type Lang = 'en' | 'de' | 'fr';
const LANGS: { code: Lang; label: string; title: string }[] = [
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'de', label: 'DE', title: 'Deutsch' },
  { code: 'fr', label: 'FR', title: 'Français' },
];

declare global {
  interface Window {
    google?: any;
    catsTranslateInit?: () => void;
  }
}

function readLang(): Lang {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/(de|fr)/);
  return (m ? m[1] : 'en') as Lang;
}

function writeCookie(value: string, expire = false) {
  const exp = expire ? '; expires=Thu, 01 Jan 1970 00:00:00 GMT' : '';
  const host = window.location.hostname;
  document.cookie = `googtrans=${value}; path=/${exp}`;
  if (host.endsWith('catssafaris.com')) {
    document.cookie = `googtrans=${value}; path=/; domain=.catssafaris.com${exp}`;
  }
}

/* Prevent React errors when the translator rewrites text nodes */
function patchDom() {
  const w = window as any;
  if (w.__catsDomPatched) return;
  w.__catsDomPatched = true;
  const origRemove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return origRemove.call(this, child) as T;
  };
  const origInsert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return origInsert.call(this, node, ref) as T;
  };
}

function loadTranslator() {
  if (document.getElementById('google-translate-script')) return;
  patchDom();
  if (!document.getElementById('google_translate_element')) {
    const holder = document.createElement('div');
    holder.id = 'google_translate_element';
    holder.style.display = 'none';
    document.body.appendChild(holder);
  }
  window.catsTranslateInit = () => {
    // eslint-disable-next-line no-new
    new window.google.translate.TranslateElement(
      { pageLanguage: 'en', includedLanguages: 'en,de,fr', autoDisplay: false },
      'google_translate_element'
    );
  };
  const s = document.createElement('script');
  s.id = 'google-translate-script';
  s.src = 'https://translate.google.com/translate_a/element.js?cb=catsTranslateInit';
  s.async = true;
  document.body.appendChild(s);
}

export default function LanguageSwitcher({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const current = readLang();
    setLang(current);
    if (current !== 'en') loadTranslator();
  }, []);

  const choose = (code: Lang) => {
    if (code === lang) return;
    if (code === 'en') {
      writeCookie('', true);
    } else {
      writeCookie(`/en/${code}`);
    }
    window.location.reload();
  };

  const base = variant === 'dark' ? '#ffffffAA' : '#2d3530';
  return (
    <div className="notranslate flex items-center gap-1" translate="no" role="group" aria-label="Choose language">
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke={base} strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => choose(l.code)}
          title={l.title}
          aria-pressed={lang === l.code}
          className="px-1.5 py-0.5 rounded text-[11px] font-bold tracking-wider transition-colors"
          style={
            lang === l.code
              ? { background: '#856d3c', color: '#fff' }
              : { background: 'transparent', color: base }
          }
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
