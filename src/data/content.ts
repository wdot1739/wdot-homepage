export const hero = {
  headline: '디지털 혁신의 파트너, 더블유닷',
  subheadline:
    '비즈니스의 성장을 이끄는 맞춤형 IT 솔루션. ERP부터 AI까지, 기업이 필요로 하는 모든 기술을 설계하고 구현합니다.',
  cta: '프로젝트 상담하기',
  ctaSecondary: '솔루션 둘러보기',
};

export const about = {
  title: '더블유닷 소개',
  description:
    '더블유닷(WDOT)은 기업의 디지털 전환을 돕는 IT 솔루션 전문 기업입니다. 2017년 설립 이래 다양한 산업 분야의 고객과 함께 성장해왔으며, 최신 기술 트렌드를 반영한 실용적인 솔루션을 제공합니다.',
  mission:
    '기술로 비즈니스의 가능성을 확장하고, 고객의 성공이 곧 우리의 성공이라는 믿음으로 최선의 결과를 만들어갑니다.',
  stats: [
    { label: '완료 프로젝트', value: '150+' },
    { label: '파트너 클라이언트', value: '80+' },
    { label: '업계 경력', value: '8년' },
    { label: '전문 팀원', value: '30+' },
  ],
};

export const process = {
  title: '프로젝트 진행 프로세스',
  subtitle: '체계적인 6단계 프로세스로 프로젝트의 성공을 보장합니다.',
  steps: [
    {
      step: 1,
      title: '요구사항 분석',
      description:
        '비즈니스 목표와 기술 요구사항을 심층 분석하여 프로젝트의 방향성과 범위를 명확히 정의합니다.',
    },
    {
      step: 2,
      title: 'UX/UI 설계',
      description:
        '사용자 경험을 최우선으로 고려한 와이어프레임과 프로토타입을 제작하여 최적의 인터페이스를 설계합니다.',
    },
    {
      step: 3,
      title: '시스템 아키텍처',
      description:
        '확장성, 보안, 성능을 고려한 기술 아키텍처를 설계하고 최적의 기술 스택을 선정합니다.',
    },
    {
      step: 4,
      title: '애자일 개발',
      description:
        '2주 단위 스프린트로 기능을 구현하며, 주기적인 데모를 통해 고객과 진행 상황을 공유합니다.',
    },
    {
      step: 5,
      title: 'QA 및 테스트',
      description:
        '자동화 테스트, 성능 테스트, 보안 점검을 포함한 종합 품질 검증으로 안정성을 확보합니다.',
    },
    {
      step: 6,
      title: '배포 및 운영 지원',
      description:
        '무중단 배포 후 안정적인 운영을 위한 모니터링 체계를 구축하고, 지속적인 기술 지원을 제공합니다.',
    },
  ],
};

export const testimonials = [
  {
    name: '김민수',
    role: 'CTO',
    company: '넥스트커머스',
    quote:
      '더블유닷과 함께 이커머스 플랫폼을 구축한 후, 주문 처리 속도가 3배 빨라지고 월 매출이 40% 증가했습니다. 기술력뿐 아니라 비즈니스에 대한 깊은 이해가 인상적이었습니다.',
    avatar: 'KM',
  },
  {
    name: '박서연',
    role: '대표이사',
    company: '스마트팜솔루션즈',
    quote:
      'IoT 플랫폼 도입으로 농장 전체를 원격 모니터링할 수 있게 되었습니다. 센서 데이터 기반 자동화 덕분에 운영 비용을 30% 절감하는 성과를 얻었습니다.',
    avatar: 'PS',
  },
  {
    name: '이준호',
    role: '디지털혁신팀장',
    company: '한국제조그룹',
    quote:
      'ERP 시스템 전환 프로젝트를 맡겼는데, 레거시 시스템과의 연동부터 데이터 마이그레이션까지 완벽하게 처리해주었습니다. 덕분에 업무 효율이 눈에 띄게 향상되었습니다.',
    avatar: 'LJ',
  },
];

export const contact = {
  title: '프로젝트 문의',
  subtitle: '새로운 프로젝트를 시작하거나 기술 상담이 필요하시면 연락해주세요.',
  address: '서울특별시 강남구 테헤란로 123, 더블유닷 빌딩 8층',
  email: 'contact@wdot.co.kr',
  phone: '02-1234-5678',
  formLabels: {
    name: '이름',
    email: '이메일',
    company: '회사명',
    phone: '연락처',
    service: '관심 서비스',
    budget: '예상 예산',
    message: '프로젝트 설명',
    submit: '문의 보내기',
    budgetOptions: [
      '1천만원 미만',
      '1천만원 ~ 5천만원',
      '5천만원 ~ 1억원',
      '1억원 ~ 5억원',
      '5억원 이상',
    ],
  },
};

export const nav = {
  logo: 'WDOT',
  items: [
    { label: '홈', href: '#hero' },
    { label: '솔루션', href: '#solutions' },
    { label: '기술 스택', href: '#techstack' },
    { label: '프로세스', href: '#process' },
    { label: '회사 소개', href: '#about' },
    { label: '고객 후기', href: '#testimonials' },
    { label: '문의하기', href: '#contact' },
  ],
  ctaButton: '무료 상담',
};
