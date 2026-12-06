'use client';

import { useEffect, useState } from 'react';

type Lang = string;
const LANGS: { code: string; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch (German)' },
  { code: 'fr', label: 'Français (French)' },
  { code: 'es', label: 'Español (Spanish)' },
  { code: 'it', label: 'Italiano (Italian)' },
  { code: 'nl', label: 'Nederlands (Dutch)' },
  { code: 'pt', label: 'Português (Portuguese)' },
  { code: 'zh-CN', label: '简体中文 (Chinese Simplified)' },
  { code: 'zh-TW', label: '繁體中文 (Chinese Traditional)' },
  { code: 'ja', label: '日本語 (Japanese)' },
  { code: 'ko', label: '한국어 (Korean)' },
  { code: 'ar', label: 'العربية (Arabic)' },
  { code: 'ru', label: 'Русский (Russian)' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'sw', label: 'Kiswahili (Swahili)' },
  { code: 'pl', label: 'Polski (Polish)' },
  { code: 'sv', label: 'Svenska (Swedish)' },
  { code: 'no', label: 'Norsk (Norwegian)' },
  { code: 'da', label: 'Dansk (Danish)' },
  { code: 'fi', label: 'Suomi (Finnish)' },
  { code: 'tr', label: 'Türkçe (Turkish)' },
  { code: 'iw', label: 'עברית (Hebrew)' },
  { code: 'af', label: 'Afrikaans' },
  { code: 'sq', label: 'Shqip (Albanian)' },
  { code: 'am', label: 'አማርኛ (Amharic)' },
  { code: 'hy', label: 'Հայերեն (Armenian)' },
  { code: 'as', label: 'Assamese' },
  { code: 'ay', label: 'Aymara' },
  { code: 'az', label: 'Azərbaycan (Azerbaijani)' },
  { code: 'bm', label: 'Bambara' },
  { code: 'eu', label: 'Euskara (Basque)' },
  { code: 'be', label: 'Беларуская (Belarusian)' },
  { code: 'bn', label: 'বাংলা (Bengali)' },
  { code: 'bho', label: 'Bhojpuri' },
  { code: 'bs', label: 'Bosanski (Bosnian)' },
  { code: 'bg', label: 'Български (Bulgarian)' },
  { code: 'ca', label: 'Català (Catalan)' },
  { code: 'ceb', label: 'Cebuano' },
  { code: 'ny', label: 'Chichewa' },
  { code: 'co', label: 'Corsu (Corsican)' },
  { code: 'hr', label: 'Hrvatski (Croatian)' },
  { code: 'cs', label: 'Čeština (Czech)' },
  { code: 'dv', label: 'Dhivehi' },
  { code: 'doi', label: 'Dogri' },
  { code: 'eo', label: 'Esperanto' },
  { code: 'et', label: 'Eesti (Estonian)' },
  { code: 'ee', label: 'Ewe' },
  { code: 'tl', label: 'Filipino' },
  { code: 'fy', label: 'Frysk (Frisian)' },
  { code: 'gl', label: 'Galego (Galician)' },
  { code: 'ka', label: 'ქართული (Georgian)' },
  { code: 'el', label: 'Ελληνικά (Greek)' },
  { code: 'gn', label: 'Guarani' },
  { code: 'gu', label: 'ગુજરાતી (Gujarati)' },
  { code: 'ht', label: 'Kreyòl (Haitian Creole)' },
  { code: 'ha', label: 'Hausa' },
  { code: 'haw', label: 'Hawaiian' },
  { code: 'hmn', label: 'Hmong' },
  { code: 'hu', label: 'Magyar (Hungarian)' },
  { code: 'is', label: 'Íslenska (Icelandic)' },
  { code: 'ig', label: 'Igbo' },
  { code: 'ilo', label: 'Ilocano' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'ga', label: 'Gaeilge (Irish)' },
  { code: 'jw', label: 'Basa Jawa (Javanese)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'kk', label: 'Қазақ (Kazakh)' },
  { code: 'km', label: 'ខ្មែរ (Khmer)' },
  { code: 'rw', label: 'Kinyarwanda' },
  { code: 'gom', label: 'Konkani' },
  { code: 'kri', label: 'Krio' },
  { code: 'ku', label: 'Kurdî (Kurdish)' },
  { code: 'ckb', label: 'کوردی (Kurdish Sorani)' },
  { code: 'ky', label: 'Кыргызча (Kyrgyz)' },
  { code: 'lo', label: 'ລາວ (Lao)' },
  { code: 'la', label: 'Latina (Latin)' },
  { code: 'lv', label: 'Latviešu (Latvian)' },
  { code: 'ln', label: 'Lingala' },
  { code: 'lt', label: 'Lietuvių (Lithuanian)' },
  { code: 'lg', label: 'Luganda' },
  { code: 'lb', label: 'Lëtzebuergesch (Luxembourgish)' },
  { code: 'mk', label: 'Македонски (Macedonian)' },
  { code: 'mai', label: 'Maithili' },
  { code: 'mg', label: 'Malagasy' },
  { code: 'ms', label: 'Bahasa Melayu (Malay)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
  { code: 'mt', label: 'Malti (Maltese)' },
  { code: 'mi', label: 'Māori' },
  { code: 'mr', label: 'मराठी (Marathi)' },
  { code: 'mni-Mtei', label: 'Meitei (Manipuri)' },
  { code: 'lus', label: 'Mizo' },
  { code: 'mn', label: 'Монгол (Mongolian)' },
  { code: 'my', label: 'မြန်မာ (Burmese)' },
  { code: 'ne', label: 'नेपाली (Nepali)' },
  { code: 'or', label: 'ଓଡ଼ିଆ (Odia)' },
  { code: 'om', label: 'Oromoo (Oromo)' },
  { code: 'ps', label: 'پښتو (Pashto)' },
  { code: 'fa', label: 'فارسی (Persian)' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'qu', label: 'Quechua' },
  { code: 'ro', label: 'Română (Romanian)' },
  { code: 'sm', label: 'Samoan' },
  { code: 'sa', label: 'Sanskrit' },
  { code: 'gd', label: 'Gàidhlig (Scots Gaelic)' },
  { code: 'nso', label: 'Sepedi' },
  { code: 'sr', label: 'Српски (Serbian)' },
  { code: 'st', label: 'Sesotho' },
  { code: 'sn', label: 'Shona' },
  { code: 'sd', label: 'Sindhi' },
  { code: 'si', label: 'සිංහල (Sinhala)' },
  { code: 'sk', label: 'Slovenčina (Slovak)' },
  { code: 'sl', label: 'Slovenščina (Slovenian)' },
  { code: 'so', label: 'Soomaali (Somali)' },
  { code: 'su', label: 'Sundanese' },
  { code: 'tg', label: 'Тоҷикӣ (Tajik)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'tt', label: 'Татар (Tatar)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'th', label: 'ไทย (Thai)' },
  { code: 'ti', label: 'ትግርኛ (Tigrinya)' },
  { code: 'ts', label: 'Tsonga' },
  { code: 'tk', label: 'Türkmen (Turkmen)' },
  { code: 'ak', label: 'Twi' },
  { code: 'uk', label: 'Українська (Ukrainian)' },
  { code: 'ur', label: 'اردو (Urdu)' },
  { code: 'ug', label: 'Uyghur' },
  { code: 'uz', label: 'Oʻzbek (Uzbek)' },
  { code: 'vi', label: 'Tiếng Việt (Vietnamese)' },
  { code: 'cy', label: 'Cymraeg (Welsh)' },
  { code: 'xh', label: 'isiXhosa (Xhosa)' },
  { code: 'yi', label: 'ייִדיש (Yiddish)' },
  { code: 'yo', label: 'Yorùbá (Yoruba)' },
  { code: 'zu', label: 'isiZulu (Zulu)' },
];

declare global {
  interface Window {
    google?: any;
    catsTranslateInit?: () => void;
  }
}

function readLang(): Lang {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;\s]+)/);
  return m ? decodeURIComponent(m[1]) : 'en';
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
      { pageLanguage: 'en', autoDisplay: false },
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

  const base = variant === 'dark' ? '#ffffffDD' : '#2d3530';
  return (
    <label className="notranslate flex items-center gap-1" translate="no">
      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke={base} strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span className="sr-only">Choose language</span>
      <select
        aria-label="Choose language"
        value={lang}
        onChange={(e) => choose(e.target.value)}
        className="text-[11px] font-semibold rounded px-1 py-0.5 cursor-pointer max-w-[96px] sm:max-w-[118px] md:max-w-[150px] focus:outline-none focus:ring-1"
        style={
          variant === 'dark'
            ? { background: '#2d3530', color: '#fff', border: '1px solid #a68b52' }
            : { background: '#fff', color: '#2d3530', border: '1px solid #a68b52' }
        }
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
    </label>
  );
}
