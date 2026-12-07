import {
  Check,
  Copy,
  Lightbulb,
  RotateCcw,
  Send,
  SquarePen,
} from 'lucide-react';
import {RefObject, useMemo, useState} from 'react';
import {
  PHONE_NUMBER,
  PROCESS_STEPS,
  SERVICE_TAGS,
  ServiceTagId,
} from '../data/services';

interface SmsApplicationSectionProps {
  aptName: string;
  setAptName: (value: string) => void;
  aptUnit: string;
  setAptUnit: (value: string) => void;
  selectedTags: ServiceTagId[];
  onToggleTag: (tag: ServiceTagId) => void;
  memoText: string;
  setMemoText: (value: string) => void;
  onResetForm: () => void;
  onCopyToClipboard: (text: string, successMessage: string) => void;
  onShowToast: (message: string) => void;
  aptNameInputRef: RefObject<HTMLInputElement | null>;
  aptUnitInputRef: RefObject<HTMLInputElement | null>;
}

export function SmsApplicationSection({
  aptName,
  setAptName,
  aptUnit,
  setAptUnit,
  selectedTags,
  onToggleTag,
  memoText,
  setMemoText,
  onResetForm,
  onCopyToClipboard,
  onShowToast,
  aptNameInputRef,
  aptUnitInputRef,
}: SmsApplicationSectionProps) {
  const [validationError, setValidationError] = useState<string | null>(null);

  const builtMessage = useMemo(() => {
    const cleanApt = aptName.trim() || '(미입력)';
    const cleanUnit = aptUnit.trim() || '(미입력)';
    const itemsLine =
      selectedTags.length > 0 ? selectedTags.join(', ') : '기타 문의';
    const memoLine = memoText.trim();

    const lines = [
      '[인테리어 AS 서비스 센터 세종점 접수]',
      `- 아파트명: ${cleanApt}`,
      `- 동/호수: ${cleanUnit}`,
      `- 희망 항목: ${itemsLine}`,
    ];

    if (memoLine) {
      lines.push(`- 상세 내용: ${memoLine}`);
    }

    lines.push('(현장 사진 함께 첨부합니다)');
    return lines.join('\n');
  }, [aptName, aptUnit, selectedTags, memoText]);

  const validateRequiredFields = (): boolean => {
    if (!aptName.trim()) {
      setValidationError('아파트명을 입력해 주세요.');
      aptNameInputRef.current?.focus();
      onShowToast('아파트명을 먼저 입력해 주세요.');
      return false;
    }
    if (!aptUnit.trim()) {
      setValidationError('동 / 호수를 입력해 주세요.');
      aptUnitInputRef.current?.focus();
      onShowToast('동 / 호수를 입력해 주세요.');
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleSendSms = () => {
    if (!validateRequiredFields()) {
      return;
    }

    const encodedBody = encodeURIComponent(builtMessage);
    const isIos =
      typeof navigator !== 'undefined' &&
      /iPad|iPhone|iPod/.test(navigator.userAgent);
    const separator = isIos ? '&' : '?';
    const smsHref = `sms:${PHONE_NUMBER}${separator}body=${encodedBody}`;

    const link = document.createElement('a');
    link.href = smsHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onCopyToClipboard(
      `담당자 번호: ${PHONE_NUMBER}\n\n${builtMessage}`,
      '문자 앱을 열었습니다. 열리지 않으면 복사된 양식을 붙여넣어 발송해 주세요!',
    );
  };

  const handleCopyForm = () => {
    if (!aptName.trim() && !aptUnit.trim() && selectedTags.length === 0) {
      onShowToast('아파트명 또는 희망 항목을 선택 후 복사해 주세요.');
      aptNameInputRef.current?.focus();
      return;
    }
    setValidationError(null);
    const fullText = `담당자 번호: ${PHONE_NUMBER}\n\n${builtMessage}`;
    onCopyToClipboard(fullText, '번호와 접수 양식이 복사되었습니다!');
  };

  return (
    <section
      id="process"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
    >
      <div className="text-center mb-10 sm:mb-12">
        <p className="text-rose-600 font-bold text-xs sm:text-sm tracking-wide">
          HOW TO APPLY · 간편 사진 문자 접수
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy mt-2.5 mb-3">
          가장 빠르게 상담받는 방법
        </h2>
        <p className="text-slate-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
          접수 기간 중 <strong>경첩, 실링팬 및 일반 AS</strong> 문의가 매우
          많습니다.
          <br className="hidden sm:inline" />
          아래 양식대로 문자와 현장 사진을 보내주시면{' '}
          <strong>접수 순서대로 순차 연락</strong>드립니다.
        </p>
      </div>

      {/* 3단계 프로세스 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-10 sm:mb-12">
        {PROCESS_STEPS.map((item) => (
          <div
            key={item.step}
            className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 text-center flex flex-col items-center"
          >
            <div
              className={`w-11 h-11 rounded-full text-white font-extrabold flex items-center justify-center mb-3.5 text-base tabular-nums ${
                item.accent ? 'bg-brand-blue' : 'bg-brand-navy'
              }`}
            >
              {item.step}
            </div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* 인터랙티브 문자 접수 양식 도우미 */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="bg-brand-navy text-white px-5 sm:px-8 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <SquarePen
              className="w-5 h-5 text-amber-400 shrink-0"
              aria-hidden="true"
            />
            <span className="font-bold text-base sm:text-lg lg:text-xl">
              간편 문자 접수 양식 만들기
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setValidationError(null);
              onResetForm();
            }}
            className="text-xs bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg text-slate-100 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>입력 초기화</span>
          </button>
        </div>

        <div className="p-5 sm:p-8 lg:p-10 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label
                htmlFor="aptName"
                className="block text-xs sm:text-sm font-bold text-slate-700 mb-2"
              >
                아파트명 <span className="text-rose-500">*</span>
              </label>
              <input
                ref={aptNameInputRef}
                type="text"
                id="aptName"
                value={aptName}
                onChange={(e) => {
                  setAptName(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="예: 호려울마을 0단지"
                className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 outline-none text-sm sm:text-base transition min-h-[48px]"
              />
            </div>
            <div>
              <label
                htmlFor="aptUnit"
                className="block text-xs sm:text-sm font-bold text-slate-700 mb-2"
              >
                동 / 호수 <span className="text-rose-500">*</span>
              </label>
              <input
                ref={aptUnitInputRef}
                type="text"
                id="aptUnit"
                value={aptUnit}
                onChange={(e) => {
                  setAptUnit(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="예: 101동 1204호"
                className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 outline-none text-sm sm:text-base transition min-h-[48px]"
              />
            </div>
          </div>

          {validationError && (
            <p
              role="alert"
              className="text-xs sm:text-sm font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5"
            >
              {validationError}
            </p>
          )}

          <div>
            <span className="block text-xs sm:text-sm font-bold text-slate-700 mb-2.5">
              희망하시는 AS 항목 선택 (중복 선택 가능)
            </span>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {SERVICE_TAGS.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onToggleTag(tag)}
                    className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 min-h-[42px] whitespace-nowrap cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                      isSelected
                        ? 'bg-brand-navy text-white border-brand-navy shadow-sm'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-brand-blue'
                    }`}
                  >
                    {isSelected && (
                      <Check
                        className="w-3.5 h-3.5 text-amber-300 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="memoText"
              className="block text-xs sm:text-sm font-bold text-slate-700 mb-2"
            >
              상세 증상 메모 (선택)
            </label>
            <input
              type="text"
              id="memoText"
              value={memoText}
              onChange={(e) => setMemoText(e.target.value)}
              placeholder="예: 싱크대 하부장 경첩 2개 처짐, 안방 화장실 실리콘 곰팡이"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 outline-none text-sm sm:text-base transition min-h-[48px]"
            />
          </div>

          {/* 실시간 문자 양식 미리보기 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-slate-500">
                발송될 문자 내용 미리보기
              </span>
              <span className="text-xs font-semibold text-brand-blue tabular-nums">
                수신: {PHONE_NUMBER}
              </span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-800 leading-relaxed">
              {builtMessage}
            </pre>
          </div>

          {/* 안내 문구 */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <Lightbulb
              className="w-4 h-4 text-amber-600 mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>
              모바일에서 문자 앱이 열리면 <strong>[사진 첨부(+)]</strong>{' '}
              버튼을 눌러 <strong>AS 받으실 현장 사진 여러 장</strong>을 함께
              첨부해 발송해 주세요! (PC 이용 시 양식 복사 후 문자로 발송해
              주세요)
            </span>
          </div>

          {/* 액션 버튼 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <button
              type="button"
              onClick={handleSendSms}
              className="w-full py-4 bg-brand-blue hover:bg-blue-800 active:scale-[0.99] text-white font-bold rounded-xl text-sm sm:text-base lg:text-lg shadow-md transition-all flex items-center justify-center gap-2.5 min-h-[54px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>작성 내용으로 문자 보내기</span>
            </button>
            <button
              type="button"
              onClick={handleCopyForm}
              className="w-full py-4 bg-slate-100 hover:bg-slate-200 active:scale-[0.99] text-slate-800 font-bold rounded-xl text-sm sm:text-base lg:text-lg transition-all flex items-center justify-center gap-2.5 min-h-[54px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>접수 양식 &amp; 번호 복사하기</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
