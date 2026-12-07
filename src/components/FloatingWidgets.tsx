import {Camera, CheckCircle2, Phone} from 'lucide-react';
import {PHONE_NUMBER, PHONE_TEL} from '../data/services';

interface FloatingWidgetsProps {
  toastMessage: string | null;
  onCopyPhoneOnly: () => void;
}

export function FloatingWidgets({
  toastMessage,
  onCopyPhoneOnly,
}: FloatingWidgetsProps) {
  return (
    <>
      {/* PC 전용 우측 하단 퀵 상담 플로팅 위젯 */}
      <aside
        aria-label="빠른 상담 위젯"
        className="hidden lg:flex fixed bottom-8 right-8 z-50 flex-col items-end gap-3"
      >
        <div className="bg-white border border-slate-200 shadow-2xl rounded-2xl p-4 w-64">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-rose-600">
              빠른 상담 안내
            </span>
            <span className="text-[11px] text-slate-400">출장비 무료</span>
          </div>
          <p className="text-xs text-slate-600 mb-2">
            직통 번호로 현장 사진을 보내주시면 순차 안내해 드립니다.
          </p>
          <div className="font-extrabold text-lg text-brand-navy tracking-tight mb-3 tabular-nums">
            {PHONE_NUMBER}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onCopyPhoneOnly}
              className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              번호 복사
            </button>
            <a
              href="#process"
              className="py-2 px-3 bg-brand-blue hover:bg-blue-800 text-white font-bold text-xs rounded-lg text-center transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              양식 작성
            </a>
          </div>
        </div>
      </aside>

      {/* 모바일/태블릿 전용 하단 고정 플로팅 바 */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 pt-2 pb-safe shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="max-w-xl mx-auto grid grid-cols-2 gap-2.5">
          <a
            href={PHONE_TEL}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-navy text-white font-bold text-sm sm:text-base active:scale-[0.98] transition-transform min-h-[44px] whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>전화 상담</span>
          </a>
          <a
            href="#process"
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-600 text-white font-bold text-sm sm:text-base active:scale-[0.98] transition-transform min-h-[44px] whitespace-nowrap"
          >
            <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>사진 문자 접수</span>
          </a>
        </div>
      </div>

      {/* 커스텀 토스트 메시지 박스 */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-10 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-xl text-xs sm:text-sm font-medium flex items-center gap-2.5 max-w-[90vw] text-center"
        >
          <CheckCircle2
            className="w-4 h-4 text-emerald-400 shrink-0"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
