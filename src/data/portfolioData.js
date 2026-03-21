// ============================================================
// 📝 portfolioData.js - 포트폴리오에 표시될 모든 데이터
// ============================================================
// 👉 [대괄호] 안의 내용을 본인의 실제 정보로 교체하세요.
// 👉 이 파일만 수정하면 사이트 전체 내용이 업데이트됩니다.
// ============================================================

const portfolioData = {
  // ── 개인 정보 (Personal Info) ──────────────────────────────
  name: "Sa Yoon Kim",                         // 예: "홍길동"
  headline: "김사윤",                    // 예: "게임 클라이언트 개발자"
  introduction: [
    "[자기소개 1단락: 지원 동기 및 핵심  가치관. 예: C++과 Unreal Engine을 기반으로 최적화된 게임 클라이언트를 설계하고 구현하는 개발자입니다.]",
    "[자기소개 2단락: 협업 경험/책임감 어필. 예: 팀 프로젝트에서 일정 관리와 코드 리뷰를 주도하며 품질을 높이는 데 기여했습니다.]",
  ],
  profileImage: "./images/profile_78123.jpg",               // public/ 폴더에 프로필 이미지를 넣으세요

  // ── 인적 사항 및 링크 ─────────────────────────────────────
  info: {
    education: "연세대학교 전기전자공학과 / 2027년 졸업예정",  // 예: "OO대학교 컴퓨터공학과 / 2025.02 졸업"
    company: "",            // 예: "" (신입이면 빈 문자열)
  },
  links: {
    github: "https://github.com/Sayoon210",
    blog: "https://blog.naver.com/sayoon210",
    email: "sayoon210@naver.com",
  },

  // ── 기술 스택 (Skills) ────────────────────────────────────
  skills: {
    engines: ["[Unreal Engine 5]", "[Unity]"],
    //languages: ["[C++]", "[C#]"],
    //graphics: ["[DirectX 11]", "[OpenGL]"],
    //tools: ["[Git]", "[Perforce]", "[Jira]", "[Visual Studio]"],
  },

  // ── 프로젝트 (Projects) ───────────────────────────────────
  // 👉 프로젝트를 추가하려면 아래 배열에 같은 형태의 객체를 복사하여 추가하세요.
  projects: [
    {
      title: "오늘도 화산입니다만, 삐삐봇은 무사합니다.",
      summary: "*.poolc 동아리 게임잼 완성작 (우수상)",
      period: "2025.07 2박3일",
      techStack: ["Unity Engine"],
      teamSize: "5명 (기획 1, 클라이언트 개발 3, 아트 1)",
      description:
        `화산 폭발로 용암이 차오르는 상황에서 삐삐봇을 탈출시키는 1인용 퍼즐 플랫포머 게임.
        PC 키보드 조작으로 블록을 밀고(Push) 당기며(Pull) 길을 만들어 목표 지점까지 등반해야 합니다.
        점점 차오르는 용암을 피하며 제트팩, 현재 높이, 용암과의 거리 등의 정보를 활용하여 탈출하는 것이 목표입니다.`,
      // 👉 대표 이미지: public/images/ 폴더에 넣고 경로 지정 (없으면 빈 문자열)
      image: "./images/ppi-ppi-bot.png",
      // 👉 관련 PDF 문서: public/docs/ 폴더에 넣고 아래 배열에 추가 (없으면 빈 배열 [])
      docs: [
        { name: "Final Design Document", path: "./docs/ppi-ppi-bot.pdf" },
      ],
      highlights: [
        "[문제/상황] → [해결 방법 및 결과 (예: Nav Mesh 비동기 쿼리 적용으로 프레임 타임 16ms→8ms 개선)]",
        "[아키텍처 기여 (예: 컴포넌트 기반 설계로 코드 재사용률 X% 향상)]",
        "서브 개발자로 참여",
        "Final Design Document(발표자료) 작성",
        "키 맵핑 및 입력 시스템 구현",
        "점프 시스템 및 사다리 시스템 구현 : Collision의 ",
        "Github을 통한 버전 관리 및 협업(단일 브랜치) - 후일 Git 협업 플로우를 공부하는 계기",
        "",
        "[프로파일링 (예: Unreal Insights로 메모리 병목 발견 후 오브젝트 풀링 적용)]",
        "[협업/프로세스 (예: GitHub Actions CI/CD 파이프라인 구축으로 빌드 자동화)]",
      ],
      links: [
        { label: "Github (Source)", url: "https://github.com/VolcanoRun/VolcanoRun", iconType: "github" },
        { label: "Github (Build)", url: "https://github.com/Sayoon210/PoolCore_repo", iconType: "github" },
        { label: "Poolc page", url: "https://poolc.org/project/503", iconType: "external" },
        // { label: "Youtube 링크", url: "https://youtube.com/...", iconType: "youtube" },
        // { label: "외부 사이트", url: "https://...", iconType: "external" },
      ],
    },
    {
      title: "[프로젝트명 2]",
      summary: "[한 줄 요약]",
      period: "[YYYY.MM ~ YYYY.MM]",
      techStack: ["[Unity]", "[C#]"],
      teamSize: "[X명]",
      description: "[상세 설명]",
      image: "",          // 대표 이미지 경로 (없으면 빈 문자열)
      docs: [],           // 관련 PDF 문서 (없으면 빈 배열)
      highlights: [
        "[문제 해결 사례 1]",
        "[문제 해결 사례 2]",
      ],
      links: [
        { label: "Github", url: "[레포 URL]", iconType: "github" },
        // { label: "Demo", url: "...", iconType: "external" },
      ],
    },
  ],
};

export default portfolioData;
