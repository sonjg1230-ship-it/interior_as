import {PHONE_NUMBER, PHONE_TEL} from '../data/services';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl mb-6">
          ※ 본 행사는 아파트 관리사무소측과 아무 관계가 없는 입주민 대상
          공동구매 및 AS 안내입니다.
        </div>

        <h3 className="text-white font-extrabold text-xl sm:text-2xl lg:text-3xl mb-2">
          인테리어 AS 서비스 센터 (세종점)
        </h3>
        <p className="text-slate-400 text-sm sm:text-base mb-8">
          인테리어 AS 서비스 센터는{' '}
          <strong className="text-white">
            세종점 · 대전점 · 청주점 · 천안점
          </strong>
          과 함께합니다.
        </p>

        <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 max-w-md mx-auto mb-8">
          <span className="text-xs sm:text-sm text-slate-400 block mb-1.5">
            세종점 직통 담당자 번호 (문자/전화)
          </span>
          <a
            href={PHONE_TEL}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-amber-400 tracking-wider hover:underline inline-block py-1 tabular-nums"
          >
            {PHONE_NUMBER}
          </a>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            출장비 무료 · 방문 견적 · 카드 결제 가능
          </p>
        </div>

        <p className="text-xs text-slate-500">
          &copy; 인테리어 AS 서비스 센터 세종점. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
