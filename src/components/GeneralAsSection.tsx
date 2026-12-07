import {CheckCircle2} from 'lucide-react';
import {GENERAL_AS_ITEMS, ServiceTagId} from '../data/services';

interface GeneralAsSectionProps {
  onSelectService: (tag: ServiceTagId) => void;
}

export function GeneralAsSection({onSelectService}: GeneralAsSectionProps) {
  return (
    <section
      id="general-as"
      className="bg-white py-12 sm:py-16 lg:py-24 border-y border-slate-200 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <p className="text-emerald-700 font-bold text-xs sm:text-sm tracking-wide">
              GENERAL REPAIR SERVICE · 일반 생활 인테리어 수리
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy mt-2.5">
              공동구매 외 <span className="text-brand-blue">일반 AS</span>도 한
              번에!
            </h2>
            <p className="text-slate-600 text-sm sm:text-base lg:text-lg mt-2">
              생활 속 불편한 모든 집수리, 항목을 누르시면 아래 문자 접수 양식에
              바로 반영됩니다.
            </p>
          </div>
          <div className="bg-slate-100 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2.5 self-start lg:self-auto shrink-0">
            <CheckCircle2
              className="w-4 h-4 text-emerald-600 shrink-0"
              aria-hidden="true"
            />
            <span>사진 접수 및 방문 견적 (출장비 없음 / 카드 가능)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {GENERAL_AS_ITEMS.map((item) => (
            <button
              key={item.number}
              type="button"
              onClick={() => onSelectService(item.mappedTag)}
              className={`p-4 sm:p-5 rounded-xl border text-left transition-all flex items-center justify-between gap-3.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                item.featured
                  ? 'border-blue-200 bg-blue-50/70 hover:bg-blue-50 hover:border-brand-blue sm:col-span-2 lg:col-span-1'
                  : 'border-slate-200 bg-slate-50/70 hover:bg-white hover:border-brand-blue'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`w-8 h-8 rounded-lg text-white font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 tabular-nums ${
                    item.featured ? 'bg-brand-blue' : 'bg-brand-navy'
                  }`}
                >
                  {item.number}
                </span>
                <span
                  className={`font-bold text-sm sm:text-base lg:text-lg truncate ${
                    item.featured ? 'text-brand-blue' : 'text-slate-800'
                  }`}
                >
                  {item.title}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-400 shrink-0 whitespace-nowrap">
                접수 선택
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
