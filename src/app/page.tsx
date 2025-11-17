'use client';

import { useState, useRef, useEffect } from 'react';
import { Camera, Music, Sparkles, Upload, Play, Share2, Heart, Zap } from 'lucide-react';
import Image from 'next/image';

interface AnalysisResult {
  faceType: string;
  faceTypeDescription: string;
  celebrities: string[];
  emotion: string;
  historicalEra: string;
  historicalDescription: string;
  personalityTraits: string[];
  lifeAdvice: string;
  luckyColor: string;
  compatibility: string;
  playlist: {
    title: string;
    artist: string;
    reason: string;
  }[];
  seasonalColors: {
    season: string;
    colors: string[];
    description: string;
  };
  fashionStyle: {
    style: string;
    items: string[];
    brands: string[];
    description: string;
  };
  careerSuggestions: {
    primary: {job: string, reason: string}[];
    secondary: {job: string, reason: string}[];
    description: string;
  };
  beautyTips: {
    makeup: string[];
    hairstyle: string[];
    accessories: string[];
  };
  artStyle: {
    style: string;
    artists: string[];
    description: string;
  };
  travelDestinations: {
    destinations: {
      name: string;
      reason: string;
      highlights: string[];
    }[];
    reason: string;
  };
  lifePhilosophy: {
    philosophy: string;
    motto: string;
    values: string[];
  };
  compatibleTypes: {
    romantic: string[];
    friendship: string[];
    business: string[];
  };
  // 새로운 창의적 분석 기능들
  mentalAge: {
    age: number;
    description: string;
    traits: string[];
  };
  superpower: {
    power: string;
    description: string;
    weakness: string;
  };
  animalSpirit: {
    animal: string;
    traits: string[];
    message: string;
  };
  dreamJob: {
    job: string;
    reason: string;
    skills: string[];
  };
  mythicalCreature: {
    creature: string;
    description: string;
    element: string;
  };
  timeOfDay: {
    time: string;
    reason: string;
    energy: string;
  };
  weatherType: {
    weather: string;
    description: string;
    mood: string;
  };
  flowerLanguage: {
    flower: string;
    meaning: string;
    color: string;
  };
  detailedFaceAnalysis?: {
    eyeAnalysis: { shape: string; color: string; expression: string; detail: string };
    noseAnalysis: { shape: string; bridge: string; tip: string; detail: string };
    lipAnalysis: { shape: string; volume: string; corner: string; detail: string };
    jawlineAnalysis: { shape: string; angle: string; definition: string; detail: string };
    faceShape: { overall: string; proportion: string; symmetry: string; detail: string };
    uniqueFeatures: string[];
    beautyScore: { harmony: number; uniqueness: number; expressiveness: number; overall: number };
  };
  faceStructureAnalysis?: {
    measurements: Record<string, string>;
    angles: Record<string, string>;
    skinAnalysis: Record<string, string>;
  };
  astrologySign: {
    sign: string;
    constellation: string;
    traits: string[];
    luckyNumbers: number[];
    description: string;
  };
  elementType: {
    element: string;
    characteristics: string[];
    strength: string;
    weakness: string;
    description: string;
  };
  gemstoneGuide: {
    primary: string;
    secondary: string[];
    healing: string[];
    description: string;
    benefits: string;
  };
  socialPersonality: {
    type: string;
    strengths: string[];
    challenges: string[];
    advice: string;
    compatibility: string[];
  };
}

// Helper functions for comprehensive analysis

// 얼굴 특징 상세 분석 함수
const generateDetailedFaceAnalysis = () => {
  return {
    eyeAnalysis: {
      shape: '큰 눈매',
      color: '깊고 매력적인 눈빛',
      expression: '신비롭고 지적인 인상',
      detail: '눈의 크기와 형태가 전체 얼굴의 중심이 되어 강한 인상을 남깁니다. 눈꼬리의 각도와 쌍꺼풀 라인이 개성적인 매력을 만들어냅니다.'
    },
    noseAnalysis: {
      shape: '균형 잡힌 코',
      bridge: '적당한 높이의 콧대',
      tip: '섬세한 코끝',
      detail: '코의 비율이 얼굴 전체와 조화를 이루며, 옆모습에서 우아한 라인을 형성합니다. 콧볼의 크기와 콧구멍의 각도가 자연스럽습니다.'
    },
    lipAnalysis: {
      shape: '자연스러운 입술 라인',
      volume: '적당한 볼륨감',
      corner: '미소를 머금은 입꼬리',
      detail: '입술의 두께와 너비가 얼굴과 잘 어울리며, 자연스러운 곡선이 매력적입니다. 입꼬리의 각도가 친근한 인상을 만듭니다.'
    },
    jawlineAnalysis: {
      shape: '조화로운 턱선',
      angle: '자연스러운 각도',
      definition: '뚜렷한 윤곽',
      detail: '턱선이 얼굴의 전체적인 균형을 완성하며, 측면에서 봤을 때 아름다운 실루엣을 만듭니다. 턱의 길이와 너비가 이상적입니다.'
    },
    faceShape: {
      overall: '조화로운 얼굴형',
      proportion: '황금비율에 가까운 비율',
      symmetry: '좌우 대칭적인 균형',
      detail: '이마, 눈, 코, 입, 턱의 비율이 서로 조화를 이루어 자연스럽고 아름다운 얼굴형을 만들어냅니다.'
    },
    uniqueFeatures: [
      '특별히 매력적인 눈빛의 깊이',
      '자연스럽게 우아한 미소',
      '균형 잡힌 전체적인 비율',
      '개성 있는 표정의 변화'
    ],
    beautyScore: {
      harmony: 95,
      uniqueness: 88,
      expressiveness: 92,
      overall: 91
    }
  };
};

// 얼굴 구조 전문 분석
const generateFaceStructureAnalysis = () => {
  return {
    measurements: {
      faceLength: '이상적인 길이',
      faceWidth: '균형 잡힌 너비',
      eyeDistance: '적정한 눈 간격',
      noseToLip: '조화로운 중안부',
      lipToChin: '자연스러운 하안부'
    },
    angles: {
      profileAngle: '우아한 옆모습',
      nasalAngle: '아름다운 코 각도',
      jawAngle: '매력적인 턱 각도'
    },
    skinAnalysis: {
      texture: '부드러운 피부 질감',
      tone: '고른 피부톤',
      luminosity: '자연스러운 광채'
    }
  };
};
const generateSeasonalColors = (faceType = '고양이상') => {
  const seasonalData = {
    '고양이상': { season: 'Winter', colors: ['Deep Blue', 'Crimson', 'Pure White', 'Black'], description: '강렬하고 대조적인 색상이 신비로운 매력을 강조합니다.' },
    '강아지상': { season: 'Spring', colors: ['Coral Pink', 'Warm Yellow', 'Light Green', 'Ivory'], description: '따뜻하고 밝은 색상이 친근한 이미지를 부각시킵니다.' },
    '사슴상': { season: 'Summer', colors: ['Soft Pink', 'Lavender', 'Cool Blue', 'Silver Gray'], description: '부드럽고 쿨한 색상이 우아한 분위기를 연출합니다.' },
    '토끼상': { season: 'Spring', colors: ['Peach', 'Light Yellow', 'Mint Green', 'Cream'], description: '사랑스럽고 부드러운 색상이 귀여운 매력을 돋보이게 합니다.' },
    '여우상': { season: 'Autumn', colors: ['Burgundy', 'Golden Brown', 'Deep Orange', 'Olive Green'], description: '깊고 성숙한 색상이 카리스마를 강조합니다.' }
  };
  return seasonalData[faceType as keyof typeof seasonalData] || seasonalData['고양이상'];
};

const generateFashionStyle = (faceType: string) => {
  const fashionData = {
    '고양이상': {
      style: 'Sophisticated Chic',
      items: ['블랙 터틀넥', '슬림핏 팬츠', '포인트 액세서리', '하이힐 부츠'],
      brands: ['COS', 'Acne Studios', 'Theory', 'Saint Laurent'],
      description: '깔끔하고 세련된 미니멀 스타일이 완벽합니다.'
    },
    '강아지상': {
      style: 'Casual Cute',
      items: ['니트 스웨터', '데님', '스니커즈', '크로스백'],
      brands: ['Uniqlo', '무지', 'Zara', 'Nike'],
      description: '편안하고 친근한 캐주얼 스타일이 잘 어울립니다.'
    },
    '사슴상': {
      style: 'Elegant Classic',
      items: ['플레어 원피스', '트렌치 코트', '펌프스', '진주 액세서리'],
      brands: ['Burberry', 'Max Mara', 'Chanel', 'Dior'],
      description: '클래식하고 우아한 페미닌 스타일이 매력적입니다.'
    },
    '토끼상': {
      style: 'Sweet Romantic',
      items: ['플로럴 원피스', '카디건', '플랫슈즈', '미니 백'],
      brands: ['로맨틱크라운', '스타일난다', 'H&M', '올리브영'],
      description: '달콤하고 로맨틱한 스타일이 사랑스럽습니다.'
    },
    '여우상': {
      style: 'Bold Chic',
      items: ['레더 자켓', '타이트 스커트', '하이힐', '스테이트먼트 주얼리'],
      brands: ['Alexander Wang', 'Balenciaga', 'YSL', 'Versace'],
      description: '강렬하고 시크한 스타일이 카리스마를 부각시킵니다.'
    }
  };
  return fashionData[faceType as keyof typeof fashionData];
};

const generateCareerSuggestions = () => {
  const careerMap: Record<string, {jobs: string[], reasons: string[]}> = {
    '독립적': {
      jobs: ['프리랜서', '컨설턴트', 'CEO'],
      reasons: ['자유로운 근무 환경에서 창의성을 발휘할 수 있습니다', '다양한 프로젝트를 통해 성장할 수 있는 기회가 많습니다', '자신만의 비즈니스 철학을 실현할 수 있습니다']
    },
    '신비로운': {
      jobs: ['예술가', '작가', '심리학자'],
      reasons: ['내면의 깊은 영감을 작품으로 표현할 수 있습니다', '상상력과 창의력을 통해 새로운 세계를 만들어낼 수 있습니다', '인간의 마음과 행동의 신비를 탐구할 수 있습니다']
    },
    '친근한': {
      jobs: ['교사', '간호사', '상담사'],
      reasons: ['따뜻한 성격으로 학생들에게 좋은 영향을 줄 수 있습니다', '환자들을 돌보며 보람을 느낄 수 있습니다', '사람들의 고민을 들어주며 도움을 줄 수 있습니다']
    },
    '충실한': {
      jobs: ['공무원', '회계사', '변호사'],
      reasons: ['안정적인 환경에서 성실하게 업무를 수행할 수 있습니다', '정확성과 신뢰성이 요구되는 일에 적합합니다', '정의감과 책임감을 바탕으로 사회에 기여할 수 있습니다']
    },
    '우아한': {
      jobs: ['외교관', '브랜드 매니저', '큐레이터'],
      reasons: ['국가 간 관계에서 품격 있는 소통을 할 수 있습니다', '브랜드의 세련된 이미지를 만들어나갈 수 있습니다', '예술품과 문화의 가치를 사람들에게 전달할 수 있습니다']
    },
    '지적인': {
      jobs: ['연구원', '교수', '저널리스트'],
      reasons: ['깊이 있는 연구를 통해 새로운 지식을 발견할 수 있습니다', '학문적 지식을 후학들에게 전수할 수 있습니다', '사회 현상을 분석하고 진실을 알릴 수 있습니다']
    },
    '발랄한': {
      jobs: ['방송인', '이벤트 플래너', '마케터'],
      reasons: ['밝은 에너지로 시청자들에게 즐거움을 줄 수 있습니다', '창의적인 아이디어로 특별한 경험을 만들어낼 수 있습니다', '트렌드를 파악하고 소비자의 마음을 움직일 수 있습니다']
    },
    '사랑스러운': {
      jobs: ['유치원 교사', '펫샵 운영', '베이커리 사장'],
      reasons: ['아이들의 순수한 마음을 이해하고 성장을 도울 수 있습니다', '동물들과 교감하며 생명의 소중함을 느낄 수 있습니다', '달콤한 빵으로 사람들에게 행복을 전할 수 있습니다']
    },
    '매혹적': {
      jobs: ['모델', '배우', '브랜드 앰버서더'],
      reasons: ['독특한 매력으로 패션계에 새로운 바람을 일으킬 수 있습니다', '다양한 역할을 통해 감정적 깊이를 표현할 수 있습니다', '제품의 가치를 효과적으로 어필할 수 있습니다']
    },
    '카리스마틱': {
      jobs: ['정치인', '경영진', '세일즈 디렉터'],
      reasons: ['리더십으로 사회 변화를 이끌어낼 수 있습니다', '조직을 성공으로 이끄는 비전을 제시할 수 있습니다', '설득력 있는 커뮤니케이션으로 성과를 달성할 수 있습니다']
    }
  };
  
  const defaultTraits = ['창의적', '친근한', '지적인'];
  const allJobs: {job: string, reason: string}[] = [];
  defaultTraits.forEach(trait => {
    const careerData = careerMap[trait];
    if (careerData) {
      careerData.jobs.forEach((job, index) => {
        allJobs.push({job, reason: careerData.reasons[index] || '당신의 성격에 잘 맞는 직업입니다.'});
      });
    }
  });
  
  const uniqueJobs = Array.from(new Map(allJobs.map(item => [item.job, item])).values());
  
  return {
    primary: uniqueJobs.slice(0, 3),
    secondary: uniqueJobs.slice(3, 6),
    description: `${defaultTraits.join(', ')} 성향을 가진 당신에게 최적화된 직업 추천입니다. 각 직업은 당신의 고유한 특성을 최대한 활용할 수 있도록 선별되었습니다.`
  };
};

const generateBeautyTips = (faceType: string) => {
  const beautyData = {
    '고양이상': {
      makeup: ['스모키 아이 메이크업', '윙 아이라이너', '누드 립', '하이라이터로 광채'],
      hairstyle: ['긴 생머리', '웨이브 헤어', '앞머리 없는 스타일'],
      accessories: ['큰 귀걸이', '레이어드 목걸이', '선글라스']
    },
    '강아지상': {
      makeup: ['내추럴 메이크업', '코랄 블러셔', '틴트 립', '브라운 아이섀도'],
      hairstyle: ['단발머리', '컬 헤어', '귀여운 앞머리'],
      accessories: ['작은 스터드 귀걸이', '시계', '모자']
    },
    '사슴상': {
      makeup: ['그라데이션 아이섀도', '자연스러운 아이라인', '로즈 립', '은은한 블러셔'],
      hairstyle: ['롱 웨이브', '하프업', '옆가르마'],
      accessories: ['진주 귀걸이', '델리케이트 목걸이', '실크 스카프']
    },
    '토끼상': {
      makeup: ['또렷한 언더 아이라인', '핑크 블러셔', '글로시 립', '베이비핑크 아이섀도'],
      hairstyle: ['단발 보브', '트윈테일', '볼륨 컬'],
      accessories: ['리본 헤어핀', '하트 귀걸이', '미니 백']
    },
    '여우상': {
      makeup: ['강조된 윙 라이너', '브론저 컨투어링', '레드 립', '골드 아이섀도'],
      hairstyle: ['스트레이트 롱헤어', '사이드 파트', '슬릭백'],
      accessories: ['골드 주얼리', '체인 백', '포인트 선글라스']
    }
  };
  return beautyData[faceType as keyof typeof beautyData];
};

const generateArtStyle = (faceType: string) => {
  const artData = {
    '고양이상': {
      style: 'Surrealism',
      artists: ['Salvador Dalí', 'René Magritte', 'Frida Kahlo'],
      description: '신비롭고 몽환적인 초현실주의가 당신의 신비로운 매력과 잘 어울립니다.'
    },
    '강아지상': {
      style: 'Impressionism',
      artists: ['Claude Monet', 'Pierre-Auguste Renoir', 'Edgar Degas'],
      description: '따뜻하고 친근한 인상주의 스타일이 당신의 밝은 에너지를 표현합니다.'
    },
    '사슴상': {
      style: 'Renaissance',
      artists: ['Leonardo da Vinci', 'Botticelli', 'Raphael'],
      description: '고전적이고 우아한 르네상스 미술이 당신의 세련된 아름다움과 완벽하게 조화됩니다.'
    },
    '토끼상': {
      style: 'Pop Art',
      artists: ['Andy Warhol', 'Roy Lichtenstein', 'Takashi Murakami'],
      description: '밝고 발랄한 팝아트가 당신의 사랑스러운 매력을 잘 표현합니다.'
    },
    '여우상': {
      style: 'Abstract Expressionism',
      artists: ['Jackson Pollock', 'Mark Rothko', 'Willem de Kooning'],
      description: '강렬하고 추상적인 표현주의가 당신의 카리스마틱한 면모를 드러냅니다.'
    }
  };
  return artData[faceType as keyof typeof artData];
};

const generateTravelDestinations = (traits: string[]) => {
  const destinationMap: Record<string, {destinations: {name: string, reason: string, highlights: string[]}[], generalReason: string}> = {
    '독립적': {
      destinations: [
        { name: '아이슬란드', reason: '혼자만의 시간을 즐기며 광활한 자연 속에서 내면을 탐구할 수 있습니다', highlights: ['오로라 관측', '온천욕', '빙하 트래킹'] },
        { name: '뉴질랜드', reason: '자유롭게 모험을 즐기며 독창적인 경험을 쌓을 수 있습니다', highlights: ['번지점프', '호빗 마을', '피오르드'] },
        { name: '캐나다', reason: '광대한 자연 속에서 자신만의 페이스로 여행할 수 있습니다', highlights: ['록키산맥', '메이플 시럽', '오로라'] }
      ],
      generalReason: '독립적인 성향에 맞춰 혼자서도 충분히 즐길 수 있는 곳들입니다.'
    },
    '신비로운': {
      destinations: [
        { name: '모로코', reason: '신비로운 사하라 사막과 고대 도시의 매력을 경험할 수 있습니다', highlights: ['사하라 사막', '마라케시', '리아드 호텔'] },
        { name: '인도', reason: '깊은 영성과 신비한 문화의 발원지에서 내면을 탐구할 수 있습니다', highlights: ['타지마할', '요가 수련', '갠지스 강'] },
        { name: '페루', reason: '고대 잉카 문명의 신비를 체험하며 영감을 얻을 수 있습니다', highlights: ['마추픽추', '나스카 라인', '쿠스코'] }
      ],
      generalReason: '신비로운 매력을 가진 당신에게 영감을 줄 신비한 여행지들입니다.'
    },
    '친근한': {
      destinations: [
        { name: '한국', reason: '따뜻한 인정과 맛있는 음식으로 마음이 편안해지는 곳입니다', highlights: ['한옥 체험', '한식 요리', '온천욕'] },
        { name: '일본', reason: '정중한 문화와 세심한 서비스로 편안한 여행이 가능합니다', highlights: ['온센', '사케 시음', '전통 료칸'] },
        { name: '태국', reason: '미소의 나라에서 현지인들의 따뜻함을 느낄 수 있습니다', highlights: ['태국 마사지', '코코넛 카레', '플로팅 마켓'] }
      ],
      generalReason: '친근한 성격에 맞춰 현지인들과 쉽게 어울릴 수 있는 여행지들입니다.'
    },
    '우아한': {
      destinations: [
        { name: '프랑스', reason: '예술과 문화의 중심지에서 세련된 라이프스타일을 경험할 수 있습니다', highlights: ['루브르 박물관', '와인 투어', '샹젤리제 거리'] },
        { name: '이탈리아', reason: '르네상스 예술과 로맨틱한 분위기에서 우아함을 만끽할 수 있습니다', highlights: ['피렌체 대성당', '베네치아 곤돌라', '토스카나 와이너리'] },
        { name: '오스트리아', reason: '클래식 음악과 황궁 문화의 품격을 느낄 수 있습니다', highlights: ['잘츠부르크', '비엔나 오페라', '쇤브룬 궁전'] }
      ],
      generalReason: '우아한 매력을 가진 당신에게 어울리는 품격 있는 여행지들입니다.'
    },
    '발랄한': {
      destinations: [
        { name: '브라질', reason: '열정적인 축제와 활기찬 문화에서 에너지를 충전할 수 있습니다', highlights: ['리우 카니발', '삼바 댄스', '이파네마 해변'] },
        { name: '멕시코', reason: '화려한 색깔과 신나는 음악으로 가득한 활기찬 여행을 즐길 수 있습니다', highlights: ['데킬라 투어', '마리아치', '치첸이트사'] },
        { name: '스페인', reason: '정열적인 플라멘코와 활기찬 밤 문화를 경험할 수 있습니다', highlights: ['플라멘코 쇼', '타파스 투어', '가우디 건축'] }
      ],
      generalReason: '발랄한 성격에 맞는 에너지 넘치는 활기찬 여행지들입니다.'
    },
    '매혹적': {
      destinations: [
        { name: '그리스', reason: '고대 신화의 무대에서 신비롭고 로맨틱한 순간을 만끽할 수 있습니다', highlights: ['산토리니 선셋', '아크로폴리스', '미코노스 파티'] },
        { name: '터키', reason: '동서양이 만나는 이국적인 매력과 화려한 문화를 체험할 수 있습니다', highlights: ['카파도키아 열기구', '블루 모스크', '터키시 바스'] },
        { name: '이집트', reason: '고대 파라오의 신비로운 문명과 사막의 장관을 경험할 수 있습니다', highlights: ['피라미드', '나일강 크루즈', '룩소르 신전'] }
      ],
      generalReason: '매혹적인 매력을 가진 당신에게 어울리는 신비로운 여행지들입니다.'
    }
  };
  
  const trait = traits[0]; // 첫 번째 특성 사용
  const selectedData = destinationMap[trait] || destinationMap['독립적'];
  
  return {
    destinations: selectedData.destinations,
    reason: selectedData.generalReason
  };
};

const generateLifePhilosophy = (faceType: string) => {
  const philosophyData = {
    '고양이상': {
      philosophy: '독립과 자아실현',
      motto: '"나다운 삶을 살자"',
      values: ['개성', '자유', '창의성', '독립성']
    },
    '강아지상': {
      philosophy: '소통과 화합',
      motto: '"함께할 때 더 행복하다"',
      values: ['우정', '신뢰', '배려', '소통']
    },
    '사슴상': {
      philosophy: '균형과 조화',
      motto: '"품격 있는 삶을 추구하자"',
      values: ['우아함', '지혜', '균형', '성숙함']
    },
    '토끼상': {
      philosophy: '사랑과 순수함',
      motto: '"순수한 마음으로 세상을 바라보자"',
      values: ['순수함', '사랑', '희망', '긍정']
    },
    '여우상': {
      philosophy: '도전과 성취',
      motto: '"한계를 뛰어넘자"',
      values: ['도전', '열정', '성취', '카리스마']
    }
  };
  return philosophyData[faceType as keyof typeof philosophyData];
};

const generateCompatibleTypes = (faceType: string) => {
  const compatibilityData = {
    '고양이상': {
      romantic: ['여우상', '사슴상'],
      friendship: ['고양이상', '토끼상'],
      business: ['여우상', '사슴상'],
      reasons: {
        romantic: '신비로운 매력끼리 서로를 이해하고 존중하며, 독립적인 성격이 서로의 공간을 배려합니다',
        friendship: '비슷한 독립성을 가지면서도 서로 다른 매력으로 좋은 균형을 이룹니다',
        business: '뛰어난 직감력과 창의성으로 혁신적인 아이디어를 만들어냅니다'
      }
    },
    '강아지상': {
      romantic: ['토끼상', '사슴상'],
      friendship: ['강아지상', '토끼상'],
      business: ['사슴상', '고양이상'],
      reasons: {
        romantic: '따뜻하고 친근한 성격이 서로를 편안하게 만들며, 서로를 아껴주는 마음이 깊습니다',
        friendship: '밝고 사교적인 성격으로 함께 있으면 항상 즐겁고 에너지가 넘칩니다',
        business: '신뢰할 수 있는 성격과 소통 능력으로 팀워크가 뛰어납니다'
      }
    },
    '사슴상': {
      romantic: ['고양이상', '강아지상'],
      friendship: ['사슴상', '고양이상'],
      business: ['여우상', '고양이상'],
      reasons: {
        romantic: '우아하고 세련된 매력이 서로를 존경하게 만들며, 지적인 대화를 즐깁니다',
        friendship: '품격 있는 관계를 유지하며 서로의 성장을 도와줍니다',
        business: '뛰어난 판단력과 균형감각으로 안정적인 성과를 만들어냅니다'
      }
    },
    '토끼상': {
      romantic: ['강아지상', '사슴상'],
      friendship: ['토끼상', '강아지상'],
      business: ['사슴상', '여우상'],
      reasons: {
        romantic: '순수하고 사랑스러운 매력이 서로를 더욱 소중히 여기게 만듭니다',
        friendship: '밝고 긍정적인 에너지로 함께하면 항상 행복한 시간을 보냅니다',
        business: '성실하고 꼼꼼한 성격으로 신뢰할 수 있는 파트너입니다'
      }
    },
    '여우상': {
      romantic: ['고양이상', '여우상'],
      friendship: ['고양이상', '여우상'],
      business: ['여우상', '사슴상'],
      reasons: {
        romantic: '강한 카리스마와 매력이 서로를 끌어당기며, 열정적인 관계를 만듭니다',
        friendship: '개성 강한 매력으로 서로를 이해하고 인정하는 특별한 우정을 쌓습니다',
        business: '뛰어난 리더십과 추진력으로 큰 성과를 이끌어냅니다'
      }
    }
  };
  return compatibilityData[faceType as keyof typeof compatibilityData];
};

// 새로운 창의적 분석 함수들
const generateMentalAge = (faceType: string) => {
  const ageMapping = {
    '고양이상': { base: 25, traits: ['독립적', '신비로운'] },
    '강아지상': { base: 22, traits: ['친근한', '순수한'] },
    '사슴상': { base: 28, traits: ['우아한', '지적인'] },
    '토끼상': { base: 20, traits: ['발랄한', '사랑스러운'] },
    '여우상': { base: 30, traits: ['매혹적', '카리스마틱'] }
  };
  
  const data = ageMapping[faceType as keyof typeof ageMapping];
  const mentalAge = data.base; // 기본 연령 사용
  
  return {
    age: mentalAge,
    description: `정신적으로 ${mentalAge}세의 에너지를 가지고 있습니다.`,
    traits: data.traits
  };
};

const generateSuperpower = (traits: string[]) => {
  const powers = {
    '독립적': { power: '텔레파시', description: '타인의 마음을 읽고 이해하는 능력', weakness: '감정적 과부하' },
    '신비로운': { power: '투명화', description: '원할 때 모습을 감출 수 있는 능력', weakness: '고립감' },
    '친근한': { power: '치유', description: '타인의 상처를 치유하는 능력', weakness: '자기 희생' },
    '순수한': { power: '시간 조작', description: '순간을 멈추고 되돌릴 수 있는 능력', weakness: '순진함' },
    '우아한': { power: '중력 조작', description: '우아하게 공중에 떠다니는 능력', weakness: '완벽주의' },
    '지적인': { power: '예지력', description: '미래를 내다보는 능력', weakness: '과도한 걱정' },
    '발랄한': { power: '에너지 방출', description: '긍정적 에너지를 전파하는 능력', weakness: '감정 기복' },
    '매혹적': { power: '마인드 컨트롤', description: '타인을 매혹시키는 능력', weakness: '신뢰 문제' },
    '카리스마틱': { power: '리더십 오라', description: '자연스럽게 사람들을 이끄는 능력', weakness: '외로움' }
  };
  
  const trait = traits[0]; // 첫 번째 특성 사용
  return powers[trait as keyof typeof powers] || powers['독립적'];
};

const generateAnimalSpirit = (faceType: string) => {
  const animals = {
    '고양이상': { animal: '흑표범', traits: ['우아함', '독립성', '신비로움'], message: '내면의 힘을 믿고 자신만의 길을 걸어가세요.' },
    '강아지상': { animal: '골든 리트리버', traits: ['충성심', '따뜻함', '친근함'], message: '당신의 순수한 마음이 많은 사람들에게 희망을 줍니다.' },
    '사슴상': { animal: '백록', traits: ['우아함', '지혜', '평화로움'], message: '자연과 조화를 이루며 내면의 평화를 찾으세요.' },
    '토끼상': { animal: '토끼', traits: ['민첩함', '직관력', '사랑스러움'], message: '당신의 순수함과 직감을 믿고 앞으로 나아가세요.' },
    '여우상': { animal: '은여우', traits: ['지혜', '교활함', '매력'], message: '당신의 지혜와 매력으로 세상을 변화시킬 수 있습니다.' }
  };
  
  return animals[faceType as keyof typeof animals];
};

const generateDreamJob = (traits: string[]) => {
  const jobs = {
    '독립적': { job: '소설가', reason: '혼자만의 세계에서 창작할 수 있는', skills: ['창의력', '집중력', '상상력'] },
    '신비로운': { job: '점성술사', reason: '신비로운 분야에서 사람들을 도울 수 있는', skills: ['직감', '공감능력', '신비학'] },
    '친근한': { job: '상담사', reason: '사람들과 깊이 소통할 수 있는', skills: ['경청', '공감', '소통'] },
    '순수한': { job: '유치원 교사', reason: '순수한 마음으로 아이들을 가르칠 수 있는', skills: ['인내심', '창의력', '돌봄'] },
    '우아한': { job: '외교관', reason: '품격있게 국가간 관계를 조율할 수 있는', skills: ['협상력', '언어능력', '문화 이해'] },
    '지적인': { job: '연구원', reason: '깊이 있는 학문적 연구를 할 수 있는', skills: ['분석력', '논리력', '끈기'] },
    '발랄한': { job: '방송인', reason: '밝은 에너지로 사람들을 즐겁게 할 수 있는', skills: ['표현력', '유머', '소통력'] },
    '매혹적': { job: '배우', reason: '다양한 인물로 변신하여 사람들을 매혹시킬 수 있는', skills: ['연기력', '표현력', '감정몰입'] },
    '카리스마틱': { job: 'CEO', reason: '강력한 리더십으로 조직을 이끌 수 있는', skills: ['리더십', '결단력', '비전'] }
  };
  
  const trait = traits[0]; // 첫 번째 특성 사용
  return jobs[trait as keyof typeof jobs] || jobs['독립적'];
};

const generateMythicalCreature = (faceType: string) => {
  const creatures = {
    '고양이상': { creature: '스핑크스', description: '지혜와 신비로움을 간직한 고대의 수호자', element: '모래' },
    '강아지상': { creature: '유니콘', description: '순수함과 치유의 힘을 가진 전설의 존재', element: '빛' },
    '사슴상': { creature: '엘프', description: '우아하고 지혜로운 숲의 수호자', element: '바람' },
    '토끼상': { creature: '페어리', description: '사랑스럽고 마법적인 작은 요정', element: '꽃' },
    '여우상': { creature: '구미호', description: '매혹적이고 신비한 힘을 가진 영험한 존재', element: '달' }
  };
  
  return creatures[faceType as keyof typeof creatures];
};

const generateTimeOfDay = (traits: string[]) => {
  const times = {
    '독립적': { time: '새벽 4시', reason: '혼자만의 고요한 시간을 즐기는', energy: '내성적 에너지' },
    '친근한': { time: '오후 3시', reason: '따뜻한 햇살 아래 사람들과 만나는', energy: '사교적 에너지' },
    '우아한': { time: '저녁 7시', reason: '우아한 황혼의 아름다움과 닮은', energy: '차분한 에너지' },
    '발랄한': { time: '오전 10시', reason: '활기찬 하루의 시작을 알리는', energy: '역동적 에너지' },
    '신비로운': { time: '자정', reason: '신비로운 밤의 마법이 시작되는', energy: '신비한 에너지' },
    '매혹적': { time: '오후 9시', reason: '매혹적인 밤이 시작되는', energy: '관능적 에너지' }
  };
  
  const trait = traits[0]; // 첫 번째 특성 사용
  return times[trait as keyof typeof times] || times['독립적'];
};

const generateWeatherType = (faceType: string) => {
  const weathers = {
    '고양이상': { weather: '안개 낀 새벽', description: '신비롭고 몽환적인 분위기', mood: '사색적' },
    '강아지상': { weather: '맑은 봄날', description: '따뜻하고 화창한 날씨', mood: '즐거움' },
    '사슴상': { weather: '가을 단풍', description: '우아하고 차분한 계절', mood: '평온함' },
    '토끼상': { weather: '눈 내리는 겨울', description: '순수하고 아름다운 겨울 풍경', mood: '설렘' },
    '여우상': { weather: '번개 치는 밤', description: '강렬하고 드라마틱한 폭풍', mood: '열정적' }
  };
  
  return weathers[faceType as keyof typeof weathers];
};

const generateFlowerLanguage = (traits: string[]) => {
  const flowers = {
    '독립적': { flower: '백합', meaning: '순결하고 고귀한 영혼', color: '순백색' },
    '신비로운': { flower: '보라색 장미', meaning: '신비로운 사랑', color: '짙은 보라' },
    '친근한': { flower: '해바라기', meaning: '따뜻한 마음과 충성', color: '황금빛' },
    '순수한': { flower: '데이지', meaning: '순수한 마음', color: '흰색과 노랑' },
    '우아한': { flower: '작약', meaning: '부끄러워하는 아름다움', color: '연분홍' },
    '지적인': { flower: '아이비', meaning: '영원한 우정과 지혜', color: '진녹색' },
    '발랄한': { flower: '거베라', meaning: '희망과 기쁨', color: '밝은 주황' },
    '매혹적': { flower: '빨간 장미', meaning: '열정적인 사랑', color: '진홍색' },
    '카리스마틱': { flower: '모란', meaning: '왕의 꽃, 부귀영화', color: '자주색' }
  };
  
  const trait = traits[0]; // 첫 번째 특성 사용
  return flowers[trait as keyof typeof flowers] || flowers['독립적'];
};

const generateAstrologySign = (faceType: string) => {
  const astrologyMap: Record<string, {sign: string, constellation: string, traits: string[], luckyNumbers: number[], description: string}> = {
    '고양이상': {
      sign: '전갈자리',
      constellation: 'Scorpio',
      traits: ['강한 의지력', '직관력', '매혹적 기운', '독립성'],
      luckyNumbers: [8, 13, 21, 27],
      description: '신비로운 매력과 깊이 있는 통찰력을 가진 당신은 전갈자리의 에너지를 가지고 있습니다.'
    },
    '강아지상': {
      sign: '쌍둥이자리',
      constellation: 'Gemini',
      traits: ['사교적', '적응력', '호기심', '의사소통 능력'],
      luckyNumbers: [3, 7, 12, 16],
      description: '켜밝하고 친근한 성격의 당신은 쌍둥이자리의 자유로운 정신을 가지고 있습니다.'
    },
    '사슴상': {
      sign: '처녀자리',
      constellation: 'Virgo',
      traits: ['세심함', '완벽주의', '신중함', '분석력'],
      luckyNumbers: [6, 14, 23, 29],
      description: '우아하고 세련된 당신은 처녀자리의 완벽성과 깨끗함을 추구합니다.'
    },
    '토끼상': {
      sign: '물병자리',
      constellation: 'Aquarius',
      traits: ['창의적', '인도주의', '독창성', '미래 지향적'],
      luckyNumbers: [11, 22, 33, 44],
      description: '사랑스럽고 창의적인 당신은 물병자리의 혁신적 사고를 가지고 있습니다.'
    },
    '여우상': {
      sign: '사자자리',
      constellation: 'Leo',
      traits: ['리더십', '자신감', '창의력', '드라마틱'],
      luckyNumbers: [1, 5, 9, 19],
      description: '카리스마 넘치는 당신은 사자자리의 용기와 자신감을 가지고 있습니다.'
    }
  };
  
  return astrologyMap[faceType] || astrologyMap['강아지상'];
};

const generateElementType = (traits: string[] = ['친근한']) => {
  const elementMap: Record<string, {element: string, characteristics: string[], strength: string, weakness: string, description: string}> = {
    '독립적': {
      element: '불(Fire)',
      characteristics: ['열정적', '에너지 넘치는', '선도적', '용기 있는'],
      strength: '강한 의지력과 추진력',
      weakness: '성급함과 감정적 변화',
      description: '빨간 불꽃처럼 열정적이고 에너지가 넘칩니다. 강한 리더십으로 목표를 달성합니다.'
    },
    '신비로운': {
      element: '물(Water)',
      characteristics: ['꿈기는', '직관적', '역동적', '감정이 풍부한'],
      strength: '깊이 있는 직관력과 창의성',
      weakness: '기분 변화에 민감함',
      description: '긊은 바다처럼 다양한 감정과 직관력을 가지고 있습니다. 예술적 영감이 뚫어납니다.'
    },
    '친근한': {
      element: '토(Earth)',
      characteristics: ['안정적', '신뢰할 수 있는', '현실적', '누그러운'],
      strength: '인내력과 안정성',
      weakness: '변화에 대한 저항',
      description: '대지처럼 든든하고 신뢰할 수 있는 기운을 가지고 있습니다. 다른 사람들에게 안정감을 줍니다.'
    },
    '지적인': {
      element: '공기(Air)',
      characteristics: ['논리적', '소통 능력', '공상적', '자유로운'],
      strength: '논리적 사고와 소통 능력',
      weakness: '현실 도피 성향',
      description: '바람처럼 자유롭고 다양한 아이디어로 가듹합니다. 지적 호기심이 원동력입니다.'
    }
  };
  
  const primaryTrait = traits[0] || '친근한';
  let element = elementMap[primaryTrait];
  if (!element) {
    element = elementMap['친근한'];
  }
  
  return element;
};

const generateGemstoneGuide = (faceType: string) => {
  const gemstoneMap: Record<string, {primary: string, secondary: string[], healing: string[], description: string, benefits: string}> = {
    '고양이상': {
      primary: '블랙 다이아몬드',
      secondary: ['레드 가닛', '블랙 옵시디언'],
      healing: ['자신감 증진', '내면의 힘 발운', '부정적 에너지 차단'],
      description: '가장 강력한 보호석으로, 신비로운 매력을 더욱 돋보이게 합니다.',
      benefits: '남들이 가지지 못한 강한 의지력과 집중력을 발휘'
    },
    '강아지상': {
      primary: '로즈 쿼츠',
      secondary: ['미문석', '공깍석'],
      healing: ['무조건적 사랑', '친근함 증대', '따뜻한 인맥'],
      description: '사랑의 에너지를 전하며, 친근한 매력을 강화시킵니다.',
      benefits: '원만한 인간관계와 화목의 분위기를 만들어냄'
    },
    '사슴상': {
      primary: '아솠라이트',
      secondary: ['문스톤', '퍼리돇'],
      healing: ['마음의 평온', '우아함 배가', '직관력 강화'],
      description: '우아하고 세련된 기운을 더해 내면의 미인을 꿈껜어냅니다.',
      benefits: '내면의 아름다움과 고귀한 품격을 드러냄'
    },
    '토끼상': {
      primary: '핑크 쿠르문석',
      secondary: ['알렉산드라이트', '충중 오팩'],
      healing: ['사랑스러움 증대', '어린 마음', '연인 운 상승'],
      description: '사랑스럽고 매력적인 에너지로 모든 사람들을 매혹시킵니다.',
      benefits: '순수한 매력과 항상 행복한 기운을 유지'
    },
    '여우상': {
      primary: '루비',
      secondary: ['블랙 터말린', '블루 사파이어'],
      healing: ['카리스마 증대', '리더십 발휘', '성공 운 상승'],
      description: '외구적 아름다움과 내면의 강인함을 모두 가진 완벽한 보석입니다.',
      benefits: '지도력과 매력의 완벽한 조화, 사회적 성공'
    }
  };
  
  return gemstoneMap[faceType] || gemstoneMap['강아지상'];
};

const generateSocialPersonality = (traits: string[] = ['친근한']) => {
  const socialMap: Record<string, {type: string, strengths: string[], challenges: string[], advice: string, compatibility: string[]}> = {
    '독립적': {
      type: '독백수형',
      strengths: ['집중력 뚫어남', '자신만의 사고 체계', '방해받지 않는 업무 스타일'],
      challenges: ['팀워크 어려움', '타인의 의견 수용 어려움'],
      advice: '간학 협업을 통해 다른 사람들과의 경험도 쏌아보세요.',
      compatibility: ['카리스마틱형', '지적형', '친근형']
    },
    '친근한': {
      type: '소셜당골형',
      strengths: ['모든 사람과 친해짐', '팀의 분위기 메이커', '갈등 조율 능력'],
      challenges: ['자신의 의견 표현 어려움', '과도한 비위 맞촤기'],
      advice: '다른 사람들을 도우는 것도 좋지만, 자신의 마음도 소중히 여겨주세요.',
      compatibility: ['지적형', '독립형', '발랄형']
    },
    '카리스마틱': {
      type: '리더십형',
      strengths: ['다른 사람들을 이끄는 능력', '자신감 넘칠', '강한 전달력'],
      challenges: ['자존심 상처', '비판에 민감'],
      advice: '다른 사람들의 리더십도 인정하고 지원하는 마음을 가져보세요.',
      compatibility: ['독립형', '친근형', '지적형']
    }
  };
  
  const primaryTrait = traits[0] || '친근한';
  let social = socialMap[primaryTrait];
  if (!social) {
    social = socialMap['친근한'];
  }
  
  return social;
};

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [selectedGender, setSelectedGender] = useState<'male' | 'female'>('male');
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // hydration 이슈 방지
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 음악 검색 및 재생 함수
  const handlePlayMusic = (title: string, artist: string) => {
    const query = `${title} ${artist}`;
    const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    const spotifySearchUrl = `https://open.spotify.com/search/${encodeURIComponent(query)}`;
    
    // 사용자에게 선택지를 제공
    const userChoice = confirm(
      `"${title}" - ${artist}를 재생하시겠습니까?\n\n확인: YouTube에서 검색\n취소: Spotify에서 검색`
    );
    
    if (userChoice) {
      window.open(youtubeSearchUrl, '_blank');
    } else {
      window.open(spotifySearchUrl, '_blank');
    }
    
    setCurrentlyPlaying(`${title} - ${artist}`);
    
    // 3초 후 재생 상태 초기화
    setTimeout(() => {
      setCurrentlyPlaying(null);
    }, 3000);
  };

  const analyzeWithAI = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    setAnalysisStep('🔍 얼굴 감지 준비 중...');
    setAnalysisProgress(10);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      // 1단계: AI 모듈 로딩
      setAnalysisStep('🤖 AI 모델 로딩 중...');
      setAnalysisProgress(20);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const { extractFaceFeatures, classifyFaceType, getCelebrityMatches } = await import('../utils/faceAnalysis');
      
      // 2단계: 이미지 처리
      setAnalysisStep('🖼️ 이미지 분석 준비 중...');
      setAnalysisProgress(35);
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const img = document.createElement('img');
      img.crossOrigin = 'anonymous';
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = selectedImage;
      });

      // 3단계: 얼굴 특징 추출
      setAnalysisStep('🎯 얼굴 특징 분석 중...');
      setAnalysisProgress(50);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('AI 얼굴 분석 시작...');
      const features = await extractFaceFeatures(img);
      
      if (!features) {
        throw new Error('얼굴 특징을 추출할 수 없습니다.');
      }
      
      // 4단계: 얼굴형 분류
      setAnalysisStep('📊 얼굴형 분류 중...');
      setAnalysisProgress(65);
      await new Promise(resolve => setTimeout(resolve, 700));
      
      const analysis = classifyFaceType(features);
      
      // 5단계: 연예인 매칭
      setAnalysisStep('⭐ 닮은 연예인 찾는 중...');
      setAnalysisProgress(80);
      await new Promise(resolve => setTimeout(resolve, 900));
      
      const aiCelebrities = getCelebrityMatches(analysis.faceType, features, selectedGender);
      
      console.log('AI 분석 결과:', analysis);
      console.log('매칭된 연예인:', aiCelebrities);

      // AI 분석 결과를 사용하되, 성별에 따른 연예인 데이터 활용
      const faceData = {
        '고양이상': {
          description: '신비롭고 도도한 매력을 가진 당신! 큰 눈과 작은 입, 갸름한 턱선이 특징입니다.',
          celebrities: {
            male: ['이종석', '강동원', '공유', '이민호', '조던 바렛'],
            female: ['아이유', '태연', '크리스탈', '수지', '안젤리나 졸리']
          },
          traits: ['독립적', '신비로운', '섬세한', '직관적', '매력적']
        },
        '강아지상': {
          description: '친근하고 귀여운 매력! 동그란 눈과 따뜻한 미소가 사람들의 마음을 사로잡습니다.',
          celebrities: {
            male: ['박보검', '송중기', '윤계상', '지창욱', '톰 홀랜드'],
            female: ['아이린', '정채연', '박보영', '김유정', '엠마 스톤']
          },
          traits: ['친근한', '충실한', '순수한', '에너지 넘치는', '사교적']
        },
        '사슴상': {
          description: '우아하고 청순한 아름다움! 긴 목과 맑은 눈빛이 인상적입니다.',
          celebrities: {
            male: ['차은우', '남주혁', '이도현', '옹성우', '티모시 샬라메'],
            female: ['윤아', '손예진', '전지현', '김태희', '나탈리 포트만']
          },
          traits: ['우아한', '지적인', '차분한', '신중한', '세련된']
        },
        '토끼상': {
          description: '사랑스럽고 발랄한 매력! 통통한 볼과 작은 입이 귀여운 인상을 줍니다.',
          celebrities: {
            male: ['지민(BTS)', 'RM', '정국', '뷔(BTS)', '라이언 레이놀즈'],
            female: ['아이린', '설현', '조이', '유나', '아리아나 그란데']
          },
          traits: ['발랄한', '사랑스러운', '순진한', '활기찬', '애교 많은']
        },
        '여우상': {
          description: '매혹적이고 지적인 카리스마! 날카로운 눈매와 도도한 분위기가 인상적입니다.',
          celebrities: {
            male: ['이준기', '현빈', '장동건', '원빈', '마이클 패스벤더'],
            female: ['제니', '화사', '선미', '전지현', '스칼렛 요한슨']
          },
          traits: ['매혹적', '지적인', '카리스마틱', '독창적', '자신감 넘치는']
        }
      };

    const historicalEras = {
      '조선시대': '한복을 우아하게 입고 궁중에서 살았을 것 같은 당신. 책을 좋아하는 선비나 궁녀의 모습이 잘 어울릴 것 같습니다.',
      '르네상스': '화려한 드레스를 입고 귀족 사회에서 예술을 후원했을 당신. 레오나르도 다 빈치의 그림 모델이 되었을 것 같아요.',
      '빅토리아시대': '우아한 코르셋 드레스를 입고 영국 귀족으로 살았을 당신. 정원에서 차를 마시며 소설을 읽는 모습이 잘 어울려요.',
      '에도시대': '기모노를 단정하게 입고 일본 전통 문화를 즐겼을 당신. 다도나 꽃꽂이에 능숙했을 것 같습니다.',
      '로마시대': '흰색 토가를 입고 로마 황궁에서 지혜로운 조언을 했을 당신. 철학자나 정치가로 활동했을 것 같아요.',
      '중세시대': '성에서 살며 기사들에게 존경받았을 당신. 용감한 기사이거나 지혜로운 왕족이었을 것 같습니다.'
    };

    const emotions = ['행복', '평온', '설레임', '우울', '흥미진진', '로맨틱', '신비로운', '카리스마틱'];
    const luckyColors = ['로즈 골드', '딥 블루', '에메랄드 그린', '보라색', '핑크', '화이트', '블랙', '실버'];
    const compatibilities = ['고양이상', '강아지상', '사슴상', '토끼상', '여우상'];

    const lifeAdvices = [
      '당신의 독특한 매력을 자신있게 표현하세요. 남들과 다른 것이 바로 당신의 강점입니다!',
      '주변 사람들과의 소통을 늘려보세요. 당신의 따뜻함이 더 많은 사람들에게 전해질 거예요.',
      '새로운 도전을 두려워하지 마세요. 당신에게는 그것을 해낼 충분한 능력이 있습니다.',
      '자신만의 시간을 갖고 내면을 돌아보세요. 그 안에서 새로운 영감을 찾을 수 있을 거예요.',
      '당신의 직감을 믿고 따라가세요. 그것이 당신을 올바른 길로 인도할 것입니다.'
    ];

    // AI 분석 결과를 사용
    const selectedFaceData = faceData[analysis.faceType as keyof typeof faceData];
    
    const historicalEraKeys = Object.keys(historicalEras) as Array<keyof typeof historicalEras>;
    const randomEra = historicalEraKeys[0];
    
    const randomEmotion = emotions[0];
    const randomLuckyColor = luckyColors[0];
    const randomCompatibility = compatibilities[0];
    const randomAdvice = lifeAdvices[0];
    
    const playlists = {
      '행복': [
        { title: 'Happy', artist: 'Pharrell Williams', reason: '밝고 경쾌한 분위기' },
        { title: 'Good as Hell', artist: 'Lizzo', reason: '자신감 넘치는 에너지' },
        { title: '좋은 날', artist: 'IU', reason: '상쾌한 기분을 더해줄 곡' }
      ],
      '평온': [
        { title: 'Weightless', artist: 'Marconi Union', reason: '마음을 진정시키는 멜로디' },
        { title: '봄날', artist: 'BTS', reason: '따뜻하고 편안한 감성' },
        { title: 'River', artist: 'Joni Mitchell', reason: '자연스러운 힐링 사운드' }
      ],
      '설레임': [
        { title: 'Blinding Lights', artist: 'The Weeknd', reason: '두근거리는 신스 사운드' },
        { title: 'Dynamite', artist: 'BTS', reason: '설렘을 증폭시키는 비트' },
        { title: 'Love Yourself', artist: 'Justin Bieber', reason: '달콤한 로맨스 분위기' }
      ]
    };

    const randomPlaylist = playlists[randomEmotion as keyof typeof playlists] || playlists['행복'];

    // 추가 분석 데이터 생성
    const seasonalColors = generateSeasonalColors(analysis.faceType);
    const fashionStyle = generateFashionStyle(analysis.faceType);
    const careerSuggestions = generateCareerSuggestions();
    const beautyTips = generateBeautyTips(analysis.faceType);
    const artStyle = generateArtStyle(analysis.faceType);
    const travelDestinations = generateTravelDestinations(selectedFaceData.traits);
    const lifePhilosophy = generateLifePhilosophy(analysis.faceType);
    const compatibleTypes = generateCompatibleTypes(analysis.faceType);
    
    // 새로운 창의적 분석 데이터 생성
    const mentalAge = generateMentalAge(analysis.faceType);
    const superpower = generateSuperpower(selectedFaceData.traits);
    const animalSpirit = generateAnimalSpirit(analysis.faceType);
    const dreamJob = generateDreamJob(selectedFaceData.traits);
    const mythicalCreature = generateMythicalCreature(analysis.faceType);
    const timeOfDay = generateTimeOfDay(selectedFaceData.traits);
    const weatherType = generateWeatherType(analysis.faceType);
    const flowerLanguage = generateFlowerLanguage(selectedFaceData.traits);
    const astrologySign = generateAstrologySign(analysis.faceType);
    const elementType = generateElementType(selectedFaceData.traits);
    const gemstoneGuide = generateGemstoneGuide(analysis.faceType);
    const socialPersonality = generateSocialPersonality();
    
    // 얼굴 특징 상세 분석 생성
    const detailedFaceAnalysis = generateDetailedFaceAnalysis();
    const faceStructureAnalysis = generateFaceStructureAnalysis();

      // 6단계: 최종 결과 생성
      setAnalysisStep('✨ 분석 결과 완성 중...');
      setAnalysisProgress(95);
      await new Promise(resolve => setTimeout(resolve, 600));
      
      // 7단계: 완료
      setAnalysisStep('🎉 분석 완료!');
      setAnalysisProgress(100);
      await new Promise(resolve => setTimeout(resolve, 400));

      setResult({
        faceType: analysis.faceType,
        faceTypeDescription: `${selectedFaceData.description} (AI 신뢰도: ${analysis.confidence}%)`,
        celebrities: aiCelebrities.length > 0 ? aiCelebrities : selectedFaceData.celebrities[selectedGender],
        emotion: randomEmotion,
        historicalEra: randomEra,
        historicalDescription: historicalEras[randomEra],
        personalityTraits: selectedFaceData.traits,
        lifeAdvice: randomAdvice,
        luckyColor: randomLuckyColor,
        compatibility: `${randomCompatibility}과 99% 궁합!`,
        playlist: randomPlaylist,
        seasonalColors,
        fashionStyle,
        careerSuggestions,
        beautyTips,
        artStyle,
        travelDestinations,
        lifePhilosophy,
        compatibleTypes,
        mentalAge,
        superpower,
        animalSpirit,
        dreamJob,
        mythicalCreature,
        timeOfDay,
        weatherType,
        flowerLanguage,
        astrologySign,
        elementType,
        gemstoneGuide,
        socialPersonality,
        detailedFaceAnalysis,
        faceStructureAnalysis
      });

    } catch (error) {
      console.error('AI 분석 오류:', error);
      alert(`AI 분석 실패: ${error instanceof Error ? error.message : '알 수 없는 오류'}`);
      
      // 오류 시 기본 시뮬레이션 실행
      await mockAnalyze();
    } finally {
      setIsAnalyzing(false);
      setAnalysisStep('');
      setAnalysisProgress(0);
    }
  };

  // 백업용 시뮬레이션 함수
  const mockAnalyze = async () => {
    // 기존 시뮬레이션 코드 유지
    const faceData = {
      '고양이상': {
        description: '신비롭고 도도한 매력을 가진 당신! 큰 눈과 작은 입, 갸름한 턱선이 특징입니다.',
        celebrities: ['아이유', '태연', '크리스탈', '수지', '안젤리나 졸리'],
        traits: ['독립적', '신비로운', '섬세한', '직관적', '매력적']
      },
      '강아지상': {
        description: '친근하고 귀여운 매력! 동그란 눈과 따뜻한 미소가 사람들의 마음을 사로잡습니다.',
        celebrities: ['박보검', '송중기', '아이린', '정채연', '톰 홀랜드'],
        traits: ['친근한', '충실한', '순수한', '에너지 넘치는', '사교적']
      },
      '사슴상': {
        description: '우아하고 청순한 아름다움! 긴 목과 맑은 눈빛이 인상적입니다.',
        celebrities: ['윤아', '임윤아', '손예진', '전지현', '나탈리 포트만'],
        traits: ['우아한', '지적인', '차분한', '신중한', '세련된']
      },
      '토끼상': {
        description: '사랑스럽고 발랄한 매력! 통통한 볼과 작은 입이 귀여운 인상을 줍니다.',
        celebrities: ['아이린', '설현', '지민', 'RM', '엠마 스톤'],
        traits: ['발랄한', '사랑스러운', '순진한', '활기찬', '애교 많은']
      },
      '여우상': {
        description: '매혹적이고 지적인 카리스마! 날카로운 눈매와 도도한 분위기가 인상적입니다.',
        celebrities: ['제니', '화사', '선미', '크리스 에반스', '스칼렛 요한슨'],
        traits: ['매혹적', '지적인', '카리스마틱', '독창적', '자신감 넘치는']
      }
    };

    const historicalEras = {
      '조선시대': '한복을 우아하게 입고 궁중에서 살았을 것 같은 당신. 책을 좋아하는 선비나 궁녀의 모습이 잘 어울릴 것 같습니다.',
      '르네상스': '화려한 드레스를 입고 귀족 사회에서 예술을 후원했을 당신. 레오나르도 다 빈치의 그림 모델이 되었을 것 같아요.',
      '빅토리아시대': '우아한 코르셋 드레스를 입고 영국 귀족으로 살았을 당신. 정원에서 차를 마시며 소설을 읽는 모습이 잘 어울려요.',
      '에도시대': '기모노를 단정하게 입고 일본 전통 문화를 즐겼을 당신. 다도나 꽃꽂이에 능숙했을 것 같습니다.',
      '로마시대': '흰색 토가를 입고 로마 황궁에서 지혜로운 조언을 했을 당신. 철학자나 정치가로 활동했을 것 같아요.',
      '중세시대': '성에서 살며 기사들에게 존경받았을 당신. 용감한 기사이거나 지혜로운 왕족이었을 것 같습니다.'
    };

    const emotions = ['행복', '평온', '설레임', '우울', '흥미진진', '로맨틱', '신비로운', '카리스마틱'];
    const luckyColors = ['로즈 골드', '딥 블루', '에메랄드 그린', '보라색', '핑크', '화이트', '블랙', '실버'];
    const compatibilities = ['고양이상', '강아지상', '사슴상', '토끼상', '여우상'];

    const lifeAdvices = [
      '당신의 독특한 매력을 자신있게 표현하세요. 남들과 다른 것이 바로 당신의 강점입니다!',
      '주변 사람들과의 소통을 늘려보세요. 당신의 따뜻함이 더 많은 사람들에게 전해질 거예요.',
      '새로운 도전을 두려워하지 마세요. 당신에게는 그것을 해낼 충분한 능력이 있습니다.',
      '자신만의 시간을 갖고 내면을 돌아보세요. 그 안에서 새로운 영감을 찾을 수 있을 거예요.',
      '당신의 직감을 믿고 따라가세요. 그것이 당신을 올바른 길로 인도할 것입니다.'
    ];

    const faceTypeKeys = Object.keys(faceData) as Array<keyof typeof faceData>;
    const randomFaceType = faceTypeKeys[0];
    const selectedFaceData = faceData[randomFaceType];
    
    const historicalEraKeys = Object.keys(historicalEras) as Array<keyof typeof historicalEras>;
    const randomEra = historicalEraKeys[0];
    
    const randomEmotion = emotions[0];
    const randomLuckyColor = luckyColors[0];
    const randomCompatibility = compatibilities[0];
    const randomAdvice = lifeAdvices[0];

    const playlists = {
      '행복': [
        { title: 'Happy', artist: 'Pharrell Williams', reason: '밝고 경쾌한 분위기' },
        { title: 'Good as Hell', artist: 'Lizzo', reason: '자신감 넘치는 에너지' },
        { title: '좋은 날', artist: 'IU', reason: '상쾌한 기분을 더해줄 곡' }
      ],
      '평온': [
        { title: 'Weightless', artist: 'Marconi Union', reason: '마음을 진정시키는 멜로디' },
        { title: '봄날', artist: 'BTS', reason: '따뜻하고 편안한 감성' },
        { title: 'River', artist: 'Joni Mitchell', reason: '자연스러운 힐링 사운드' }
      ],
      '설레임': [
        { title: 'Blinding Lights', artist: 'The Weeknd', reason: '두근거리는 신스 사운드' },
        { title: 'Dynamite', artist: 'BTS', reason: '설렘을 증폭시키는 비트' },
        { title: 'Love Yourself', artist: 'Justin Bieber', reason: '달콤한 로맨스 분위기' }
      ]
    };

    const randomPlaylist = playlists[randomEmotion as keyof typeof playlists] || playlists['행복'];

    // 추가 분석 데이터 생성 (시뮬레이션)
    const seasonalColors = generateSeasonalColors(randomFaceType);
    const fashionStyle = generateFashionStyle(randomFaceType);
    const careerSuggestions = generateCareerSuggestions();
    const beautyTips = generateBeautyTips(randomFaceType);
    const artStyle = generateArtStyle(randomFaceType);
    const travelDestinations = generateTravelDestinations(selectedFaceData.traits);
    const lifePhilosophy = generateLifePhilosophy(randomFaceType);
    const compatibleTypes = generateCompatibleTypes(randomFaceType);
    
    // 새로운 창의적 분석 데이터 생성 (시뮬레이션)
    const mentalAge = generateMentalAge(randomFaceType);
    const superpower = generateSuperpower(selectedFaceData.traits);
    const animalSpirit = generateAnimalSpirit(randomFaceType);
    const dreamJob = generateDreamJob(selectedFaceData.traits);
    const mythicalCreature = generateMythicalCreature(randomFaceType);
    const timeOfDay = generateTimeOfDay(selectedFaceData.traits);
    const weatherType = generateWeatherType(randomFaceType);
    const flowerLanguage = generateFlowerLanguage(selectedFaceData.traits);
    const astrologySign = generateAstrologySign(randomFaceType);
    const elementType = generateElementType(selectedFaceData.traits);
    const gemstoneGuide = generateGemstoneGuide(randomFaceType);
    const socialPersonality = generateSocialPersonality(selectedFaceData.traits);

    setResult({
      faceType: randomFaceType,
      faceTypeDescription: selectedFaceData.description + ' (시뮬레이션 모드)',
      celebrities: (selectedFaceData.celebrities as unknown as Record<string, string[]>)[selectedGender],
      emotion: randomEmotion,
      historicalEra: randomEra,
      historicalDescription: historicalEras[randomEra],
      personalityTraits: selectedFaceData.traits,
      lifeAdvice: randomAdvice,
      luckyColor: randomLuckyColor,
      compatibility: `${randomCompatibility}과 99% 궁합!`,
      playlist: randomPlaylist,
      seasonalColors,
      fashionStyle,
      careerSuggestions,
      beautyTips,
      artStyle,
      travelDestinations,
      lifePhilosophy,
      compatibleTypes,
      mentalAge,
      superpower,
      animalSpirit,
      dreamJob,
      mythicalCreature,
      timeOfDay,
      weatherType,
      flowerLanguage,
      astrologySign,
      elementType,
      gemstoneGuide,
      socialPersonality
    });

    setIsAnalyzing(false);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (selectedImage) {
      analyzeWithAI();
    } else {
      fileInputRef.current?.click();
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-pink-800 via-purple-800 via-blue-800 via-indigo-800 via-green-800 to-yellow-800 relative overflow-hidden" style={{backgroundSize: '400% 400%', animation: 'gradientShift 10s ease infinite'}}>
      {/* 3D 홀로그램 배경 효과 */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-400/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-pink-400/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-purple-400/5 rounded-full blur-2xl animate-ping"></div>
      </div>
      
      {/* 플로팅 파티클 */}
      {isMounted && (
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>
      )}
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white animate-pulse" style={{textShadow: '0 0 20px rgba(255,255,255,0.8)', filter: 'drop-shadow(0 0 10px #ff00ff) drop-shadow(0 0 20px #00ffff)'}}>🎨 FaceMuse ✨</h1>
          </div>
          <p className="text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 via-blue-400 via-green-400 to-yellow-400 mt-4 text-lg font-bold animate-bounce">🤖 AI가 당신의 얼굴을 보고 완벽한 맞춤형 분석을 만들어드립니다! 🎵🕰️</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Upload Section */}
        <div className="text-center mb-12">
          <div className="inline-block p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl">
            {selectedImage ? (
              <div className="mb-6">
                <Image 
                  src={selectedImage} 
                  alt="Selected" 
                  width={192}
                  height={192}
                  className="w-48 h-48 object-cover rounded-xl mx-auto shadow-lg"
                />
              </div>
            ) : (
              <div className="mb-6">
                <div className="w-48 h-48 bg-white/5 border-2 border-dashed border-white/30 rounded-xl flex items-center justify-center mx-auto">
                  <Camera className="h-16 w-16 text-white/50" />
                </div>
              </div>
            )}

            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* 성별 선택 */}
            <div className="mb-6">
              <h3 className="text-white text-lg font-semibold mb-3 text-center">성별 선택</h3>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => {
                    setSelectedGender('male');
                    setResult(null); // 성별 변경 시 결과 초기화
                  }}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    selectedGender === 'male'
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-white/10 text-purple-200 hover:bg-white/20'
                  }`}
                >
                  👨 남성
                </button>
                <button
                  onClick={() => {
                    setSelectedGender('female');
                    setResult(null); // 성별 변경 시 결과 초기화
                  }}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    selectedGender === 'female'
                      ? 'bg-pink-500 text-white shadow-lg'
                      : 'bg-white/10 text-purple-200 hover:bg-white/20'
                  }`}
                >
                  👩 여성
                </button>
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="bg-gradient-to-r from-pink-500 via-purple-500 via-blue-500 to-green-500 hover:from-pink-600 hover:to-purple-600
                         text-white font-bold py-6 px-12 rounded-full shadow-2xl transform hover:scale-110 hover:rotate-3
                         transition-all duration-300 flex items-center space-x-3 mx-auto disabled:opacity-50 animate-pulse
                         text-xl border-4 border-white/30 backdrop-blur-sm"
              style={{boxShadow: '0 0 30px rgba(255,0,255,0.6), 0 0 60px rgba(0,255,255,0.4)'}}
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>✨ AI 분석 중... 🔮</span>
                </>
              ) : selectedImage ? (
                <>
                  <Zap className="h-5 w-5" />
                  <span>🤖 AI 분석 시작 🔥</span>
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5" />
                  <span>📸 사진 업로드 ✨</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {/* 사진 분석 화면 */}
        {isAnalyzing && selectedImage && (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-lg p-12 rounded-3xl border border-purple-300/30 text-center relative overflow-hidden">
              {/* 배경 애니메이션 */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 via-blue-500/10 to-green-500/10 animate-pulse"></div>
              
              <div className="relative z-10">
                {/* 사진 미리보기 */}
                <div className="mb-8">
                  <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-8 border-white/30 shadow-2xl animate-pulse">
                    <Image 
                      src={selectedImage} 
                      alt="분석 중인 사진" 
                      width={192}
                      height={192}
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>
                
                {/* 분석 단계 표시 */}
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-white mb-4 animate-bounce">🤖 AI 분석 진행 중...</h2>
                  <p className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 font-bold animate-pulse">
                    {analysisStep}
                  </p>
                </div>
                
                {/* 진행률 바 */}
                <div className="mb-8">
                  <div className="w-full bg-gray-700/50 rounded-full h-6 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-pink-500 via-purple-500 via-blue-500 to-green-500 rounded-full transition-all duration-500 ease-out animate-pulse"
                      style={{ width: `${analysisProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-white mt-2 font-bold text-xl">{analysisProgress}% 완료</p>
                </div>
                
                {/* 분석 단계들 */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  <div className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    analysisProgress >= 10 ? 'bg-green-500/20 border-green-400 text-green-300' : 'bg-gray-500/20 border-gray-500 text-gray-400'
                  }`}>
                    <div className="text-2xl mb-2">🔍</div>
                    <div className="text-sm font-bold">얼굴 감지</div>
                  </div>
                  <div className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    analysisProgress >= 50 ? 'bg-blue-500/20 border-blue-400 text-blue-300' : 'bg-gray-500/20 border-gray-500 text-gray-400'
                  }`}>
                    <div className="text-2xl mb-2">📊</div>
                    <div className="text-sm font-bold">특징 분석</div>
                  </div>
                  <div className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    analysisProgress >= 70 ? 'bg-purple-500/20 border-purple-400 text-purple-300' : 'bg-gray-500/20 border-gray-500 text-gray-400'
                  }`}>
                    <div className="text-2xl mb-2">🎭</div>
                    <div className="text-sm font-bold">얼굴상 분류</div>
                  </div>
                  <div className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    analysisProgress >= 85 ? 'bg-yellow-500/20 border-yellow-400 text-yellow-300' : 'bg-gray-500/20 border-gray-500 text-gray-400'
                  }`}>
                    <div className="text-2xl mb-2">⭐</div>
                    <div className="text-sm font-bold">연예인 매칭</div>
                  </div>
                </div>
                
                {/* 로딩 스피너 */}
                <div className="mt-8">
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mx-auto"></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {result && (
          <div className="space-y-8">
            {/* Main Analysis Results */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">🎭</div>
                <h2 className="text-3xl font-bold text-white mb-2">{result.faceType}</h2>
                <p className="text-lg text-purple-200">{result.faceTypeDescription}</p>
              </div>
            </div>

            {/* Detailed Analysis Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 닮은 연예인 TOP 5 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">⭐</div>
                  <h3 className="text-lg font-semibold text-white mb-3">닮은 연예인 TOP 5</h3>
                </div>
                <div className="space-y-2">
                  {result.celebrities.map((celebrity, index) => (
                    <div key={index} className="flex items-center justify-between text-purple-200">
                      <span className="text-pink-300 font-bold">{index + 1}.</span>
                      <span className="flex-1 ml-2">{celebrity}</span>
                      <span className="text-yellow-300">✨</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 역사적 시대 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2 group-hover:animate-bounce">🏛️</div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-yellow-200 transition-colors">{result.historicalEra}</h3>
                </div>
                <p className="text-sm text-purple-200 text-center leading-relaxed group-hover:text-purple-100">
                  {result.historicalDescription}
                </p>
              </div>

              {/* 성격 특징 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:border-pink-300/50 transition-all duration-500 hover:scale-105 hover:-rotate-1 hover:shadow-2xl group">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2 group-hover:animate-spin">💎</div>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-pink-200 transition-colors">성격 특징</h3>
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {result.personalityTraits.map((trait, index) => (
                    <span key={index} className="px-3 py-1 bg-pink-500/20 text-pink-200 rounded-full text-sm hover:bg-pink-400/30 hover:text-pink-100 hover:scale-110 transition-all duration-300 cursor-pointer">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* 현재 감정 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:border-yellow-300/50 transition-all duration-500 hover:scale-105 hover:rotate-2 hover:shadow-2xl group">
                <div className="text-center">
                  <div className="text-4xl mb-2 group-hover:animate-pulse">😊</div>
                  <h3 className="text-lg font-semibold text-white mb-2">현재 감정</h3>
                  <p className="text-2xl font-bold text-blue-300">{result.emotion}</p>
                </div>
              </div>

              {/* 행운의 색깔 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">🌈</div>
                  <h3 className="text-lg font-semibold text-white mb-2">행운의 색깔</h3>
                  <p className="text-xl font-bold text-yellow-300">{result.luckyColor}</p>
                </div>
              </div>

              {/* 궁합 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:border-green-300/50 transition-all duration-500 hover:scale-105 hover:-rotate-1 hover:shadow-2xl group">
                <div className="text-center">
                  <div className="text-4xl mb-2 group-hover:animate-bounce">💕</div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-200 transition-colors">최고 궁합</h3>
                  <p className="text-lg font-bold text-green-300 group-hover:text-green-100 group-hover:animate-pulse">{result.compatibility}</p>
                </div>
              </div>
            </div>

            {/* 인생 조언 */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:border-purple-300/50 transition-all duration-700 hover:scale-105 hover:rotate-1 hover:shadow-3xl group relative overflow-hidden">
              {/* 배경 애니메이션 효과 */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="text-center">
                  <div className="text-5xl mb-4 group-hover:animate-bounce">🔮</div>
                  <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-purple-200 transition-colors">당신을 위한 인생 조언</h3>
                  <p className="text-lg text-purple-200 leading-relaxed max-w-2xl mx-auto group-hover:text-purple-100">
                    {result.lifeAdvice}
                  </p>
                </div>
              </div>
            </div>

            {/* 상세 얼굴 특징 분석 */}
            {result.detailedFaceAnalysis && (
              <div className="bg-gradient-to-br from-purple-900/80 to-pink-900/80 backdrop-blur-lg p-8 rounded-3xl border border-purple-300/30 relative overflow-hidden">
                {/* 배경 효과 */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-blue-600/10 animate-pulse"></div>
                
                <div className="relative z-10">
                  <div className="text-center mb-8">
                    <div className="text-6xl mb-4">🔍</div>
                    <h2 className="text-3xl font-bold text-white mb-2">상세 얼굴 특징 분석</h2>
                    <p className="text-purple-200">AI가 분석한 당신의 얼굴 특징에 대한 전문적인 해석입니다</p>
                  </div>

                  {/* 업로드된 사진 다시 표시 */}
                  <div className="flex justify-center mb-8">
                    <div className="w-64 h-64 rounded-2xl overflow-hidden border-4 border-white/30 shadow-2xl">
                      <Image 
                        src={selectedImage || ''} 
                        alt="분석된 얼굴" 
                        width={256}
                        height={256}
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  </div>

                  {/* 얼굴 부위별 분석 */}
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* 눈 분석 */}
                    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:border-blue-300/50 transition-all duration-500 hover:scale-105 group">
                      <div className="flex items-center mb-4">
                        <div className="text-4xl mr-3 group-hover:animate-bounce">👁️</div>
                        <h3 className="text-xl font-bold text-white">눈 분석</h3>
                      </div>
                      <div className="space-y-2">
                        <p className="text-blue-200"><span className="font-semibold">형태:</span> {result.detailedFaceAnalysis.eyeAnalysis.shape}</p>
                        <p className="text-blue-200"><span className="font-semibold">눈빛:</span> {result.detailedFaceAnalysis.eyeAnalysis.color}</p>
                        <p className="text-blue-200"><span className="font-semibold">인상:</span> {result.detailedFaceAnalysis.eyeAnalysis.expression}</p>
                        <p className="text-blue-100 text-sm mt-3 leading-relaxed">{result.detailedFaceAnalysis.eyeAnalysis.detail}</p>
                      </div>
                    </div>

                    {/* 코 분석 */}
                    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:border-green-300/50 transition-all duration-500 hover:scale-105 group">
                      <div className="flex items-center mb-4">
                        <div className="text-4xl mr-3 group-hover:animate-bounce">👃</div>
                        <h3 className="text-xl font-bold text-white">코 분석</h3>
                      </div>
                      <div className="space-y-2">
                        <p className="text-green-200"><span className="font-semibold">형태:</span> {result.detailedFaceAnalysis.noseAnalysis.shape}</p>
                        <p className="text-green-200"><span className="font-semibold">콧대:</span> {result.detailedFaceAnalysis.noseAnalysis.bridge}</p>
                        <p className="text-green-200"><span className="font-semibold">코끝:</span> {result.detailedFaceAnalysis.noseAnalysis.tip}</p>
                        <p className="text-green-100 text-sm mt-3 leading-relaxed">{result.detailedFaceAnalysis.noseAnalysis.detail}</p>
                      </div>
                    </div>

                    {/* 입술 분석 */}
                    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:border-pink-300/50 transition-all duration-500 hover:scale-105 group">
                      <div className="flex items-center mb-4">
                        <div className="text-4xl mr-3 group-hover:animate-bounce">👄</div>
                        <h3 className="text-xl font-bold text-white">입술 분석</h3>
                      </div>
                      <div className="space-y-2">
                        <p className="text-pink-200"><span className="font-semibold">형태:</span> {result.detailedFaceAnalysis.lipAnalysis.shape}</p>
                        <p className="text-pink-200"><span className="font-semibold">볼륨:</span> {result.detailedFaceAnalysis.lipAnalysis.volume}</p>
                        <p className="text-pink-200"><span className="font-semibold">입꼬리:</span> {result.detailedFaceAnalysis.lipAnalysis.corner}</p>
                        <p className="text-pink-100 text-sm mt-3 leading-relaxed">{result.detailedFaceAnalysis.lipAnalysis.detail}</p>
                      </div>
                    </div>

                    {/* 턱선 분석 */}
                    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:border-yellow-300/50 transition-all duration-500 hover:scale-105 group">
                      <div className="flex items-center mb-4">
                        <div className="text-4xl mr-3 group-hover:animate-bounce">🫥</div>
                        <h3 className="text-xl font-bold text-white">턱선 분석</h3>
                      </div>
                      <div className="space-y-2">
                        <p className="text-yellow-200"><span className="font-semibold">형태:</span> {result.detailedFaceAnalysis.jawlineAnalysis.shape}</p>
                        <p className="text-yellow-200"><span className="font-semibold">각도:</span> {result.detailedFaceAnalysis.jawlineAnalysis.angle}</p>
                        <p className="text-yellow-200"><span className="font-semibold">윤곽:</span> {result.detailedFaceAnalysis.jawlineAnalysis.definition}</p>
                        <p className="text-yellow-100 text-sm mt-3 leading-relaxed">{result.detailedFaceAnalysis.jawlineAnalysis.detail}</p>
                      </div>
                    </div>
                  </div>

                  {/* 전체적인 얼굴형 분석 */}
                  <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 mb-6">
                    <div className="text-center">
                      <div className="text-5xl mb-4">🎨</div>
                      <h3 className="text-2xl font-bold text-white mb-4">전체 얼굴형 분석</h3>
                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <p className="text-purple-200 font-semibold">전체적인 형태</p>
                          <p className="text-white">{result.detailedFaceAnalysis.faceShape.overall}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-purple-200 font-semibold">비율</p>
                          <p className="text-white">{result.detailedFaceAnalysis.faceShape.proportion}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-purple-200 font-semibold">대칭성</p>
                          <p className="text-white">{result.detailedFaceAnalysis.faceShape.symmetry}</p>
                        </div>
                      </div>
                      <p className="text-purple-100 leading-relaxed">{result.detailedFaceAnalysis.faceShape.detail}</p>
                    </div>
                  </div>

                  {/* 특별한 매력 포인트 */}
                  <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 mb-6">
                    <div className="text-center">
                      <div className="text-4xl mb-4">✨</div>
                      <h3 className="text-xl font-bold text-white mb-4">당신만의 특별한 매력</h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {result.detailedFaceAnalysis.uniqueFeatures.map((feature: string, index: number) => (
                          <div key={index} className="bg-white/5 p-3 rounded-lg">
                            <p className="text-pink-200">{feature}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 매력 점수 */}
                  <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                    <div className="text-center">
                      <div className="text-5xl mb-4">🏆</div>
                      <h3 className="text-2xl font-bold text-white mb-6">AI 매력 점수</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-300">{result.detailedFaceAnalysis.beautyScore.harmony}</div>
                          <p className="text-blue-200 text-sm">조화도</p>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-300">{result.detailedFaceAnalysis.beautyScore.uniqueness}</div>
                          <p className="text-green-200 text-sm">독창성</p>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-pink-300">{result.detailedFaceAnalysis.beautyScore.expressiveness}</div>
                          <p className="text-pink-200 text-sm">표현력</p>
                        </div>
                        <div className="text-center">
                          <div className="text-4xl font-bold text-yellow-300">{result.detailedFaceAnalysis.beautyScore.overall}</div>
                          <p className="text-yellow-200 text-sm">종합 점수</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Playlist */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <Music className="h-6 w-6 text-pink-400" />
                <h3 className="text-2xl font-bold text-white">맞춤 플레이리스트</h3>
              </div>

              <div className="space-y-4">
                {result.playlist.map((song, index) => (
                  <div key={index} className="bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-white">{song.title}</h4>
                        <p className="text-gray-300 text-sm">{song.artist}</p>
                        <p className="text-gray-400 text-xs mt-1">{song.reason}</p>
                      </div>
                      <button 
                        onClick={() => handlePlayMusic(song.title, song.artist)}
                        className={`p-2 rounded-full transition-colors ${
                          currentlyPlaying === `${song.title} - ${song.artist}`
                            ? 'bg-green-500/30 animate-pulse'
                            : 'bg-pink-500/20 hover:bg-pink-500/30'
                        }`}
                      >
                        <Play className={`h-4 w-4 ${
                          currentlyPlaying === `${song.title} - ${song.artist}`
                            ? 'text-green-300'
                            : 'text-pink-300'
                        }`} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center space-x-4 mt-6">
                <button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 
                                 text-white font-semibold py-3 px-6 rounded-xl flex items-center space-x-2 transition-all">
                  <Heart className="h-4 w-4" />
                  <span>플레이리스트 저장</span>
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl 
                                 flex items-center space-x-2 border border-white/20 transition-all">
                  <Share2 className="h-4 w-4" />
                  <span>SNS 공유</span>
                </button>
              </div>
            </div>

            {/* 새로운 분석 결과들 */}
            {/* 계절 컬러 분석 */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">🌈</div>
                <h3 className="text-2xl font-bold text-white">퍼스널 컬러</h3>
              </div>
              <div className="text-center mb-4">
                <h4 className="text-xl font-semibold text-white mb-2">{result.seasonalColors.season} 타입</h4>
                <p className="text-purple-200 mb-4">{result.seasonalColors.description}</p>
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                {result.seasonalColors.colors.map((color, index) => (
                  <div key={index} className="bg-white/20 px-4 py-2 rounded-full">
                    <span className="text-white font-medium">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 패션 스타일 */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">👗</div>
                <h3 className="text-2xl font-bold text-white">패션 스타일</h3>
              </div>
              <div className="text-center mb-4">
                <h4 className="text-xl font-semibold text-white mb-2">{result.fashionStyle.style}</h4>
                <p className="text-purple-200 mb-4">{result.fashionStyle.description}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-lg font-semibold text-white mb-2">추천 아이템</h5>
                  <div className="space-y-1">
                    {result.fashionStyle.items.map((item, index) => (
                      <div key={index} className="text-purple-200">• {item}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-2">추천 브랜드</h5>
                  <div className="space-y-1">
                    {result.fashionStyle.brands.map((brand, index) => (
                      <div key={index} className="text-purple-200">• {brand}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 직업 추천 */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">💼</div>
                <h3 className="text-2xl font-bold text-white">맞춤 직업</h3>
              </div>
              <div className="text-center mb-4">
                <p className="text-purple-200 mb-4">{result.careerSuggestions.description}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h5 className="text-lg font-semibold text-white mb-3">🏆 1차 추천 직업</h5>
                  {result.careerSuggestions.primary.map((item, index) => (
                    <div key={index} className="bg-green-500/20 p-4 rounded-lg border border-green-400/30 hover:bg-green-500/30 transition-all">
                      <div className="text-green-300 font-bold text-lg mb-2">• {item.job}</div>
                      <p className="text-green-100 text-sm leading-relaxed">{item.reason}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  <h5 className="text-lg font-semibold text-white mb-3">💼 2차 추천 직업</h5>
                  {result.careerSuggestions.secondary.map((item, index) => (
                    <div key={index} className="bg-blue-500/20 p-4 rounded-lg border border-blue-400/30 hover:bg-blue-500/30 transition-all">
                      <div className="text-blue-300 font-bold text-lg mb-2">• {item.job}</div>
                      <p className="text-blue-100 text-sm leading-relaxed">{item.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 뷰티 팁 */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">💄</div>
                <h3 className="text-2xl font-bold text-white">뷰티 가이드</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <span className="mr-2">💋</span>메이크업
                  </h5>
                  <div className="space-y-1">
                    {result.beautyTips.makeup.map((tip, index) => (
                      <div key={index} className="text-purple-200 text-sm">• {tip}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <span className="mr-2">💇</span>헤어스타일
                  </h5>
                  <div className="space-y-1">
                    {result.beautyTips.hairstyle.map((style, index) => (
                      <div key={index} className="text-purple-200 text-sm">• {style}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <span className="mr-2">💎</span>액세서리
                  </h5>
                  <div className="space-y-1">
                    {result.beautyTips.accessories.map((accessory, index) => (
                      <div key={index} className="text-purple-200 text-sm">• {accessory}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 예술 스타일 매칭 */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">🎨</div>
                <h3 className="text-2xl font-bold text-white">예술 스타일</h3>
              </div>
              <div className="text-center mb-4">
                <h4 className="text-xl font-semibold text-white mb-2">{result.artStyle.style}</h4>
                <p className="text-purple-200 mb-4">{result.artStyle.description}</p>
              </div>
              <div className="text-center">
                <h5 className="text-lg font-semibold text-white mb-2">대표 작가들</h5>
                <div className="flex flex-wrap gap-2 justify-center">
                  {result.artStyle.artists.map((artist, index) => (
                    <span key={index} className="px-3 py-1 bg-indigo-500/20 text-indigo-200 rounded-full text-sm">
                      {artist}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 여행지 추천 */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-green-500/5 animate-pulse"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="text-4xl animate-bounce">✈️</div>
                  <h3 className="text-2xl font-bold text-white">맞춤 여행지</h3>
                </div>
                <div className="text-center mb-6">
                  <p className="text-purple-200 text-lg mb-6">{result.travelDestinations.reason}</p>
                </div>
                <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
                  {result.travelDestinations.destinations.map((destination, index) => (
                    <div key={index} className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 p-6 rounded-xl hover:scale-105 transition-transform duration-300 border border-white/20">
                      <div className="text-center mb-4">
                        <h4 className="text-2xl font-bold text-white mb-2">{destination.name}</h4>
                        <p className="text-purple-200 text-sm leading-relaxed">{destination.reason}</p>
                      </div>
                      <div className="space-y-2">
                        <h5 className="text-yellow-300 font-semibold text-sm mb-2">🌟 추천 경험</h5>
                        {destination.highlights.map((highlight, hIndex) => (
                          <div key={hIndex} className="flex items-center text-cyan-200 text-sm">
                            <span className="mr-2">•</span>
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 text-center">
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            try {
                              const destinationName = destination.name;
                              const searchQuery = `${destinationName} 여행 가이드 추천 명소 관광지`;
                              const url = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
                              console.log('여행 정보 검색:', destinationName, url);
                              
                              // 새 창에서 Google 검색 열기
                              const newWindow = window.open(url, '_blank');
                              if (!newWindow) {
                                // 팝업이 차단된 경우 현재 창에서 열기
                                window.location.href = url;
                              }
                            } catch (error) {
                              console.error('여행 정보 버튼 오류:', error);
                              alert(`여행 정보를 불러오는데 문제가 발생했습니다: ${error instanceof Error ? error.message : '알 수 없는 오류'}`);
                            }
                          }}
                          className="bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 hover:from-blue-500 hover:via-purple-500 hover:to-green-500 text-white px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-110 hover:rotate-2 shadow-lg hover:shadow-2xl animate-pulse cursor-pointer"
                        >
                          🌍 여행 정보 보기 ✨
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 인생 철학 */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">🤔</div>
                <h3 className="text-2xl font-bold text-white">인생 철학</h3>
              </div>
              <div className="text-center mb-6">
                <h4 className="text-xl font-semibold text-white mb-2">{result.lifePhilosophy.philosophy}</h4>
                <p className="text-2xl font-bold text-yellow-300 mb-4">{result.lifePhilosophy.motto}</p>
              </div>
              <div className="text-center">
                <h5 className="text-lg font-semibold text-white mb-3">핵심 가치</h5>
                <div className="flex flex-wrap gap-2 justify-center">
                  {result.lifePhilosophy.values.map((value, index) => (
                    <span key={index} className="px-3 py-1 bg-yellow-500/20 text-yellow-200 rounded-full">
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 새로운 창의적 분석 결과들 */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 정신 연령 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">🧠</div>
                  <h3 className="text-lg font-semibold text-white mb-2">정신 연령</h3>
                  <p className="text-3xl font-bold text-blue-300 mb-2">{result.mentalAge.age}세</p>
                  <p className="text-purple-200 text-sm">{result.mentalAge.description}</p>
                </div>
              </div>

              {/* 초능력 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">⚡</div>
                  <h3 className="text-lg font-semibold text-white mb-2">나의 초능력</h3>
                  <p className="text-xl font-bold text-purple-300 mb-2">{result.superpower.power}</p>
                  <p className="text-purple-200 text-sm mb-2">{result.superpower.description}</p>
                  <p className="text-red-300 text-xs">약점: {result.superpower.weakness}</p>
                </div>
              </div>

              {/* 수호동물 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">🦊</div>
                  <h3 className="text-lg font-semibold text-white mb-2">수호동물</h3>
                  <p className="text-xl font-bold text-orange-300 mb-2">{result.animalSpirit.animal}</p>
                  <p className="text-purple-200 text-xs leading-relaxed">{result.animalSpirit.message}</p>
                </div>
              </div>

              {/* 꿈의 직업 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">🌟</div>
                  <h3 className="text-lg font-semibold text-white mb-2">꿈의 직업</h3>
                  <p className="text-xl font-bold text-green-300 mb-1">{result.dreamJob.job}</p>
                  <p className="text-purple-200 text-sm mb-2">{result.dreamJob.reason}</p>
                  <div className="text-xs text-gray-300">
                    필요 스킬: {result.dreamJob.skills.join(', ')}
                  </div>
                </div>
              </div>

              {/* 신화 속 존재 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">🧚</div>
                  <h3 className="text-lg font-semibold text-white mb-2">신화 속 나</h3>
                  <p className="text-xl font-bold text-indigo-300 mb-2">{result.mythicalCreature.creature}</p>
                  <p className="text-purple-200 text-xs mb-1">{result.mythicalCreature.description}</p>
                  <p className="text-cyan-300 text-sm">원소: {result.mythicalCreature.element}</p>
                </div>
              </div>

              {/* 시간대 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">🕐</div>
                  <h3 className="text-lg font-semibold text-white mb-2">나의 시간</h3>
                  <p className="text-xl font-bold text-yellow-300 mb-2">{result.timeOfDay.time}</p>
                  <p className="text-purple-200 text-sm mb-1">{result.timeOfDay.reason} 시간</p>
                  <p className="text-orange-300 text-xs">{result.timeOfDay.energy}</p>
                </div>
              </div>

              {/* 날씨 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">🌤️</div>
                  <h3 className="text-lg font-semibold text-white mb-2">나를 닮은 날씨</h3>
                  <p className="text-xl font-bold text-sky-300 mb-2">{result.weatherType.weather}</p>
                  <p className="text-purple-200 text-sm mb-1">{result.weatherType.description}</p>
                  <p className="text-pink-300 text-xs">기분: {result.weatherType.mood}</p>
                </div>
              </div>

              {/* 꽃말 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">🌸</div>
                  <h3 className="text-lg font-semibold text-white mb-2">나의 꽃</h3>
                  <p className="text-xl font-bold text-pink-300 mb-2">{result.flowerLanguage.flower}</p>
                  <p className="text-purple-200 text-sm mb-1">{result.flowerLanguage.meaning}</p>
                  <p className="text-rose-300 text-xs">{result.flowerLanguage.color}</p>
                </div>
              </div>

              {/* 궁합 분석 */}
              <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                <div className="text-center">
                  <div className="text-4xl mb-2">💕</div>
                  <h3 className="text-lg font-semibold text-white mb-3">상세 궁합</h3>
                  <div className="space-y-4">
                    <div className="bg-white/5 p-3 rounded-lg">
                      <p className="text-red-300 text-sm font-semibold mb-1">💘 연애 궁합: {result.compatibleTypes.romantic.join(', ')}</p>
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg">
                      <p className="text-blue-300 text-sm font-semibold mb-1">👥 우정 궁합: {result.compatibleTypes.friendship.join(', ')}</p>
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg">
                      <p className="text-green-300 text-sm font-semibold mb-1">💼 비즈니스 궁합: {result.compatibleTypes.business.join(', ')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 새로운 창의적 분석 섹션 */}
            {/* 점성술 분석 */}
            <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 backdrop-blur-lg p-8 rounded-2xl border border-purple-300/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 animate-pulse"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="text-4xl animate-spin-slow">✨</div>
                  <h3 className="text-2xl font-bold text-white">점성술 분석</h3>
                </div>
                <div className="text-center mb-6">
                  <div className="bg-white/10 p-6 rounded-xl">
                    <div className="text-3xl mb-3">⭐</div>
                    <h4 className="text-xl font-bold text-white mb-2">{result.astrologySign.sign}</h4>
                    <p className="text-purple-200 text-sm mb-4">{result.astrologySign.constellation}</p>
                    <p className="text-purple-100">{result.astrologySign.description}</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-lg font-semibold text-white mb-3">특징</h5>
                    <div className="space-y-2">
                      {result.astrologySign.traits.map((trait, index) => (
                        <div key={index} className="text-purple-300">• {trait}</div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-lg font-semibold text-white mb-3">럭키 넘버</h5>
                    <div className="flex flex-wrap gap-2">
                      {result.astrologySign.luckyNumbers.map((number, index) => (
                        <div key={index} className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm font-bold">{number}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 원소 분석 */}
            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 backdrop-blur-lg p-8 rounded-2xl border border-emerald-300/30">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">🌍</div>
                <h3 className="text-2xl font-bold text-white">내 원소 타입</h3>
              </div>
              <div className="text-center mb-6">
                <div className="bg-white/10 p-6 rounded-xl">
                  <h4 className="text-2xl font-bold text-white mb-3">{result.elementType.element}</h4>
                  <p className="text-emerald-100 leading-relaxed">{result.elementType.description}</p>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h5 className="text-lg font-semibold text-white mb-2">특성</h5>
                  <div className="space-y-1">
                    {result.elementType.characteristics.map((char, index) => (
                      <div key={index} className="text-emerald-300 text-sm">• {char}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-2">강점</h5>
                  <p className="text-green-300 text-sm">{result.elementType.strength}</p>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-2">주의점</h5>
                  <p className="text-orange-300 text-sm">{result.elementType.weakness}</p>
                </div>
              </div>
            </div>

            {/* 보석 추천 */}
            <div className="bg-gradient-to-br from-pink-500/20 to-rose-500/20 backdrop-blur-lg p-8 rounded-2xl border border-pink-300/30">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">💎</div>
                <h3 className="text-2xl font-bold text-white">맞춤형 보석</h3>
              </div>
              <div className="text-center mb-6">
                <div className="bg-white/10 p-6 rounded-xl">
                  <h4 className="text-2xl font-bold text-white mb-3">{result.gemstoneGuide.primary}</h4>
                  <p className="text-pink-100 leading-relaxed mb-4">{result.gemstoneGuide.description}</p>
                  <div className="bg-gradient-to-r from-pink-600/20 to-rose-600/20 p-4 rounded-lg">
                    <p className="text-pink-200 text-sm font-medium">효과: {result.gemstoneGuide.benefits}</p>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3">보조 보석</h5>
                  <div className="space-y-2">
                    {result.gemstoneGuide.secondary.map((stone, index) => (
                      <div key={index} className="text-pink-300">• {stone}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3">힘링 효과</h5>
                  <div className="space-y-2">
                    {result.gemstoneGuide.healing.map((effect, index) => (
                      <div key={index} className="text-rose-300 text-sm">• {effect}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 사회적 성격 분석 */}
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-lg p-8 rounded-2xl border border-blue-300/30">
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">👥</div>
                <h3 className="text-2xl font-bold text-white">사회적 성격</h3>
              </div>
              <div className="text-center mb-6">
                <div className="bg-white/10 p-6 rounded-xl">
                  <h4 className="text-2xl font-bold text-white mb-3">{result.socialPersonality.type}</h4>
                  <p className="text-blue-100 leading-relaxed">{result.socialPersonality.advice}</p>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3">강점</h5>
                  <div className="space-y-2">
                    {result.socialPersonality.strengths.map((strength, index) => (
                      <div key={index} className="text-green-300 text-sm">✓ {strength}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3">도전 과제</h5>
                  <div className="space-y-2">
                    {result.socialPersonality.challenges.map((challenge, index) => (
                      <div key={index} className="text-orange-300 text-sm">⚠ {challenge}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-3">잘 맞는 타입</h5>
                  <div className="space-y-2">
                    {result.socialPersonality.compatibility.map((comp, index) => (
                      <div key={index} className="text-cyan-300 text-sm">♥ {comp}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Features */}
        {!result && !selectedImage && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-6 w-6 text-pink-300" />
              </div>
              <h3 className="font-semibold text-white mb-2">얼굴 분석</h3>
              <p className="text-gray-300 text-sm">AI가 당신의 얼굴 타입을 분석합니다</p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-6 w-6 text-purple-300" />
              </div>
              <h3 className="font-semibold text-white mb-2">감정 인식</h3>
              <p className="text-gray-300 text-sm">현재 기분을 정확하게 파악합니다</p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Music className="h-6 w-6 text-blue-300" />
              </div>
              <h3 className="font-semibold text-white mb-2">맞춤 음악</h3>
              <p className="text-gray-300 text-sm">당신만을 위한 완벽한 플레이리스트</p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Share2 className="h-6 w-6 text-green-300" />
              </div>
              <h3 className="font-semibold text-white mb-2">SNS 공유</h3>
              <p className="text-gray-300 text-sm">결과를 친구들과 쉽게 공유하세요</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-lg border-t border-white/10 mt-20">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center">
          <p className="text-gray-400 text-sm">
            Made with ❤️ using AI • FaceMuse 2025
          </p>
        </div>
      </footer>
      </div>
    </>
  );
}
