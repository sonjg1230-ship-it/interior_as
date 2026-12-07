export const PHONE_NUMBER = '010-3851-0482';
export const PHONE_TEL = 'tel:010-3851-0482';

export interface GeneralAsItem {
  number: string;
  title: string;
  mappedTag: ServiceTagId;
  featured?: boolean;
}

export const SERVICE_TAGS = [
  '경첩 교체(5,000원)',
  '도배 AS',
  '작은방 실링팬',
  '결로/난방엑셀검사',
  '실리콘 시공',
  '걸레받이/문선',
  '타일/마루 보수',
  '기타 일반 AS',
] as const;

export type ServiceTagId = (typeof SERVICE_TAGS)[number];

export const GENERAL_AS_ITEMS: GeneralAsItem[] = [
  {number: '01', title: '걸레받이 교체', mappedTag: '걸레받이/문선'},
  {number: '02', title: '가구 푸쉬(빠찌링) 교체', mappedTag: '기타 일반 AS'},
  {number: '03', title: '실리콘 코킹 시공', mappedTag: '실리콘 시공'},
  {number: '04', title: '방문·가구 손잡이', mappedTag: '기타 일반 AS'},
  {number: '05', title: '문선·문틀 보수', mappedTag: '걸레받이/문선'},
  {number: '06', title: '타일 깨짐·들뜸 보수', mappedTag: '타일/마루 보수'},
  {number: '07', title: '마루 찍힘·틈새 보수', mappedTag: '타일/마루 보수'},
  {number: '08', title: '도배 부분·전체 시공', mappedTag: '도배 AS'},
  {
    number: '09',
    title: '기타 생활 인테리어 AS 일체',
    mappedTag: '기타 일반 AS',
    featured: true,
  },
];

export const PROCESS_STEPS = [
  {
    step: '1',
    title: '현장 사진 촬영',
    description:
      'AS 받으실 부위를 가까이 1장, 전체 구도로 1장 여러 장 찍어주세요.',
    accent: false,
  },
  {
    step: '2',
    title: '문자 발송',
    description:
      '아파트명, 동·호수, 내용과 함께 찍은 사진을 문자로 보내주세요.',
    accent: false,
  },
  {
    step: '3',
    title: '순차 안내 및 방문',
    description:
      '담당자가 사진 확인 후 견적 안내 및 방문 일정을 잡아드립니다.',
    accent: true,
  },
] as const;
