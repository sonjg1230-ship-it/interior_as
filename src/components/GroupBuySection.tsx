import {
  AlertCircle,
  Check,
  DoorOpen,
  Fan,
  Flame,
  PaintRoller,
  ScanSearch,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import {ServiceTagId} from '../data/services';

interface GroupBuySectionProps {
  onSelectService: (tag: ServiceTagId) => void;
}

export function GroupBuySection({onSelectService}: GroupBuySectionProps) {
  return (
    <section
      id="group-buy"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="text-center mb-10 sm:mb-14">
        <p className="text-brand-blue font-bold text-xs sm:text-sm tracking-wide">
          SPECIAL GROUP BUY · 입주민 공동구매 특별 혜택
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy mt-2.5 mb-3">
          입주민 공동구매 4대 핵심 품목
        </h2>
        <p className="text-slate-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
          공동구매 기간에만 적용되는 합리적인 단가로 우리 집 불편함을 한 번에
          해결하세요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {/* 공구 01: 경첩 교체 */}
        <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
          <div>
            <div className="bg-slate-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="bg-amber-400 text-slate-900 font-extrabold text-xs px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                  공구 01
                </span>
                <h3 className="font-bold text-base sm:text-lg lg:text-xl truncate">
                  가구 · 싱크대 경첩 교체
                </h3>
              </div>
              <DoorOpen
                className="w-5 h-5 text-slate-400 shrink-0"
                aria-hidden="true"
              />
            </div>

            <div className="p-5 sm:p-6 lg:p-7">
              <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-100">
                <p className="text-xs sm:text-sm font-bold text-rose-600 mb-3 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>경첩 교체 시기 자가진단 체크리스트</span>
                </p>
                <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-brand-blue mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      도어를 열고 닫을 때 <strong>삐걱거리는 소음</strong>이
                      납니다.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-brand-blue mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      문짝의 수평이 맞지 않아{' '}
                      <strong>기우뚱거리거나 처집니다.</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-brand-blue mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      습기로 인해 <strong>경첩 부위가 녹슬고 부식</strong>
                      되었습니다.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-6 lg:px-7 pb-5 sm:pb-6 lg:pb-7 pt-1">
            <button
              type="button"
              onClick={() => onSelectService('경첩 교체(5,000원)')}
              className="w-full bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl p-4 sm:p-5 flex items-center justify-between text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <div>
                <span className="text-xs font-semibold text-rose-600 block">
                  자재비 + 시공비 모두 포함
                </span>
                <span className="text-sm sm:text-base font-bold text-slate-800">
                  개당 정찰가 시공 · 바로 접수하기
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-2xl sm:text-3xl font-extrabold text-rose-600 tabular-nums">
                  5,000<span className="text-base sm:text-lg font-bold">원</span>
                </span>
              </div>
            </button>
          </div>
        </article>

        {/* 공구 02: 도배 AS */}
        <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
          <div>
            <div className="bg-slate-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="bg-amber-400 text-slate-900 font-extrabold text-xs px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                  공구 02
                </span>
                <h3 className="font-bold text-base sm:text-lg lg:text-xl truncate">
                  부분 도배 AS 및 보수
                </h3>
              </div>
              <PaintRoller
                className="w-5 h-5 text-slate-400 shrink-0"
                aria-hidden="true"
              />
            </div>

            <div className="p-5 sm:p-6 lg:p-7">
              <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-100">
                <p className="text-xs sm:text-sm font-bold text-brand-blue mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>이런 벽지 손상, 감쪽같이 복원합니다</span>
                </p>
                <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-brand-blue mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      가구 이동 중 찍히거나{' '}
                      <strong>찢어진 벽지 부분 보수</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-brand-blue mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      이음새가 벌어지거나{' '}
                      <strong>들뜨고 우는 현상</strong> 재시공
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-brand-blue mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      전체 도배가 부담스러울 때{' '}
                      <strong>필요한 면만 합리적 시공</strong>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-6 lg:px-7 pb-5 sm:pb-6 lg:pb-7 pt-1">
            <button
              type="button"
              onClick={() => onSelectService('도배 AS')}
              className="w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl p-4 sm:p-5 flex items-center justify-between text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <div>
                <span className="text-xs font-semibold text-brand-blue block">
                  손상 부위 사진 전송 시
                </span>
                <span className="text-sm sm:text-base font-bold text-slate-800">
                  맞춤 부분 보수 견적 · 바로 접수
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-base sm:text-lg lg:text-xl font-extrabold text-brand-blue">
                  사진 접수 후 안내
                </span>
              </div>
            </button>
          </div>
        </article>

        {/* 공구 03: 작은방 실링팬 */}
        <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
          <div>
            <div className="bg-slate-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="bg-amber-400 text-slate-900 font-extrabold text-xs px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                  공구 03
                </span>
                <h3 className="font-bold text-base sm:text-lg lg:text-xl truncate">
                  작은방 실링팬 풀패키지
                </h3>
              </div>
              <Fan
                className="w-5 h-5 text-slate-400 shrink-0"
                aria-hidden="true"
              />
            </div>

            <div className="p-5 sm:p-6 lg:p-7">
              <p className="text-sm sm:text-base text-slate-600 mb-4 leading-relaxed">
                사계절 공기 순환과 냉난방비 절감 효과를 동시에! 안전을 최우선으로
                하는 <strong>정석 보강 시공</strong>을 원칙으로 합니다.
              </p>
              <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-100 space-y-2.5 text-sm sm:text-base">
                <div className="flex items-center gap-2.5 text-slate-800 font-medium">
                  <span className="w-5 h-5 rounded-full bg-brand-navy text-white text-xs flex items-center justify-center shrink-0 tabular-nums">
                    1
                  </span>
                  <span>작은방 전용 실링팬 제품 포함</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-800 font-medium">
                  <span className="w-5 h-5 rounded-full bg-brand-navy text-white text-xs flex items-center justify-center shrink-0 tabular-nums">
                    2
                  </span>
                  <span>
                    안전한 <strong>상시전기 배선 작업</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-800 font-medium">
                  <span className="w-5 h-5 rounded-full bg-brand-navy text-white text-xs flex items-center justify-center shrink-0 tabular-nums">
                    3
                  </span>
                  <span>
                    흔들림 없는{' '}
                    <strong>천장 합판 보강 + FRP 마감판</strong>
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-3">
                ※ 도배비 없음 / 매립등 시공 필요 시 별도 시공
              </p>
            </div>
          </div>

          <div className="px-5 sm:px-6 lg:px-7 pb-5 sm:pb-6 lg:pb-7 pt-1">
            <button
              type="button"
              onClick={() => onSelectService('작은방 실링팬')}
              className="w-full bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl p-4 sm:p-5 flex items-center justify-between text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <div>
                <span className="text-xs font-semibold text-rose-600 block">
                  제품 + 보강 + 배선 올인원
                </span>
                <span className="text-sm sm:text-base font-bold text-slate-800">
                  공동구매 특가 · 바로 접수하기
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-2xl sm:text-3xl font-extrabold text-rose-600 tabular-nums">
                  30만원대
                </span>
              </div>
            </button>
          </div>
        </article>

        {/* 공구 04: 결로점검 및 난방엑셀검사 */}
        <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
          <div>
            <div className="bg-slate-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="bg-amber-400 text-slate-900 font-extrabold text-xs px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                  공구 04
                </span>
                <h3 className="font-bold text-base sm:text-lg lg:text-xl truncate">
                  결로점검 및 난방엑셀검사
                </h3>
              </div>
              <Thermometer
                className="w-5 h-5 text-slate-400 shrink-0"
                aria-hidden="true"
              />
            </div>

            <div className="p-5 sm:p-6 lg:p-7">
              <p className="text-sm sm:text-base text-slate-600 mb-4 leading-relaxed">
                눈에 보이지 않는 벽체 속 단열 불량과 바닥 난방 배관의 이상 유무를{' '}
                <strong>전문 열화상 장비</strong>로 정밀 진단합니다.
              </p>
              <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-100 space-y-3 text-sm sm:text-base text-slate-700">
                <div className="flex items-start gap-2.5">
                  <ScanSearch
                    className="w-4 h-4 text-brand-blue mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>결로·곰팡이 원인 정밀 진단:</strong> 단열재 누락 및
                    냉기 유입 구간 열화상 촬영
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Flame
                    className="w-4 h-4 text-rose-500 mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>난방 엑셀 배관 검사:</strong> 방별 편난방, 배관 막힘
                    및 누수 의심 구간 확인
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-6 lg:px-7 pb-5 sm:pb-6 lg:pb-7 pt-1">
            <button
              type="button"
              onClick={() => onSelectService('결로/난방엑셀검사')}
              className="w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl p-4 sm:p-5 flex items-center justify-between text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <div>
                <span className="text-xs font-semibold text-brand-blue block">
                  겨울철·환절기 필수 점검
                </span>
                <span className="text-sm sm:text-base font-bold text-slate-800">
                  정밀 장비 진단 서비스 · 바로 접수
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-base sm:text-lg lg:text-xl font-extrabold text-brand-blue">
                  사전 예약 접수중
                </span>
              </div>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
