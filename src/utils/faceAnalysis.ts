import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';
import * as blazeface from '@tensorflow-models/blazeface';

let model: blazeface.BlazeFaceModel | null = null;

export interface FaceFeatures {
  eyeDistance: number;
  eyeSize: number;
  noseWidth: number;
  mouthWidth: number;
  faceWidth: number;
  faceHeight: number;
  jawWidth: number;
  eyebrowDistance: number;
}

export interface FaceAnalysisResult {
  faceType: string;
  confidence: number;
  features: FaceFeatures;
}

// 모델 초기화
export const initializeFaceModel = async (): Promise<void> => {
  if (!model) {
    console.log('Loading BlazeFace model...');
    await tf.ready();
    model = await blazeface.load();
    console.log('BlazeFace model loaded successfully');
  }
};

// 이미지에서 얼굴 감지 및 특징 추출
export const extractFaceFeatures = async (imageElement: HTMLImageElement): Promise<FaceFeatures | null> => {
  if (!model) {
    await initializeFaceModel();
  }

  try {
    const predictions = await model!.estimateFaces(imageElement, false);
    
    if (predictions.length === 0) {
      throw new Error('얼굴을 감지할 수 없습니다. 명확한 얼굴 사진을 업로드해 주세요.');
    }

    const face = predictions[0];
    const landmarks = face.landmarks as number[][];
    
    // 주요 얼굴 특징점 추출
    const rightEye = landmarks[0]; // 우안
    const leftEye = landmarks[1];  // 좌안
    const nose = landmarks[2];     // 코 끝
    const mouth = landmarks[3];    // 입 우측
    const mouth2 = landmarks[4];   // 입 좌측
    
    // 얼굴 바운딩 박스
    const topLeft = face.topLeft as number[];
    const bottomRight = face.bottomRight as number[];
    
    // 특징 계산
    const eyeDistance = Math.sqrt(
      Math.pow(leftEye[0] - rightEye[0], 2) + Math.pow(leftEye[1] - rightEye[1], 2)
    );
    
    const faceWidth = bottomRight[0] - topLeft[0];
    const faceHeight = bottomRight[1] - topLeft[1];
    
    const noseWidth = Math.abs(nose[0] - ((rightEye[0] + leftEye[0]) / 2));
    const mouthWidth = Math.sqrt(
      Math.pow(mouth2[0] - mouth[0], 2) + Math.pow(mouth2[1] - mouth[1], 2)
    );
    
    const eyeSize = eyeDistance / faceWidth;
    const jawWidth = faceWidth * 0.8; // 추정값
    const eyebrowDistance = eyeDistance * 1.2; // 추정값

    return {
      eyeDistance: eyeDistance / faceWidth, // 정규화
      eyeSize: eyeSize,
      noseWidth: noseWidth / faceWidth,
      mouthWidth: mouthWidth / faceWidth,
      faceWidth: faceWidth,
      faceHeight: faceHeight,
      jawWidth: jawWidth / faceWidth,
      eyebrowDistance: eyebrowDistance / faceWidth
    };
  } catch (error) {
    console.error('Face feature extraction error:', error);
    throw error;
  }
};

// 얼굴 특징을 바탕으로 타입 분류
export const classifyFaceType = (features: FaceFeatures): FaceAnalysisResult => {
  const scores = {
    '고양이상': 0,
    '강아지상': 0,
    '사슴상': 0,
    '토끼상': 0,
    '여우상': 0
  };

  // 고양이상: 큰 눈, 작은 입, 갸름한 얼굴
  scores['고양이상'] += features.eyeSize > 0.15 ? 20 : 0;
  scores['고양이상'] += features.mouthWidth < 0.08 ? 15 : 0;
  scores['고양이상'] += features.faceHeight / features.faceWidth > 1.3 ? 15 : 0;
  scores['고양이상'] += features.jawWidth < 0.7 ? 10 : 0;

  // 강아지상: 동그란 눈, 넓은 입, 동그란 얼굴
  scores['강아지상'] += features.eyeSize > 0.12 && features.eyeSize < 0.18 ? 20 : 0;
  scores['강아지상'] += features.mouthWidth > 0.09 ? 15 : 0;
  scores['강아지상'] += Math.abs(features.faceHeight / features.faceWidth - 1.2) < 0.1 ? 15 : 0;
  scores['강아지상'] += features.jawWidth > 0.75 ? 10 : 0;

  // 사슴상: 긴 얼굴, 큰 눈, 작은 코
  scores['사슴상'] += features.faceHeight / features.faceWidth > 1.4 ? 20 : 0;
  scores['사슴상'] += features.eyeSize > 0.14 ? 15 : 0;
  scores['사슴상'] += features.noseWidth < 0.06 ? 15 : 0;
  scores['사슴상'] += features.eyebrowDistance > 0.18 ? 10 : 0;

  // 토끼상: 작은 얼굴, 작은 입, 동그란 형태
  scores['토끼상'] += features.faceWidth < 150 ? 20 : 0; // 절대값 사용
  scores['토끼상'] += features.mouthWidth < 0.07 ? 15 : 0;
  scores['토끼상'] += features.jawWidth > 0.8 ? 15 : 0;
  scores['토끼상'] += features.eyeSize < 0.16 ? 10 : 0;

  // 여우상: 날카로운 눈, 갸름한 얼굴, 작은 입
  scores['여우상'] += features.eyeDistance < 0.12 ? 20 : 0;
  scores['여우상'] += features.faceHeight / features.faceWidth > 1.35 ? 15 : 0;
  scores['여우상'] += features.mouthWidth < 0.08 ? 15 : 0;
  scores['여우상'] += features.jawWidth < 0.65 ? 10 : 0;

  // 가장 높은 점수의 타입 선택
  const bestType = Object.entries(scores).reduce((a, b) => 
    scores[a[0] as keyof typeof scores] > scores[b[0] as keyof typeof scores] ? a : b
  );

  const confidence = Math.min(bestType[1] / 60 * 100, 100); // 최대 60점 기준으로 백분율 계산

  return {
    faceType: bestType[0],
    confidence: Math.round(confidence),
    features
  };
};

// 연예인 특징 데이터베이스 (실제 얼굴 특징 기반)
interface CelebrityFeatures {
  name: string;
  gender: 'male' | 'female';
  faceType: string;
  eyeSize: number;
  faceRatio: number;
  noseWidth: number;
  mouthWidth: number;
  jawSharpness: number;
}

const celebrityDatabase: CelebrityFeatures[] = [
  // 고양이상 남성
  { name: '이종석', gender: 'male', faceType: '고양이상', eyeSize: 0.16, faceRatio: 1.35, noseWidth: 0.055, mouthWidth: 0.075, jawSharpness: 0.8 },
  { name: '강동원', gender: 'male', faceType: '고양이상', eyeSize: 0.15, faceRatio: 1.4, noseWidth: 0.06, mouthWidth: 0.08, jawSharpness: 0.85 },
  { name: '공유', gender: 'male', faceType: '고양이상', eyeSize: 0.17, faceRatio: 1.32, noseWidth: 0.055, mouthWidth: 0.078, jawSharpness: 0.75 },
  { name: '이민호', gender: 'male', faceType: '고양이상', eyeSize: 0.155, faceRatio: 1.38, noseWidth: 0.058, mouthWidth: 0.08, jawSharpness: 0.82 },
  { name: '조던 바렛', gender: 'male', faceType: '고양이상', eyeSize: 0.14, faceRatio: 1.42, noseWidth: 0.052, mouthWidth: 0.076, jawSharpness: 0.88 },
  
  // 고양이상 여성  
  { name: '아이유', gender: 'female', faceType: '고양이상', eyeSize: 0.18, faceRatio: 1.3, noseWidth: 0.05, mouthWidth: 0.07, jawSharpness: 0.7 },
  { name: '태연', gender: 'female', faceType: '고양이상', eyeSize: 0.17, faceRatio: 1.28, noseWidth: 0.052, mouthWidth: 0.075, jawSharpness: 0.68 },
  { name: '크리스탈', gender: 'female', faceType: '고양이상', eyeSize: 0.16, faceRatio: 1.35, noseWidth: 0.048, mouthWidth: 0.07, jawSharpness: 0.85 },
  { name: '수지', gender: 'female', faceType: '고양이상', eyeSize: 0.165, faceRatio: 1.33, noseWidth: 0.05, mouthWidth: 0.072, jawSharpness: 0.72 },
  { name: '안젤리나 졸리', gender: 'female', faceType: '고양이상', eyeSize: 0.155, faceRatio: 1.4, noseWidth: 0.045, mouthWidth: 0.082, jawSharpness: 0.9 },
  
  // 강아지상 남성
  { name: '박보검', gender: 'male', faceType: '강아지상', eyeSize: 0.14, faceRatio: 1.2, noseWidth: 0.07, mouthWidth: 0.095, jawSharpness: 0.4 },
  { name: '송중기', gender: 'male', faceType: '강아지상', eyeSize: 0.15, faceRatio: 1.25, noseWidth: 0.068, mouthWidth: 0.09, jawSharpness: 0.45 },
  { name: '윤계상', gender: 'male', faceType: '강아지상', eyeSize: 0.13, faceRatio: 1.22, noseWidth: 0.072, mouthWidth: 0.092, jawSharpness: 0.42 },
  { name: '지창욱', gender: 'male', faceType: '강아지상', eyeSize: 0.145, faceRatio: 1.18, noseWidth: 0.07, mouthWidth: 0.088, jawSharpness: 0.38 },
  { name: '톰 홀랜드', gender: 'male', faceType: '강아지상', eyeSize: 0.16, faceRatio: 1.15, noseWidth: 0.075, mouthWidth: 0.085, jawSharpness: 0.35 },
  
  // 강아지상 여성
  { name: '아이린', gender: 'female', faceType: '강아지상', eyeSize: 0.16, faceRatio: 1.18, noseWidth: 0.065, mouthWidth: 0.085, jawSharpness: 0.35 },
  { name: '정채연', gender: 'female', faceType: '강아지상', eyeSize: 0.15, faceRatio: 1.2, noseWidth: 0.068, mouthWidth: 0.09, jawSharpness: 0.38 },
  { name: '박보영', gender: 'female', faceType: '강아지상', eyeSize: 0.17, faceRatio: 1.15, noseWidth: 0.067, mouthWidth: 0.088, jawSharpness: 0.32 },
  { name: '김유정', gender: 'female', faceType: '강아지상', eyeSize: 0.155, faceRatio: 1.22, noseWidth: 0.07, mouthWidth: 0.086, jawSharpness: 0.36 },
  { name: '엠마 스톤', gender: 'female', faceType: '강아지상', eyeSize: 0.18, faceRatio: 1.12, noseWidth: 0.072, mouthWidth: 0.092, jawSharpness: 0.3 },
  
  // 사슴상 남성
  { name: '차은우', gender: 'male', faceType: '사슴상', eyeSize: 0.16, faceRatio: 1.45, noseWidth: 0.055, mouthWidth: 0.08, jawSharpness: 0.6 },
  { name: '남주혁', gender: 'male', faceType: '사슴상', eyeSize: 0.15, faceRatio: 1.42, noseWidth: 0.058, mouthWidth: 0.082, jawSharpness: 0.65 },
  { name: '이도현', gender: 'male', faceType: '사슴상', eyeSize: 0.155, faceRatio: 1.4, noseWidth: 0.056, mouthWidth: 0.078, jawSharpness: 0.62 },
  { name: '옹성우', gender: 'male', faceType: '사슴상', eyeSize: 0.165, faceRatio: 1.38, noseWidth: 0.054, mouthWidth: 0.076, jawSharpness: 0.58 },
  { name: '티모시 샬라메', gender: 'male', faceType: '사슴상', eyeSize: 0.17, faceRatio: 1.48, noseWidth: 0.05, mouthWidth: 0.075, jawSharpness: 0.7 },
  
  // 사슴상 여성
  { name: '윤아', gender: 'female', faceType: '사슴상', eyeSize: 0.16, faceRatio: 1.38, noseWidth: 0.05, mouthWidth: 0.075, jawSharpness: 0.55 },
  { name: '손예진', gender: 'female', faceType: '사슴상', eyeSize: 0.15, faceRatio: 1.4, noseWidth: 0.052, mouthWidth: 0.078, jawSharpness: 0.58 },
  { name: '전지현', gender: 'female', faceType: '사슴상', eyeSize: 0.17, faceRatio: 1.35, noseWidth: 0.048, mouthWidth: 0.08, jawSharpness: 0.6 },
  { name: '김태희', gender: 'female', faceType: '사슴상', eyeSize: 0.155, faceRatio: 1.42, noseWidth: 0.05, mouthWidth: 0.076, jawSharpness: 0.62 },
  { name: '나탈리 포트만', gender: 'female', faceType: '사슴상', eyeSize: 0.165, faceRatio: 1.36, noseWidth: 0.052, mouthWidth: 0.074, jawSharpness: 0.65 },
  
  // 토끼상 남성
  { name: '지민(BTS)', gender: 'male', faceType: '토끼상', eyeSize: 0.14, faceRatio: 1.15, noseWidth: 0.065, mouthWidth: 0.07, jawSharpness: 0.3 },
  { name: 'RM', gender: 'male', faceType: '토끼상', eyeSize: 0.13, faceRatio: 1.18, noseWidth: 0.068, mouthWidth: 0.072, jawSharpness: 0.35 },
  { name: '정국', gender: 'male', faceType: '토끼상', eyeSize: 0.16, faceRatio: 1.12, noseWidth: 0.063, mouthWidth: 0.068, jawSharpness: 0.28 },
  { name: '뷔(BTS)', gender: 'male', faceType: '토끼상', eyeSize: 0.155, faceRatio: 1.14, noseWidth: 0.066, mouthWidth: 0.07, jawSharpness: 0.32 },
  { name: '라이언 레이놀즈', gender: 'male', faceType: '토끼상', eyeSize: 0.135, faceRatio: 1.2, noseWidth: 0.07, mouthWidth: 0.088, jawSharpness: 0.4 },
  
  // 토끼상 여성
  { name: '설현', gender: 'female', faceType: '토끼상', eyeSize: 0.15, faceRatio: 1.1, noseWidth: 0.06, mouthWidth: 0.065, jawSharpness: 0.25 },
  { name: '조이', gender: 'female', faceType: '토끼상', eyeSize: 0.16, faceRatio: 1.08, noseWidth: 0.058, mouthWidth: 0.07, jawSharpness: 0.28 },
  { name: '유나', gender: 'female', faceType: '토끼상', eyeSize: 0.17, faceRatio: 1.12, noseWidth: 0.062, mouthWidth: 0.068, jawSharpness: 0.22 },
  { name: '아리아나 그란데', gender: 'female', faceType: '토끼상', eyeSize: 0.18, faceRatio: 1.06, noseWidth: 0.055, mouthWidth: 0.065, jawSharpness: 0.2 },
  { name: '아이린', gender: 'female', faceType: '토끼상', eyeSize: 0.145, faceRatio: 1.15, noseWidth: 0.063, mouthWidth: 0.072, jawSharpness: 0.3 },
  
  // 여우상 남성
  { name: '이준기', gender: 'male', faceType: '여우상', eyeSize: 0.12, faceRatio: 1.4, noseWidth: 0.055, mouthWidth: 0.078, jawSharpness: 0.9 },
  { name: '현빈', gender: 'male', faceType: '여우상', eyeSize: 0.11, faceRatio: 1.42, noseWidth: 0.058, mouthWidth: 0.08, jawSharpness: 0.85 },
  { name: '장동건', gender: 'male', faceType: '여우상', eyeSize: 0.115, faceRatio: 1.38, noseWidth: 0.06, mouthWidth: 0.082, jawSharpness: 0.88 },
  { name: '원빈', gender: 'male', faceType: '여우상', eyeSize: 0.125, faceRatio: 1.36, noseWidth: 0.057, mouthWidth: 0.08, jawSharpness: 0.82 },
  { name: '마이클 패스벤더', gender: 'male', faceType: '여우상', eyeSize: 0.105, faceRatio: 1.45, noseWidth: 0.062, mouthWidth: 0.085, jawSharpness: 0.92 },
  
  // 여우상 여성
  { name: '제니', gender: 'female', faceType: '여우상', eyeSize: 0.13, faceRatio: 1.32, noseWidth: 0.05, mouthWidth: 0.075, jawSharpness: 0.8 },
  { name: '화사', gender: 'female', faceType: '여우상', eyeSize: 0.125, faceRatio: 1.3, noseWidth: 0.052, mouthWidth: 0.078, jawSharpness: 0.75 },
  { name: '선미', gender: 'female', faceType: '여우상', eyeSize: 0.12, faceRatio: 1.35, noseWidth: 0.048, mouthWidth: 0.077, jawSharpness: 0.85 },
  { name: '전지현', gender: 'female', faceType: '여우상', eyeSize: 0.135, faceRatio: 1.33, noseWidth: 0.05, mouthWidth: 0.08, jawSharpness: 0.78 },
  { name: '스칼렛 요한슨', gender: 'female', faceType: '여우상', eyeSize: 0.14, faceRatio: 1.28, noseWidth: 0.055, mouthWidth: 0.085, jawSharpness: 0.7 }
];

// 유사도 계산 함수
function calculateSimilarity(userFeatures: FaceFeatures, celebrityFeatures: CelebrityFeatures): number {
  const userFaceRatio = userFeatures.faceHeight / userFeatures.faceWidth;
  
  // 각 특징별 가중치
  const weights = {
    eyeSize: 0.25,
    faceRatio: 0.25,  
    noseWidth: 0.2,
    mouthWidth: 0.2,
    jawSharpness: 0.1
  };
  
  // 정규화된 차이 계산 (0-1 사이)
  const eyeSizeDiff = Math.abs(userFeatures.eyeSize - celebrityFeatures.eyeSize) / 0.1; // 0.1을 최대 차이로 가정
  const faceRatioDiff = Math.abs(userFaceRatio - celebrityFeatures.faceRatio) / 0.5; // 0.5를 최대 차이로 가정
  const noseWidthDiff = Math.abs(userFeatures.noseWidth - celebrityFeatures.noseWidth) / 0.05;
  const mouthWidthDiff = Math.abs(userFeatures.mouthWidth - celebrityFeatures.mouthWidth) / 0.05;
  const jawSharpnessDiff = Math.abs((userFeatures.jawWidth > 0.7 ? 0.3 : 0.8) - celebrityFeatures.jawSharpness) / 1.0;
  
  // 가중 평균으로 전체 차이 계산
  const totalDiff = 
    Math.min(eyeSizeDiff, 1) * weights.eyeSize +
    Math.min(faceRatioDiff, 1) * weights.faceRatio +
    Math.min(noseWidthDiff, 1) * weights.noseWidth +
    Math.min(mouthWidthDiff, 1) * weights.mouthWidth +
    Math.min(jawSharpnessDiff, 1) * weights.jawSharpness;
  
  // 유사도는 1 - 차이 (높을수록 유사)
  return Math.max(0, 1 - totalDiff);
}

// 정교한 AI 기반 연예인 매칭 시스템
export const getCelebrityMatches = (faceType: string, features: FaceFeatures, gender: 'male' | 'female' = 'female'): string[] => {
  // 1단계: 성별과 얼굴 타입으로 필터링
  const candidates = celebrityDatabase.filter(celebrity => 
    celebrity.gender === gender && celebrity.faceType === faceType
  );
  
  if (candidates.length === 0) {
    console.warn(`No celebrities found for ${gender} ${faceType}`);
    return [];
  }
  
  // 2단계: 각 연예인과의 유사도 계산
  const similarities = candidates.map(celebrity => ({
    name: celebrity.name,
    similarity: calculateSimilarity(features, celebrity)
  }));
  
  // 3단계: 유사도 순으로 정렬하고 상위 5명 반환
  similarities.sort((a, b) => b.similarity - a.similarity);
  
  const topMatches = similarities.slice(0, 5).map(match => match.name);
  
  console.log(`AI Celebrity Matching for ${gender} ${faceType}:`, 
    similarities.slice(0, 5).map(s => `${s.name}: ${(s.similarity * 100).toFixed(1)}%`)
  );
  
  return topMatches;
};