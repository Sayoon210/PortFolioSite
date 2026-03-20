# 포트폴리오 사이트 구현 완료 Walkthrough

## 생성된 파일 구조
```
PortFolioSite/
├── .github/workflows/deploy.yml     # GitHub Pages 자동 배포
├── index.html                       # 폰트 CDN (Inter, Fira Code)
├── vite.config.js                   # Vite + React + Tailwind 설정
├── package.json
├── public/                          # 👉 profile.jpg를 여기에 넣으세요
├── src/
│   ├── main.jsx
│   ├── App.jsx                      # 전체 레이아웃 조립
│   ├── index.css                    # 디자인 토큰 (컬러, 폰트)
│   ├── data/
│   │   └── portfolioData.js         # 👉 여기서 모든 텍스트 데이터를 수정
│   └── components/
│       ├── Navbar.jsx               # 상단 고정 네비게이션
│       ├── HeroSection.jsx          # 도입부 (헤드라인 + 프로필)
│       ├── SkillsSection.jsx        # 기술 스택 배지
│       ├── ProjectsSection.jsx      # 프로젝트 목록 래퍼
│       ├── ProjectCard.jsx          # 프로젝트 카드 (문제해결 중심)
│       ├── Footer.jsx               # 연락처 + 코더 위트
│       └── ui/
│           ├── Badge.jsx            # 기술 스택 태그
│           └── AccentText.jsx       # 성과 수치 강조 래퍼
```

## 데이터 수정 방법
[portfolioData.js](file:///c:/Users/SAYOON/Documents/PortFolioSite/src/data/portfolioData.js)만 열어서 `[대괄호]` 안의 내용을 본인 정보로 교체하면 됩니다.

## 로컬 실행
```bash
npm run dev   # → http://localhost:5173
```

## GitHub Pages 배포
1. GitHub에 레포 생성 후 코드 push
2. GitHub 레포 Settings → Pages → Source를 "GitHub Actions"로 변경
3. [vite.config.js](file:///c:/Users/SAYOON/Documents/PortFolioSite/vite.config.js)의 `base` 주석을 해제하고 레포 이름에 맞게 수정
4. push하면 자동 빌드 & 배포

## 검증 결과
- `npm run dev` → Vite v8.0.1 개발 서버가 localhost:5173에서 정상 실행 확인
