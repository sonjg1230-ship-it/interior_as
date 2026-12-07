import {useCallback, useEffect, useRef, useState} from 'react';
import {FloatingWidgets} from './components/FloatingWidgets';
import {Footer} from './components/Footer';
import {GeneralAsSection} from './components/GeneralAsSection';
import {GroupBuySection} from './components/GroupBuySection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {SmsApplicationSection} from './components/SmsApplicationSection';
import {PHONE_NUMBER, ServiceTagId} from './data/services';

export default function App() {
  const [aptName, setAptName] = useState('');
  const [aptUnit, setAptUnit] = useState('');
  const [selectedTags, setSelectedTags] = useState<ServiceTagId[]>([]);
  const [memoText, setMemoText] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const aptNameInputRef = useRef<HTMLInputElement | null>(null);
  const aptUnitInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const copyToClipboard = useCallback(
    async (text: string, successMessage: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          showToast(successMessage);
          return;
        }
      } catch {
        // Fallback to execCommand below for iframe environments
      }

      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const ok = document.execCommand('copy');
        if (ok) {
          showToast(successMessage);
        } else {
          showToast('복사에 실패했습니다. 번호를 직접 확인해 주세요.');
        }
      } catch {
        showToast('복사에 실패했습니다. 번호를 직접 확인해 주세요.');
      } finally {
        document.body.removeChild(textarea);
      }
    },
    [showToast],
  );

  const handleToggleTag = useCallback((tag: ServiceTagId) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  }, []);

  const handleSelectServiceAndScroll = useCallback(
    (tag: ServiceTagId) => {
      setSelectedTags((prev) => (prev.includes(tag) ? prev : [...prev, tag]));
      const formSection = document.getElementById('process');
      if (formSection) {
        formSection.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
      showToast(`"${tag}" 항목이 접수 양식에 선택되었습니다.`);
    },
    [showToast],
  );

  const handleResetForm = useCallback(() => {
    setAptName('');
    setAptUnit('');
    setSelectedTags([]);
    setMemoText('');
    showToast('접수 양식이 초기화되었습니다.');
  }, [showToast]);

  const handleCopyPhoneOnly = useCallback(() => {
    void copyToClipboard(
      PHONE_NUMBER,
      `담당자 번호(${PHONE_NUMBER})가 복사되었습니다!`,
    );
  }, [copyToClipboard]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GroupBuySection onSelectService={handleSelectServiceAndScroll} />
        <GeneralAsSection onSelectService={handleSelectServiceAndScroll} />
        <SmsApplicationSection
          aptName={aptName}
          setAptName={setAptName}
          aptUnit={aptUnit}
          setAptUnit={setAptUnit}
          selectedTags={selectedTags}
          onToggleTag={handleToggleTag}
          memoText={memoText}
          setMemoText={setMemoText}
          onResetForm={handleResetForm}
          onCopyToClipboard={(text, msg) => {
            void copyToClipboard(text, msg);
          }}
          onShowToast={showToast}
          aptNameInputRef={aptNameInputRef}
          aptUnitInputRef={aptUnitInputRef}
        />
      </main>
      <Footer />
      <FloatingWidgets
        toastMessage={toastMessage}
        onCopyPhoneOnly={handleCopyPhoneOnly}
      />
    </div>
  );
}
