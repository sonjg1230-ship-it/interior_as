import {
  Banknote,
  Camera,
  CreditCard,
  Megaphone,
  MessageSquareText,
  PhoneCall,
} from 'lucide-react';
import {PHONE_NUMBER, PHONE_TEL} from '../data/services';

export function HeroSection() {
  return (
    <section className="hero-pattern text-white pt-10 pb-14 sm:pt-16 sm:pb-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 bg-white/10 border border-white/20 backdrop-blur-sm px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-amber-300 mb-5 sm:mb-6">
              <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                세종점 · 대전 · 청주 · 천안 공식 지점 — 입주민 특별 공동구매 기간
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-snug sm:leading-tight lg:leading-[1.2] mb-4 sm:mb-6">
              우리 집 사소한 고장부터
              <br className="sm:hidden" /> 전문 시공까지,
              <br />
              <span className="text-amber-300">출장비 없이</span> 투명하게
              해결하세요!
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed font-normal">
              &ldquo;이런 작은 것도 수리해 줄까?&rdquo; 고민하지 마세요.
              <br className="hidden sm:inline" />
              싱크대 경첩 1개 교체부터 실링팬 설치, 난방 열화상 정밀 점검까지
              <br className="hidden sm:inline" />
              <strong className="text-white font-semibold">
                세종·대전·청주·천안
              </strong>{' '}
              전문 엔지니어가 직접 방문합니다.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#process"
                className="px-6 sm:px-8 py-4 bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white font-bold rounded-xl text-base lg:text-lg shadow-lg shadow-rose-950/40 transition-all flex items-center justify-center gap-2.5 min-h-[52px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <MessageSquareText
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                />
                <span>사진 보내고 무료 견적 받기</span>
              </a>
              <a
                href={PHONE_TEL}
                className="px-6 sm:px-8 py-4 bg-white text-brand-navy hover:bg-slate-100 active:scale-[0.99] font-bold rounded-xl text-base lg:text-lg shadow-lg transition-all flex items-center justify-center gap-2.5 min-h-[52px] tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <PhoneCall
                  className="w-5 h-5 text-brand-blue shrink-0"
                  aria-hidden="true"
                />
                <span>{PHONE_NUMBER} 전화상담</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-5 flex flex-col lg:flex-row items-center text-center lg:text-left gap-2 lg:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                  <Banknote
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base lg:text-lg text-white tabular-nums">
                    출장비 0원 무료 방문
                  </div>
                  <div className="text-[11px] sm:text-xs lg:text-sm text-slate-300 mt-0.5">
                    부담 없는 방문 견적 서비스
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-5 flex flex-col lg:flex-row items-center text-center lg:text-left gap-2 lg:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <CreditCard
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base lg:text-lg text-white tabular-nums">
                    카드 결제 100% 가능
                  </div>
                  <div className="text-[11px] sm:text-xs lg:text-sm text-slate-300 mt-0.5">
                    투명한 정찰제 및 영수증 발행
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-5 flex flex-col lg:flex-row items-center text-center lg:text-left gap-2 lg:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-sky-400/20 text-sky-300 flex items-center justify-center shrink-0">
                  <Camera
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base lg:text-lg text-white tabular-nums">
                    사진 1장으로 간편 접수
                  </div>
                  <div className="text-[11px] sm:text-xs lg:text-sm text-slate-300 mt-0.5">
                    문자 발송 시 순차적 빠른 상담
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
