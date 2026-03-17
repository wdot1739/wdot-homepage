export interface Solution {
  id: string;
  title: string;
  titleKo?: string;
  subtitle: string;
  description: string;
  descriptionKo?: string;
  features: string[];
  icon: string;
  color: string;
  techStack: string[];
  category: string;
}

export const solutions: Solution[] = [
  {
    id: 'erp',
    title: 'ERP 시스템',
    subtitle: '기업 자원 통합 관리',
    description:
      '생산, 재고, 회계, 인사 등 기업의 핵심 업무를 하나의 플랫폼에서 통합 관리합니다. 실시간 데이터 연동으로 의사결정 속도를 높이고, 업무 효율을 극대화합니다.',
    features: [
      '생산/재고/회계/인사 통합 관리',
      '실시간 대시보드 및 리포팅',
      '맞춤형 워크플로우 자동화',
      '기존 시스템 연동 및 데이터 마이그레이션',
    ],
    icon: 'Building2',
    color: '#3B82F6',
    techStack: ['SAP', 'Oracle', 'React', 'Node.js', 'PostgreSQL'],
    category: 'Enterprise',
  },
  {
    id: 'ecommerce',
    title: '이커머스 플랫폼',
    subtitle: '온라인 쇼핑몰 풀스택 솔루션',
    description:
      '결제, 배송, 재고 관리까지 원스톱으로 제공하는 이커머스 솔루션입니다. 높은 트래픽에도 안정적인 운영이 가능하며, 매출 극대화를 위한 마케팅 툴을 내장하고 있습니다.',
    features: [
      'PG사 연동 및 간편결제 지원',
      '실시간 재고/배송 추적 시스템',
      'AI 기반 상품 추천 엔진',
      '멀티채널 판매 관리 (네이버, 쿠팡 연동)',
    ],
    icon: 'ShoppingCart',
    color: '#10B981',
    techStack: ['Next.js', 'Stripe', 'Redis', 'Elasticsearch', 'AWS'],
    category: 'Commerce',
  },
  {
    id: 'crm',
    title: 'CRM 솔루션',
    subtitle: '고객 관계 관리 시스템',
    description:
      '고객 데이터를 체계적으로 수집·분석하여 맞춤형 마케팅과 세일즈 전략을 수립합니다. 고객 생애 가치를 극대화하고, 이탈률을 최소화하는 스마트한 고객 관리를 실현합니다.',
    features: [
      '360도 고객 프로필 관리',
      '세일즈 파이프라인 자동화',
      '이메일/SMS 마케팅 캠페인 관리',
      '고객 행동 분석 및 이탈 예측',
    ],
    icon: 'Users',
    color: '#8B5CF6',
    techStack: ['Salesforce', 'React', 'GraphQL', 'MongoDB', 'Python'],
    category: 'Enterprise',
  },
  {
    id: 'mobile-app',
    title: '모바일 앱',
    subtitle: 'iOS/Android 크로스플랫폼',
    description:
      'React Native와 Flutter를 활용하여 iOS와 Android를 동시에 지원하는 고성능 모바일 앱을 개발합니다. 네이티브에 가까운 성능과 일관된 사용자 경험을 제공합니다.',
    features: [
      'React Native / Flutter 크로스플랫폼 개발',
      '푸시 알림 및 오프라인 모드 지원',
      '앱스토어/플레이스토어 배포 관리',
      'CI/CD 파이프라인 구축',
    ],
    icon: 'Smartphone',
    color: '#F59E0B',
    techStack: ['React Native', 'Flutter', 'Firebase', 'Swift', 'Kotlin'],
    category: 'Mobile',
  },
  {
    id: 'ai-ml',
    title: 'AI/ML 솔루션',
    subtitle: '인공지능 기반 비즈니스 자동화',
    description:
      '머신러닝과 딥러닝 기술을 활용하여 반복 업무를 자동화하고, 데이터 기반 예측 모델을 구축합니다. 챗봇, 이미지 인식, 자연어 처리 등 다양한 AI 서비스를 제공합니다.',
    features: [
      'GPT 기반 AI 챗봇 및 상담 자동화',
      '이미지/영상 인식 및 분류 시스템',
      '수요 예측 및 이상 탐지 모델',
      'MLOps 파이프라인 구축 및 운영',
    ],
    icon: 'Brain',
    color: '#EC4899',
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'Hugging Face'],
    category: 'AI',
  },
  {
    id: 'cloud-migration',
    title: '클라우드 마이그레이션',
    subtitle: 'AWS/GCP/Azure 전환',
    description:
      '온프레미스 인프라를 클라우드로 안전하게 전환합니다. 비용 최적화, 확장성 확보, 보안 강화를 동시에 달성하며, 무중단 마이그레이션을 보장합니다.',
    features: [
      'AWS / GCP / Azure 멀티클라우드 지원',
      '무중단 마이그레이션 전략 수립',
      '클라우드 비용 최적화 컨설팅',
      'IaC(Terraform/Pulumi) 기반 인프라 관리',
    ],
    icon: 'Cloud',
    color: '#06B6D4',
    techStack: ['AWS', 'Azure', 'GCP', 'Terraform', 'Docker'],
    category: 'Infrastructure',
  },
  {
    id: 'iot',
    title: 'IoT 플랫폼',
    subtitle: '스마트 디바이스 연결 플랫폼',
    description:
      '수천 대의 디바이스를 실시간으로 연결하고 제어하는 IoT 플랫폼을 구축합니다. 센서 데이터 수집부터 분석, 시각화까지 엔드투엔드 솔루션을 제공합니다.',
    features: [
      'MQTT/CoAP 프로토콜 기반 디바이스 통신',
      '실시간 센서 데이터 수집 및 모니터링',
      '엣지 컴퓨팅 및 게이트웨이 관리',
      '디바이스 펌웨어 OTA 업데이트',
    ],
    icon: 'Wifi',
    color: '#14B8A6',
    techStack: ['MQTT', 'Node.js', 'InfluxDB', 'Grafana', 'Edge Computing'],
    category: 'IoT',
  },
  {
    id: 'blockchain',
    title: '블록체인',
    subtitle: 'NFT, DeFi, 스마트 컨트랙트',
    description:
      'Ethereum, Solana 등 주요 체인에서 스마트 컨트랙트를 설계하고 배포합니다. NFT 마켓플레이스, DeFi 프로토콜, 토큰 이코노미 등 Web3 프로젝트를 전문적으로 수행합니다.',
    features: [
      'Solidity/Rust 스마트 컨트랙트 개발',
      'NFT 마켓플레이스 구축',
      'DeFi 프로토콜 설계 및 보안 감사',
      '토큰 이코노미 설계 컨설팅',
    ],
    icon: 'Link',
    color: '#7C3AED',
    techStack: ['Solidity', 'Ethereum', 'Hyperledger', 'Web3.js', 'IPFS'],
    category: 'Blockchain',
  },
  {
    id: 'bigdata',
    title: '빅데이터 분석',
    subtitle: '실시간 데이터 파이프라인',
    description:
      '대용량 데이터를 실시간으로 수집, 처리, 분석하는 데이터 파이프라인을 구축합니다. 비즈니스 인사이트를 도출하고, 데이터 기반 의사결정을 지원합니다.',
    features: [
      'Apache Kafka/Spark 기반 스트리밍 처리',
      '데이터 레이크 및 웨어하우스 구축',
      'BI 대시보드 및 시각화 리포트',
      'ETL/ELT 파이프라인 자동화',
    ],
    icon: 'BarChart3',
    color: '#F97316',
    techStack: ['Apache Spark', 'Hadoop', 'Kafka', 'Snowflake', 'Tableau'],
    category: 'Data',
  },
  {
    id: 'cybersecurity',
    title: '사이버보안',
    subtitle: '보안 감사 및 취약점 분석',
    description:
      '기업의 IT 인프라와 애플리케이션에 대한 종합적인 보안 점검을 수행합니다. 취약점을 사전에 발견하고 대응 전략을 수립하여, 사이버 위협으로부터 비즈니스를 보호합니다.',
    features: [
      '모의 해킹 및 취약점 진단',
      'ISMS/ISO 27001 인증 컨설팅',
      'SOC 구축 및 24/7 보안 모니터링',
      '제로 트러스트 아키텍처 설계',
    ],
    icon: 'Shield',
    color: '#EF4444',
    techStack: ['SIEM', 'Zero Trust', 'OAuth 2.0', 'WAF', 'Penetration Testing'],
    category: 'Security',
  },
  {
    id: 'api-gateway',
    title: 'API 게이트웨이',
    subtitle: '마이크로서비스 아키텍처',
    description:
      '모놀리식 시스템을 마이크로서비스로 전환하고, API 게이트웨이를 통해 서비스 간 통신을 효율적으로 관리합니다. 확장 가능하고 유지보수가 쉬운 아키텍처를 설계합니다.',
    features: [
      'Kong/AWS API Gateway 기반 라우팅',
      '서비스 메시(Istio) 구축',
      'API 버전 관리 및 문서 자동화',
      '속도 제한 및 인증/인가 관리',
    ],
    icon: 'Network',
    color: '#6366F1',
    techStack: ['Kong', 'GraphQL', 'gRPC', 'OpenAPI', 'Kubernetes'],
    category: 'Infrastructure',
  },
  {
    id: 'realtime-collab',
    title: '실시간 협업 툴',
    subtitle: 'Slack/Notion 같은 협업 플랫폼',
    description:
      '팀 생산성을 극대화하는 실시간 협업 플랫폼을 구축합니다. 메시징, 문서 공동 편집, 프로젝트 관리, 화상 회의 등 업무에 필요한 모든 기능을 하나로 통합합니다.',
    features: [
      'WebSocket 기반 실시간 메시징',
      'CRDT 기반 문서 공동 편집',
      '칸반 보드 및 프로젝트 관리',
      '화상/음성 회의 및 화면 공유',
    ],
    icon: 'MessageSquare',
    color: '#0EA5E9',
    techStack: ['WebSocket', 'WebRTC', 'CRDT', 'React', 'Redis'],
    category: 'Collaboration',
  },
];
