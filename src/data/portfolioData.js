// ============================================================
// 📝 portfolioData.js - 포트폴리오에 표시될 모든 데이터
// ============================================================
// 👉 [대괄호] 안의 내용을 본인의 실제 정보로 교체하세요.
// 👉 이 파일만 수정하면 사이트 전체 내용이 업데이트됩니다.
// ============================================================

const portfolioData = {
  // ── 개인 정보 (Personal Info) ──────────────────────────────
  name: "[본인 이름]",                         // 예: "홍길동"
  headline: "[핵심 타이틀]",                    // 예: "게임 클라이언트 개발자"
  introduction: [
    "[자기소개 1단락: 지원 동기 및 핵심 가치관. 예: C++과 Unreal Engine을 기반으로 최적화된 게임 클라이언트를 설계하고 구현하는 개발자입니다.]",
    "[자기소개 2단락: 협업 경험/책임감 어필. 예: 팀 프로젝트에서 일정 관리와 코드 리뷰를 주도하며 품질을 높이는 데 기여했습니다.]",
  ],
  profileImage: "/profile.jpg",               // public/ 폴더에 프로필 이미지를 넣으세요

  // ── 인적 사항 및 링크 ─────────────────────────────────────
  info: {
    education: "[학교 / 전공 / YYYY.MM 졸업]",  // 예: "OO대학교 컴퓨터공학과 / 2025.02 졸업"
    company: "[회사명 또는 비워두기]",            // 예: "" (신입이면 빈 문자열)
  },
  links: {
    github: "[https://github.com/username]",
    blog: "[https://blog-url.com]",
    email: "[your-email@example.com]",
  },

  // ── 기술 스택 (Skills) ────────────────────────────────────
  skills: {
    engines:   ["[Unreal Engine 5]", "[Unity]"],
    languages: ["[C++]", "[C#]", "[Python]"],
    graphics:  ["[DirectX 11]", "[OpenGL]"],
    tools:     ["[Git]", "[Perforce]", "[Jira]", "[Visual Studio]"],
  },

  // ── 프로젝트 (Projects) ───────────────────────────────────
  // 👉 프로젝트를 추가하려면 아래 배열에 같은 형태의 객체를 복사하여 추가하세요.
  projects: [
    {
      title: "[프로젝트명 1]",
      summary: "[이 게임/프로젝트가 무엇인지 한 줄 요약]",
      period: "[YYYY.MM ~ YYYY.MM]",
      techStack: ["[C++]", "[Unreal Engine 5]", "[Gameplay Ability System]"],
      teamSize: "[X명 (기획 X, 클라 X, 아트 X)]",
      description: "[게임 장르, 핵심 플레이 경험 등 2~3줄 상세 설명]",
      highlights: [
        "[문제/상황] → [해결 방법 및 결과 (예: Nav Mesh 비동기 쿼리 적용으로 프레임 타임 16ms→8ms 개선)]",
        "[아키텍처 기여 (예: 컴포넌트 기반 설계로 코드 재사용률 X% 향상)]",
        "[프로파일링 (예: Unreal Insights로 메모리 병목 발견 후 오브젝트 풀링 적용)]",
        "[협업/프로세스 (예: GitHub Actions CI/CD 파이프라인 구축으로 빌드 자동화)]",
      ],
      links: {
        github: "[https://github.com/username/repo]",
        demo: "[https://youtube.com/watch?v=...]",   // 없으면 빈 문자열 ""
      },
    },
    {
      title: "[프로젝트명 2]",
      summary: "[한 줄 요약]",
      period: "[YYYY.MM ~ YYYY.MM]",
      techStack: ["[Unity]", "[C#]"],
      teamSize: "[X명]",
      description: "[상세 설명]",
      highlights: [
        "[문제 해결 사례 1]",
        "[문제 해결 사례 2]",
      ],
      links: {
        github: "[레포 URL]",
        demo: "",
      },
    },
  ],
};

export default portfolioData;
