import {Home, Phone} from 'lucide-react';
import {PHONE_NUMBER, PHONE_TEL} from '../data/services';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#"
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shadow-sm shrink-0">
            <Home className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </div>
          <span className="font-extrabold text-brand-navy text-base sm:text-lg lg:text-xl tracking-tight leading-none whitespace-nowrap">
            인테리어 AS 서비스 센터
          </span>
        </a>

        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm lg:text-base font-semibold text-slate-600"
        >
          <a
            href="#group-buy"
            className="hover:text-brand-blue transition-colors py-2 whitespace-nowrap shrink-0"
          >
            공동구매 특가
          </a>
          <a
            href="#general-as"
            className="hover:text-brand-blue transition-colors py-2 whitespace-nowrap shrink-0"
          >
            일반 AS 항목
          </a>
          <a
            href="#process"
            className="hover:text-brand-blue transition-colors py-2 whitespace-nowrap shrink-0"
          >
            간편 문자접수
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={PHONE_TEL}
            className="bg-brand-navy hover:bg-slate-800 text-white px-3.5 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-xl transition-colors flex items-center gap-2 shadow-sm text-xs sm:text-sm lg:text-base font-semibold tabular-nums whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{PHONE_NUMBER}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
