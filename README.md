# 실시간 3D 태양계 오러리 + AI 천문학 교수님

Vite + React + Three.js로 만든 한국어 3D 태양계 학습 앱입니다. 1800년부터 2050년까지 날짜를 바꾸며 JPL 기반 케플러 궤도 요소로 행성 위치를 근사 계산하고, Gemini API 키를 직접 입력해 AI 천문학 교수님에게 질문할 수 있습니다.

## 설치와 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 주소를 엽니다.

## 빌드

```bash
npm run build
```

빌드 결과는 `dist` 폴더에 생성됩니다.

## Gemini API 키 발급

1. [Google AI Studio](https://aistudio.google.com/)에 접속합니다.
2. API 키를 생성합니다.
3. 앱 화면 오른쪽의 `Gemini API 키` 입력칸에 붙여 넣습니다.

API 키는 코드에 포함되어 있지 않으며, 브라우저 메모리에만 보관되고 Gemini REST API 호출 시 구글에만 전송됩니다.

## Netlify 배포 방법

### 방법 A: 쉬운 드래그 앤 드롭

1. `npm install` 후 `npm run build`를 실행합니다.
2. 생성된 `dist` 폴더를 https://app.netlify.com/drop 에 드래그 앤 드롭합니다.
3. 배포가 완료되면 Netlify가 공개 주소를 제공합니다.

### 방법 B: GitHub 저장소 연결

1. 프로젝트를 GitHub 저장소에 올립니다.
2. Netlify에서 `Add new site` → `Import an existing project`를 선택합니다.
3. GitHub 저장소를 연결합니다.
4. `netlify.toml`이 `npm run build`와 `dist` 배포 폴더를 지정하므로 설정을 자동으로 사용할 수 있습니다.
5. 배포를 시작합니다.
