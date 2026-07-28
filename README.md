# JobWinning.ai 🚀 - AI 기반 자기소개서 자동 작성기

**JobWinning.ai**는 구직자가 더 빠르고 효과적으로 합격할 수 있도록 돕는 AI 기반 자기소개서 자동 작성 웹 애플리케이션입니다. 채용 공고(Job Description)와 사용자의 이력서(Resume)를 분석하여 해당 직무에 가장 적합한 맞춤형 자기소개서를 수 초 내에 생성합니다.

---

## ✨ 주요 기능 (Features)

- **AI 맞춤형 자기소개서 생성**: 채용 공고의 자격 요건 및 핵심 키워드를 사용자의 이력서 경험과 자동으로 매칭하여 작성합니다.
- **다양한 톤앤매너(Tone) 선택**: 지원하는 기업의 문화에 맞춘 글자 톤을 선택할 수 있습니다:
  - *전문적이고 자신감 넘치는 톤 (Professional & Confident)*
  - *열정적이고 적극적인 톤 (Enthusiastic & Passionate)*
  - *창의적이고 독창적인 톤 (Creative & Unique)*
- **PDF 내보내기**: 완성된 자기소개서를 클릭 한 번으로 PDF 파일로 다운로드할 수 있습니다.
- **요금제 모델 (Tiered Access)**:
  - *무료 플랜 (Free)*: 워터마크("JobWinning.ai")가 포함된 자기소개서 생성 및 다운로드.
  - *프리미엄 플랜 (Premium - $9 평생 소장)*: 워터마크 제거 및 무제한 프리미엄 기능 활용.
- **간편한 결제**: PayPal 결제 시스템이 기본 연동되어 있어 간편하게 프리미엄을 구독할 수 있습니다.

---

## 🛠️ 기술 스택 (Technology Stack)

- **Frontend**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)
- **Payment Processing**: [@paypal/react-paypal-js](https://www.npmjs.com/package/@paypal/react-paypal-js)

---

## 📂 프로젝트 구조 (Project Structure)

```text
job-winning-ai/
├── src/
│   ├── components/
│   │   ├── Generator.tsx       # AI 입력 폼 (채용 공고, 이력서, 톤 선택 및 자기소개서 생성)
│   │   └── PayPalButton.tsx    # PayPal 결제 SDK 연동 컴포넌트
│   ├── App.tsx                 # 애플리케이션 메인 셸 및 결제/프리미엄 상태 관리
│   ├── App.css                 # 전역 스타일 및 레이아웃 커스텀 설정
│   ├── main.tsx                # React 엔트리 포인트
│   └── vite-env.d.ts           # Vite 타입 선언 파일
├── public/                     # 정적 에셋 폴더
├── index.html                  # 메인 HTML 템플릿
├── package.json                # 의존성 및 실행 스크립트 설정
└── tsconfig.json               # TypeScript 설정 파일
```

---

## 🚀 시작하기 (Getting Started)

### 사전 요구사항
* 컴퓨터에 [Node.js](https://nodejs.org/)가 설치되어 있어야 합니다 (v18 이상 권장).

### 설치 방법
1. 저장소를 클론하거나 프로젝트 디렉토리로 이동합니다.
   ```bash
   cd job-winning-ai
   ```

2. 프로젝트 의존성 패키지를 설치합니다.
   ```bash
   npm install
   ```

### 로컬 실행 방법
개발 서버를 구동하려면 아래 명령을 실행합니다.
```bash
npm run dev
```
서버가 시작되면 웹 브라우저에서 [http://localhost:5173](http://localhost:5173)을 열어 확인하실 수 있습니다.

### 빌드 및 배포
1. 프로덕션 빌드를 생성합니다.
   ```bash
   npm run build
   ```

2. 빌드된 정적 파일을 로컬에서 미리보기 실행합니다.
   ```bash
   npm run preview
   ```

---

## ⚙️ 설정 및 환경 구성 (Configuration & Setup)

### 1. PayPal 클라이언트 ID 설정
본인의 PayPal 개발자 계정을 연동하려면, [src/components/PayPalButton.tsx](file:///c:/Users/hjkhs.DESKTOP-KB1L0L0/Desktop/1%EC%9D%B8/job-winning-ai/src/components/PayPalButton.tsx) 파일 내 아래 placeholder 클라이언트 ID를 실제 ID로 변경해 주세요:
```tsx
<PayPalScriptProvider options={{ clientId: "YOUR_ACTUAL_CLIENT_ID" }}>
```

### 2. 실제 AI API 연동
현재 [src/components/Generator.tsx](file:///c:/Users/hjkhs.DESKTOP-KB1L0L0/Desktop/1%EC%9D%B8/job-winning-ai/src/components/Generator.tsx)에서의 자기소개서 생성 기능은 시뮬레이션 데이터(Mock Data)를 활용하고 있습니다. 실제 LLM(OpenAI GPT, Gemini API 등)과 연동하려면 다음 작업을 진행해야 합니다:
1. 백엔드 API 핸들러를 구축하거나 프론트엔드에 SDK를 직접 통합합니다.
2. `Generator.tsx` 내 `handleGenerate` 함수의 `setTimeout` 부분을 실제 API 호출 코드로 변경합니다.
