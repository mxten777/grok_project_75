# BizDocs - B2B SaaS 문서 자동화 플랫폼

<div align="center">
  <img src="https://img.shields.io/badge/React-19.2.0-blue" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-blue" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-7.x-646CFF" alt="Vite" />
  <img src="https://img.shields.io/badge/Firebase-10.x-orange" alt="Firebase" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4.0-38B2AC" alt="TailwindCSS" />
</div>

## 📋 프로젝트 개요

**BizDocs**는 B2B 기업을 위한 종합 문서 자동화 SaaS 플랫폼입니다. 견적서 생성부터 계약서 작성까지 비즈니스 문서의 전체 라이프사이클을 디지털화하여 업무 효율성을 극대화합니다.

### ✨ 주요 특징

- **📄 문서 자동화**: 견적서 → 발주서 → 계약서의 완전한 워크플로우
- **🎨 프리미엄 UI/UX**: 모던한 디자인과 직관적인 사용자 경험
- **📊 실시간 대시보드**: 비즈니스 인사이트와 데이터 시각화
- **🔒 보안 인증**: Firebase 기반 안전한 사용자 관리
- **📱 반응형 디자인**: 모든 디바이스에서 최적화된 경험
- **🌙 다크 모드**: 시력 보호와 사용자 편의성 고려

## 🚀 기능 목록

### 1. 사용자 관리
- Firebase Authentication 기반 로그인/회원가입
- 사용자 프로필 관리
- 세션 관리 및 자동 로그아웃

### 2. 견적서 관리
- 동적 품목 추가/수정/삭제
- 실시간 금액 계산
- PDF 생성 및 다운로드
- 상태 관리 (임시/검토중/확정/서명완료)

### 3. 발주서 관리
- 견적서 기반 자동 생성
- 공급업체 정보 관리
- 납기일 및 결제 조건 설정
- 상태 추적 (임시/진행중/확정/완료)

### 4. 계약서 관리
- 발주서 기반 자동 생성
- 조항 편집 및 관리
- 전자 서명 기능
- PDF 생성 및 저장

### 5. 대시보드
- 실시간 통계 및 KPI 표시
- 월별 매출 추이 차트
- 상태별 분포 분석
- 최근 활동 히스토리
- 실시간 검색 및 필터링
- 데이터 내보내기 기능

## 🛠️ 기술 스택

### Frontend
- **React 19.2.0** - UI 라이브러리
- **TypeScript 5.x** - 타입 안전성
- **Vite 7.x** - 빌드 도구 및 개발 서버
- **TailwindCSS 3.4.0** - 유틸리티 기반 CSS 프레임워크
- **Framer Motion** - 애니메이션 라이브러리
- **React Router DOM** - 클라이언트 사이드 라우팅
- **Recharts** - 데이터 시각화
- **Lucide React** - 아이콘 라이브러리

### Backend & Database
- **Firebase 10.x**
  - Authentication - 사용자 인증
  - Firestore - NoSQL 데이터베이스
  - Storage - 파일 저장 (향후 확장)

### 개발 도구
- **ESLint** - 코드 품질 검사
- **TypeScript Compiler** - 타입 검사
- **Prettier** - 코드 포맷팅

## 📁 프로젝트 구조

```
src/
├── components/           # React 컴포넌트
│   ├── Dashboard.tsx    # 메인 대시보드
│   ├── Login.tsx        # 로그인/회원가입
│   ├── QuoteForm.tsx    # 견적서 생성
│   ├── OrderForm.tsx    # 발주서 생성
│   ├── ContractForm.tsx # 계약서 생성
│   └── ...
├── hooks/               # 커스텀 React 훅
│   ├── useAuth.ts       # 인증 관련 훅
│   └── useFirestore.ts  # Firestore CRUD 훅
├── types/               # TypeScript 타입 정의
│   └── index.ts         # 인터페이스 및 타입
├── utils/               # 유틸리티 함수
│   ├── pdfGenerator.ts  # PDF 생성 유틸리티
│   └── dummyData.ts     # 샘플 데이터
├── firebase/            # Firebase 설정
│   └── config.ts        # Firebase 초기화
└── App.tsx             # 메인 애플리케이션 컴포넌트
```

## 🚀 설치 및 실행

### 사전 요구사항

- Node.js 18.x 이상
- npm 또는 yarn
- Firebase 프로젝트 (선택사항 - 개발용 더미 데이터 사용 가능)

### 설치 단계

1. **레포지토리 클론**
   ```bash
   git clone https://github.com/your-username/bizdocs.git
   cd bizdocs
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **환경 변수 설정** (선택사항)
   ```bash
   cp .env.example .env
   # Firebase 설정 값 입력
   ```

4. **개발 서버 실행**
   ```bash
   npm run dev
   ```

5. **브라우저에서 접속**
   ```
   http://localhost:5173
   ```

### 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 미리보기
npm run preview

# 배포 (Vercel, Netlify 등)
npm run build
```

## 📖 사용 방법

### 1. 계정 생성 및 로그인
- 애플리케이션에 접속하여 회원가입
- 이메일과 비밀번호로 로그인

### 2. 견적서 생성
1. "견적서" 메뉴 클릭
2. 고객 정보 입력
3. 품목 추가 및 수량/단가 설정
4. 실시간으로 총액 계산 확인
5. 저장하여 견적서 생성

### 3. 발주서 생성
1. 대시보드에서 생성된 견적서의 "발주" 버튼 클릭
2. 공급업체 정보 관리
3. 납기일과 결제 조건 설정
4. 발주서 저장

### 4. 계약서 생성
1. 대시보드에서 발주서의 "계약" 버튼 클릭
2. 계약 조항 편집
3. 전자 서명
4. 계약서 저장

### 5. 대시보드 활용
- 실시간 통계 확인
- 검색 및 필터링으로 데이터 탐색
- 차트로 비즈니스 인사이트 분석
- 데이터 내보내기로 백업

## 🔌 API 문서

### Firebase Firestore 컬렉션 구조

#### Quotes (견적서)
```typescript
interface Quote {
  id: string;
  userId: string;
  items: Item[];
  totalAmount: number;
  status: 'draft' | 'review' | 'confirmed' | 'signed';
  createdAt: Date;
  updatedAt: Date;
  clientName: string;
  clientEmail: string;
}
```

#### Orders (발주서)
```typescript
interface Order {
  id: string;
  quoteId: string;
  userId: string;
  supplierInfo: {
    name: string;
    address: string;
    contact: string;
  };
  deliveryDate: Date;
  paymentTerms: string;
  status: 'draft' | 'processing' | 'confirmed' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}
```

#### Contracts (계약서)
```typescript
interface Contract {
  id: string;
  orderId: string;
  userId: string;
  clauses: string[];
  status: 'draft' | 'review' | 'confirmed' | 'signed';
  signatures: {
    partyA: string; // base64 signature
  };
  createdAt: Date;
  updatedAt: Date;
}
```

### 주요 훅 API

#### useAuth
```typescript
const { user, login, register, logout } = useAuth();
```

#### useFirestore
```typescript
const { data, loading, error, addItem, updateItem, deleteItem } = useFirestore<T>('collectionName');
```

## 🛠️ 개발 가이드

### 코드 스타일
- **TypeScript**: 엄격한 타입 검사 사용
- **ESLint**: 코드 품질 및 일관성 유지
- **Prettier**: 자동 코드 포맷팅

### 컴포넌트 개발 원칙
- 함수형 컴포넌트와 훅 사용
- TypeScript 인터페이스로 타입 안전성 확보
- 반응형 디자인 고려
- 접근성 준수

### 상태 관리
- React hooks (useState, useEffect, useMemo) 사용
- 로컬 상태와 Firebase 상태의 적절한 분리
- 불필요한 리렌더링 방지

### 성능 최적화
- useMemo를 활용한 계산 비용 최적화
- 컴포넌트 메모이제이션
- 코드 스플리팅 고려

## 🚀 배포

### 권장 플랫폼
- **Vercel**: 가장 간단한 배포 옵션
- **Netlify**: 정적 사이트 호스팅
- **Firebase Hosting**: Firebase 생태계 통합

### 환경별 설정
```javascript
// .env.production
VITE_FIREBASE_API_KEY=your_production_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
// ... 기타 Firebase 설정
```

## 🤝 기여 방법

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### 기여 가이드라인
- 새로운 기능 추가 시 테스트 코드 작성
- 코드 리뷰 적극 참여
- 이슈 템플릿 사용
- 커밋 메시지 컨벤션 준수

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 📞 지원 및 문의

- **이슈**: [GitHub Issues](https://github.com/your-username/bizdocs/issues)
- **이메일**: support@bizdocs.com
- **문서**: [Wiki](https://github.com/your-username/bizdocs/wiki)

---

<div align="center">
  <p>Built with ❤️ using React, TypeScript, and Firebase</p>
  <p>
    <a href="#프로젝트-개요">개요</a> •
    <a href="#-기능-목록">기능</a> •
    <a href="#-설치-및-실행">설치</a> •
    <a href="#-사용-방법">사용법</a> •
    <a href="#-api-문서">API</a>
  </p>
</div>
```
