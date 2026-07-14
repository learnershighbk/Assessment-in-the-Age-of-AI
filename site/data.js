// ============================================================
// KDI School AI-Era Assessment Guide — content data (KO/EN)
// Source: research/M1-조사결과.md (2026-07-09, official primary sources)
// ============================================================

const DATA = {

ui: {
  siteTitle: { ko: "AI 시대 학생평가 가이드", en: "Assessment in the Age of AI" },
  siteSubtitle: { ko: "KDI대학원 교원을 위한 참고 가이드", en: "A Reference Guide for KDI School Faculty" },
  nav: {
    home: { ko: "홈", en: "Home" },
    types: { ko: "평가 유형", en: "Assessment Types" },
    cases: { ko: "해외 사례", en: "University Cases" },
    wizard: { ko: "평가방식 선택 도우미", en: "Assessment Finder" },
    templates: { ko: "템플릿·체크리스트", en: "Templates·Checklist" },
    faq: { ko: "FAQ·자료실", en: "FAQ·Sources" }
  },
  heroTitle: {
    ko: "내 수업에 맞는 AI 시대 평가 방식, 10분 안에 찾기",
    en: "Find the right AI-era assessment for your course in 10 minutes"
  },
  heroDesc: {
    ko: "해외 유수대학 10개교의 공식 정책을 조사해 유형화했습니다. 여섯 가지 질문에 답하면 수업 특성에 맞는 평가 방식과 실라버스 문구를 제안합니다.",
    en: "Based on official policies from 10 leading universities worldwide. Answer six questions to get assessment methods and syllabus language tailored to your course."
  },
  homeTitle: {
    ko: "해외 대학은 AI 시대의 학생평가를 어떻게 바꾸고 있을까요?",
    en: "How are universities adapting assessment for the age of AI?"
  },
  homeDesc: {
    ko: "해외 10개교의 공식 정책을 바탕으로, 각 대학이 AI 사용·평가 보안·검증을 어떻게 다루는지 살펴본 뒤 내 수업에 참고할 평가 방식을 찾을 수 있도록 구성했습니다.",
    en: "Based on official policies from 10 universities, this guide first shows how they approach AI use, assessment security and verification, then helps you find approaches relevant to your course."
  },
  homeCasesCta: { ko: "해외 사례 먼저 살펴보기", en: "Start with university cases" },
  homeTypesCta: { ko: "평가 유형 비교하기", en: "Compare assessment types" },
  heroCta: { ko: "내 수업에 맞는 방식 찾기 →", en: "Find my assessment approach →" },
  heroBrowse: { ko: "평가 유형 둘러보기", en: "Browse assessment types" },
  frameworkTitle: { ko: "이 가이드의 프레임워크", en: "The Framework" },
  frameworkDesc: {
    ko: "국제적으로 널리 채택된 두 프레임워크를 결합했습니다. '평가를 어떻게 지킬 것인가'는 시드니대학의 Two-Lane 접근(평가 보안)으로, 'AI를 어디까지 허용할 것인가'는 AI Assessment Scale(평가 설계)로 다룹니다.",
    en: "We combine two widely adopted frameworks: the University of Sydney's Two-Lane approach for assessment security (what to protect), and the AI Assessment Scale for assessment design (how far to allow AI)."
  },
  fw1Title: {
    ko: "① Two-Lane 접근 — 평가 보안 (시드니대학교)",
    en: "① The Two-Lane Approach — assessment security (University of Sydney)"
  },
  fw1Desc: {
    ko: "모든 평가를 두 갈래로 나눕니다. 핵심 성취는 감독 환경(Lane 1)에서 확실히 검증하고, 나머지는 AI 사용을 전제로 개방(Lane 2)해 학습을 지원합니다.",
    en: "All assessment is split into two lanes: verify core attainment in supervised settings (Lane 1), and open the rest to AI use in support of learning (Lane 2)."
  },
  fw2Title: {
    ko: "② AI Assessment Scale (AIAS v2) — 평가 설계",
    en: "② The AI Assessment Scale (AIAS v2) — assessment design"
  },
  lane1: { ko: "Lane 1 · 보안 평가 (Secured Assessment)", en: "Lane 1 · Secured Assessment" },
  lane2: { ko: "Lane 2 · 개방 평가 (Open Assessment)", en: "Lane 2 · Open Assessment" },
  lane1Desc: {
    ko: "감독 환경에서 AI 없이 학생 본인의 성취를 확인하는 평가. 모든 과제를 보안화할 수는 없으므로, 핵심 관문(중간·기말·졸업 요건 등)에 전략적으로 배치합니다.",
    en: "Supervised, in-person assessment that verifies attainment without AI. Since not everything can be secured, place these strategically at key gateways (midterms, finals, capstone milestones)."
  },
  lane2Desc: {
    ko: "AI 사용을 전제로 설계하는 개방 평가. 사용 공개, 비판적 검증, 과정 증거를 요구해 학습을 지원합니다. \"재택 과제에서 AI를 완전히 배제하는 것은 집행 불가능하다\"는 것이 조사된 대학들의 공통 인식입니다.",
    en: "Open assessment designed with AI in mind — with disclosure, critical evaluation, and evidence of process. Universities surveyed agree a blanket AI ban on take-home work is unenforceable."
  },
  insightsTitle: { ko: "10개교 조사에서 확인된 공통 흐름", en: "What 10 universities agree on" },
  featuredCasesTitle: { ko: "서로 다른 세 가지 접근부터 살펴보세요", en: "Start with three distinct approaches" },
  featuredCasesDesc: {
    ko: "대학마다 기본 방침은 다르지만, AI를 일괄적으로 다루지 않고 평가 목적에 맞게 명시·설계한다는 점은 공통적입니다.",
    en: "Default policies differ, but the universities share a principle: make AI expectations explicit and design them around the purpose of each assessment."
  },
  featuredCases: ["sydney", "monash", "ucl"],
  featuredCaseCta: { ko: "10개 대학 사례 전체 보기", en: "View all 10 university cases" },
  nextTitle: { ko: "사례를 내 수업에 참고하는 순서", en: "How to use these cases for your course" },
  nextSteps: [
    { title: { ko: "1. 공통 원리 이해하기", en: "1. Understand the common principles" }, desc: { ko: "보안이 필요한 평가와 AI를 전제로 설계할 평가를 구분하는 두 가지 틀을 확인합니다.", en: "Use the two frameworks to distinguish assessments that need security from those designed with AI in mind." } },
    { title: { ko: "2. 평가 유형 비교하기", en: "2. Compare assessment types" }, desc: { ko: "평가 목적, 검증 부담, 해외 적용 사례를 기준으로 7가지 평가 형식을 비교합니다.", en: "Compare seven formats by purpose, verification burden and university examples." } },
    { title: { ko: "3. 내 수업에 맞는 정보 찾기", en: "3. Find relevant information for your course" }, desc: { ko: "간단한 질문을 통해 먼저 읽어볼 평가 유형과 실라버스 문구를 안내받습니다.", en: "Answer a few questions to find assessment types and syllabus language worth reviewing first." } }
  ],
  nextTypesCta: { ko: "평가 유형으로 가기", en: "Explore assessment types" },
  nextWizardCta: { ko: "선택 도우미 사용하기", en: "Use the assessment finder" },
  insights: [
    {
      t: { ko: "결정은 교수에게, 프레임은 대학이", en: "Faculty decide, within a framework" },
      d: { ko: "10개교 모두 과목·과제 단위에서 교수가 AI 허용 수준을 정하되, 대학이 분류 체계와 고지 의무를 제공합니다.", en: "All 10 universities let instructors set AI permissions per course or task, supported by an institutional framework and mandatory notice to students." }
    },
    {
      t: { ko: "AI 탐지 도구는 신뢰하지 않음", en: "Detection tools are not trusted" },
      d: { ko: "Monash(증거 사용 금지), UCL·Yale·Harvard(비권고)가 명시적. 검증은 탐지가 아니라 구술 확인·과정 증거·감독 환경으로 합니다.", en: "Monash bans detector output as evidence; UCL, Yale and Harvard advise against them. Verification relies on conversations, process evidence and supervised settings instead." }
    },
    {
      t: { ko: "사용 공개는 보편 요건", en: "Disclosure is universal" },
      d: { ko: "단순 인정(UCL)부터 프롬프트·수정내역 제출(Monash, HKU)까지 — 형식은 달라도 'AI를 어떻게 썼는지 밝히기'는 공통입니다.", en: "From a simple acknowledgment (UCL) to submitting prompts and tracked changes (Monash, HKU) — every policy requires students to disclose how AI was used." }
    },
    {
      t: { ko: "의심되면 탐지기 대신 대화", en: "When in doubt, talk — don't scan" },
      d: { ko: "UCL의 조사용 구술(investigatory viva), Monash의 구술 설명처럼, 의심 사례의 1차 대응은 학생과의 대화입니다.", en: "UCL's investigatory viva and Monash's verbal explanation exemplify the standard first step: a conversation with the student." }
    }
  ],
  disclaimer: {
    ko: "본 가이드는 참고용 자료이며 KDI대학원의 공식 학칙·규정이 아닙니다. 인용된 각 대학 정책은 변경될 수 있으므로 원문 링크를 확인하시기 바랍니다. 조사 기준일: 2026년 7월.",
    en: "This guide is a reference resource, not an official KDI School regulation. Cited policies may change; please verify via the original links. Research current as of July 2026."
  },
  burden: { ko: "검증 부담", en: "Verification burden" },
  burdenLevels: { low: { ko: "낮음", en: "Low" }, mid: { ko: "중간", en: "Medium" }, high: { ko: "높음", en: "High" } },
  aiasLabel: { ko: "AIAS 허용 수준", en: "AIAS levels" },
  laneShort: {
    1: { ko: "Lane 1 · 보안 평가", en: "Lane 1 · Secured" },
    2: { ko: "Lane 2 · 개방 평가", en: "Lane 2 · Open" }
  },
  suitedFor: { ko: "적합한 수업", en: "Best suited for" },
  pros: { ko: "장점", en: "Strengths" },
  cautions: { ko: "유의점", en: "Watch out for" },
  examples: { ko: "해외 적용 사례", en: "How universities use it" },
  copyBtn: { ko: "복사", en: "Copy" },
  copied: { ko: "복사됨 ✓", en: "Copied ✓" },
  wizardTitle: { ko: "평가방식 선택 도우미", en: "Assessment Finder" },
  wizardDesc: {
    ko: "해외 사례와 평가 유형을 살펴본 뒤, 내 수업에서 먼저 검토할 정보를 찾는 데 쓰는 간단한 길잡이입니다. 이미 알고 계신 사실과 선호만 묻는 여섯 문항(약 1분)에 답해 보세요.",
    en: "After reviewing the cases and assessment types, use this brief guide to find information worth considering first for your course. Answer six questions about facts and preferences you already know (about 1 minute)."
  },
  wizardSubmit: { ko: "추천 결과 보기", en: "See recommendations" },
  wizardReset: { ko: "다시 하기", en: "Start over" },
  wizardIncomplete: { ko: "모든 문항에 답해 주세요.", en: "Please answer all questions." },
  resultsTitle: { ko: "먼저 살펴볼 평가 방식", en: "Assessment approaches to review first" },
  resultsFor: { ko: "평가물", en: "For" },
  levelSuggest: { ko: "권장 AI 허용 수준", en: "Suggested AI level" },
  whyLabel: { ko: "추천 이유", en: "Why" },
  seeDetail: { ko: "상세 보기", en: "Details" },
  seeTemplate: { ko: "실라버스 문구 보기", en: "Syllabus language" },
  gatewayNote: {
    ko: "💡 이 결과는 정답을 정해 주는 처방이 아니라, 교수님의 수업 조건에서 먼저 검토할 정보를 안내합니다. 모든 과제를 보안화할 필요는 없으며, Lane 1 방식은 핵심 관문에 전략적으로 배치하는 해외 사례를 참고해 보세요.",
    en: "💡 This is not a prescription, but a guide to information worth reviewing first for your course. You do not need to secure every assessment; consider the university examples that place Lane 1 strategically at key gateways."
  },
  typesTitle: { ko: "평가 형식 7유형", en: "Seven Assessment Types" },
  typesDesc: {
    ko: "조사된 대학들이 실제로 사용하는 평가 형식을 7가지로 유형화했습니다. 카드를 클릭하면 상세 내용을 볼 수 있습니다.",
    en: "Seven assessment formats in actual use at the universities surveyed. Click a card for details."
  },
  aiasTitle: { ko: "AI 허용 수준 5단계 (AI Assessment Scale v2)", en: "Five AI Permission Levels (AI Assessment Scale v2)" },
  aiasDesc: {
    ko: "개별 과제에서 AI를 어디까지 허용할지 정하는 5단계 스케일입니다. 수백 개 기관이 채택했으며, 호주 고등교육의 질을 감독하는 정부 규제기관인 TEQSA(Tertiary Education Quality and Standards Agency, 호주 고등교육 품질·기준청)가 인정했습니다. 어느 단계도 다른 단계보다 우월하지 않으며, 수업 목표에 맞는 단계를 선택하면 됩니다. 단, 과제를 바꾸지 않고 라벨만 붙이면 학생이 무시할 수 있으므로 과제 구조 자체의 재설계가 필요합니다.",
    en: "A five-level scale for deciding how far AI may be used on each task. Adopted by hundreds of institutions and recognised by TEQSA (Tertiary Education Quality and Standards Agency), the Australian government regulator overseeing higher-education quality. No level is inherently better — choose what fits your learning outcomes. But merely labelling an unchanged task is ignorable; the task itself must be redesigned."
  },
  casesTitle: { ko: "해외 대학 사례 (10개교)", en: "University Cases (10 institutions)" },
  casesDesc: {
    ko: "모든 정보는 각 대학의 공식 정책 문서에서 확인했습니다 (조사 기준일 2026년 7월). 카드를 클릭하면 요점을 볼 수 있습니다.",
    en: "All information verified against each university's official policy documents (as of July 2026). Click a card for key points."
  },
  policyLevelLabel: { ko: "정책 수준", en: "Policy level" },
  defaultLabel: { ko: "기본값", en: "Default posture" },
  sourceLabel: { ko: "공식 원문", en: "Official source" },
  templatesTitle: { ko: "실라버스 문구 템플릿", en: "Syllabus Statement Templates" },
  templatesDesc: {
    ko: "AI 허용 수준별 실라버스 문구입니다. 국문·영문 모두 제공되며, 수업에 맞게 수정해 사용하세요. Yale·Harvard·HKU의 공식 템플릿을 참고해 작성했습니다.",
    en: "Syllabus statements for each AI permission level, in Korean and English. Adapt them to your course. Modelled on official templates from Yale, Harvard and HKU."
  },
  checklistTitle: { ko: "교수용 체크리스트", en: "Faculty Checklist" },
  faqTitle: { ko: "자주 묻는 질문", en: "Frequently Asked Questions" },
  resourcesTitle: { ko: "원문 자료실", en: "Source Library" },
  resourcesDesc: {
    ko: "조사에 사용된 공식 정책 원문 링크입니다.",
    en: "Links to the official policy documents used in this research."
  }
},

// ---------------- AIAS v2 levels ----------------
levels: [
  { id: 1, name: { ko: "No AI — AI 금지", en: "No AI" }, lane: 1,
    desc: { ko: "감독 환경에서 AI 없이 수행합니다. 자율준수 서약이나 탐지 도구가 아니라 감독 자체로 보장되어야 합니다.", en: "Completed without AI in a supervised, controlled environment — assured by supervision itself, not honour systems or detection tools." } },
  { id: 2, name: { ko: "AI Planning — 계획 단계만", en: "AI Planning" }, lane: 2,
    desc: { ko: "브레인스토밍·개요 작성·초기 자료조사 등 사전 활동에만 AI를 사용할 수 있습니다.", en: "AI may be used only for pre-task activities: brainstorming, outlining, initial research." } },
  { id: 3, name: { ko: "AI Collaboration — AI 협업", en: "AI Collaboration" }, lane: 2,
    desc: { ko: "초안 작성·피드백·다듬기에 AI를 활용하되, 학생이 AI 산출물을 비판적으로 평가하고 수정해야 합니다.", en: "AI assists with drafting, feedback and refinement; students must critically evaluate and modify AI outputs." } },
  { id: 4, name: { ko: "Full AI — 전면 허용", en: "Full AI" }, lane: 2,
    desc: { ko: "학생이 AI를 지휘하며 과제 전반에 광범위하게 사용합니다. 결과물의 품질을 중심으로 평가합니다.", en: "Students direct AI extensively throughout the task; assessment focuses on the quality of the outcome." } },
  { id: 5, name: { ko: "AI Exploration — AI 탐구", en: "AI Exploration" }, lane: 2,
    desc: { ko: "AI를 활용한 새로운 문제해결 방식 자체를 탐구합니다. AI 활용 역량이 학습목표인 수업에 적합합니다.", en: "Students explore novel AI-augmented ways of solving problems — for courses where AI capability is itself a learning outcome." } }
],

// ---------------- 7 assessment types ----------------
methods: [
  {
    id: "supervised", lane: 1, levels: [1], burden: "low",
    name: { ko: "감독형 시험", en: "Supervised Exam" },
    short: { ko: "대면 감독 환경의 필기·컴퓨터 시험", en: "In-person invigilated written or computer exam" },
    desc: { ko: "감독자가 있는 대면 환경에서 치르는 시험입니다. AI 배제가 실제로 보장되는 유일한 형식으로, 지식·이해의 확실한 검증 관문 역할을 합니다.", en: "An exam taken in person under invigilation — the only format where the absence of AI can actually be assured. Serves as a trustworthy gateway for verifying knowledge." },
    fit: { ko: "이론·개념 과목, 정량분석의 기초 역량 확인, 대형 강의, 프로그램의 핵심 관문(중간·기말)", en: "Theory courses, foundational quantitative skills, large classes, key program gateways (midterm/final)" },
    pros: { ko: "검증 부담이 가장 낮고 공정성 시비가 적음. 대형 강의에 확장 가능", en: "Lowest verification burden, few fairness disputes, scales to large classes" },
    cautions: { ko: "고차원 역량(분석·종합·실무)의 평가에는 한계. 모든 평가를 시험화하면 학습 지원 기능 상실 — 관문에만 전략 배치 권장 (Sydney two-lane)", en: "Limited for higher-order skills. Securing everything sacrifices assessment-for-learning — place at gateways only (Sydney two-lane)" },
    examples: { ko: "Sydney Lane 1 (시험·수업내 평가는 AI 기본 허용에서 제외), UCL Category 1 (형식 자체로 보안), AIAS Level 1 (감독 환경 필수)", en: "Sydney Lane 1 (exams excluded from default AI permission), UCL Category 1 (secured by format), AIAS Level 1 (supervision required)" }
  },
  {
    id: "oral", lane: 1, levels: [1], burden: "high",
    name: { ko: "구술시험·발표", en: "Oral Exam / Viva" },
    short: { ko: "실시간 질의응답으로 이해도 검증", en: "Real-time Q&A verifying understanding" },
    desc: { ko: "학생이 실시간으로 질문에 답하거나 발표하는 평가입니다. Monash는 구술을 'AI가 실시간으로 대체할 수 없는 현재 유일한 형식'으로 분류합니다.", en: "Students answer questions or present in real time. Monash classifies viva voce as the one format AI currently cannot replicate live." },
    fit: { ko: "소형 세미나, 논문·캡스톤 지도, 참여 중심 수업, 심층 이해 확인이 핵심인 과목", en: "Small seminars, thesis/capstone supervision, participation-centred courses, depth-of-understanding assessment" },
    pros: { ko: "AI 우회가 사실상 불가능. 이해의 깊이를 직접 확인. 참여형 수업에서는 수업 활동에 자연스럽게 통합 가능", en: "Practically AI-proof; directly probes depth; integrates naturally into participatory classes" },
    cautions: { ko: "시간 부담이 가장 큼(학생당 15~30분). 대형 강의에는 전수 적용 불가 — 표본 구술확인(유형 7)으로 대체. 평가 기준 사전 공개로 일관성 확보 필요", en: "Highest time cost (15–30 min/student). Not feasible at scale — use spot-check vivas (Type 7) instead. Publish criteria to keep grading consistent" },
    examples: { ko: "Sydney Lane 1 (viva voce 명시), Monash '학습의 가시화' 전략, UCL 조사용 구술(의심 사례 1차 대응)", en: "Sydney Lane 1 (viva voce), Monash 'visible evidence of learning', UCL investigatory viva for suspected cases" }
  },
  {
    id: "process", lane: 2, levels: [2, 3], burden: "mid",
    name: { ko: "과정중심 평가", en: "Process-Based Assessment" },
    short: { ko: "개요→초안→최종의 단계별 제출로 과정 추적", en: "Staged submissions: outline → draft → final" },
    desc: { ko: "과제를 단계(주제 선정, 개요, 초안, 수정)로 나누어 제출받아 학생의 사고 과정을 가시화합니다. 각 단계에서 AI 허용 범위를 달리 정할 수 있습니다.", en: "Break the assignment into stages (topic, outline, draft, revision) to make student thinking visible — with AI permissions set per stage." },
    fit: { ko: "글쓰기 중심 과목, 학기 프로젝트, 에세이·보고서 비중이 큰 수업", en: "Writing-intensive courses, term projects, essay/report-heavy courses" },
    pros: { ko: "발전 궤적이 보여 검증과 피드백을 겸함. AI 전면 의존을 구조적으로 어렵게 만듦", en: "The developmental arc doubles as verification and feedback; makes wholesale AI reliance structurally difficult" },
    cautions: { ko: "단계별 확인의 채점 부담. 단계를 형식적으로만 요구하면 효과 없음 — 각 단계에 간단한 피드백이나 체크포인트 필요", en: "Grading load across stages; perfunctory stages achieve nothing — each needs a real checkpoint or brief feedback" },
    examples: { ko: "Monash '초안·과정 문서를 통한 간접 관찰', Iowa 교수학습센터의 AIAS 운영 권고(단계별 제출), UCL Assessment Menu의 재설계 옵션", en: "Monash 'indirect observation through drafts', Iowa CTL's staged-submission guidance for AIAS, UCL Assessment Menu redesign options" }
  },
  {
    id: "ailog", lane: 2, levels: [3, 4], burden: "mid",
    name: { ko: "AI 사용기록 제출", en: "AI Usage Log" },
    short: { ko: "프롬프트·수정내역 + 성찰문 제출", en: "Prompts, tracked changes and a reflection" },
    desc: { ko: "AI 사용을 허용하되 프롬프트, 모델명, AI 응답, 그리고 학생이 무엇을 어떻게 수정했는지(Track Changes 등)를 함께 제출하게 합니다.", en: "Allow AI but require submission of prompts, model names, AI responses, and what the student changed and why (e.g., via Track Changes)." },
    fit: { ko: "정책실무·사례 분석 과제, AI 활용을 장려하려는 수업, 데이터분석 프로젝트", en: "Policy-practice assignments, courses that encourage AI use, data-analysis projects" },
    pros: { ko: "AI 사용의 투명성 확보와 AI 리터러시 교육을 겸함. '어떻게 썼는가'가 평가 가능한 증거로 남음", en: "Creates transparency and teaches AI literacy; 'how AI was used' becomes assessable evidence" },
    cautions: { ko: "기록 자체의 사후 조작 가능성 — 기록의 '완벽함'보다 성찰의 질을 평가할 것. 채점기준에 AI 활용의 질을 명시적으로 반영해야 함", en: "Logs can be reconstructed after the fact — grade the quality of reflection, not log completeness; marking criteria must explicitly weight quality of AI use" },
    examples: { ko: "Monash 예시 과제(프롬프트+Track Changes 수정내역), HKU 권장 방식(표지 인정 문구+프롬프트·모델명·응답 부록), Yale 인용 형식(프롬프트+접근일+URL)", en: "Monash example task (prompt + Track Changes), HKU's cover-sheet + appendix of prompts/models/responses, Yale citation format (prompt + date + URL)" }
  },
  {
    id: "critique", lane: 2, levels: [3], burden: "mid",
    name: { ko: "AI 비판·검증 과제", en: "AI Critique Assignment" },
    short: { ko: "AI 산출물의 오류를 찾아 개선하는 과제", en: "Find and fix the flaws in AI output" },
    desc: { ko: "AI가 생성한 답안·분석·정책보고서를 학생이 비판적으로 검증하고 개선하는 과제입니다. AI의 한계 인식과 비판적 사고를 동시에 기릅니다.", en: "Students critically evaluate and improve an AI-generated answer, analysis or policy brief — building critical thinking and awareness of AI's limits at once." },
    fit: { ko: "이론 적용력·비판적 사고가 목표인 과목, 글쓰기 수업, AI 활용 역량을 명시적 학습목표로 하는 수업", en: "Courses targeting critical application, writing courses, courses with AI literacy as an explicit outcome" },
    pros: { ko: "AI를 쓸수록 오히려 실력이 드러나는 구조. 정책 실무(AI 산출물 검증)와 직결되는 역량", en: "The more AI is used, the more student ability shows; mirrors real policy work (verifying AI output)" },
    cautions: { ko: "비판 자체를 AI에게 시킬 수 있음 — 수업 내 토론·발표와 결합하거나 구술 확인을 병행할 것. 좋은 '결함 있는 원문' 준비에 교수 노력 필요", en: "The critique itself can be AI-generated — pair with in-class discussion or a viva; preparing good flawed source material takes effort" },
    examples: { ko: "AIAS Level 3(비판적 평가·수정 요구), AIAS v1 Level 4 'AI 수행+인간 평가'의 계승, Sydney Lane 2의 '비판적 사고·독창성' 요구", en: "AIAS Level 3 (critical evaluation required), successor to AIAS v1 Level 4 'AI completion, human evaluation', Sydney Lane 2's critical-thinking requirement" }
  },
  {
    id: "performance", lane: 1, levels: [1, 2], burden: "mid",
    name: { ko: "실습·수행 평가", en: "Live Performance Task" },
    short: { ko: "데이터 분석, 시뮬레이션 등 실시간 수행", en: "Real-time data analysis, simulations, lab work" },
    desc: { ko: "수업 시간 내 데이터 분석, 정책 시뮬레이션, 협상 실습 등 실시간으로 수행하는 평가입니다. 감독 환경이면 Lane 1, 개방 환경이면 AI 활용 실습으로도 설계 가능합니다.", en: "In-class data analysis, policy simulations, negotiation exercises performed live. Supervised versions are Lane 1; open versions can become AI-augmented practice." },
    fit: { ko: "정량분석·방법론 과목, 정책실무·사례 수업, 참여 중심 수업", en: "Quantitative methods courses, policy-practice courses, participation-centred classes" },
    pros: { ko: "실무 역량을 직접 관찰. 수업 활동과 평가의 통합으로 별도 검증 불필요", en: "Directly observes applied skill; merges class activity and assessment, removing the need for separate verification" },
    cautions: { ko: "수업 시간 소요. 실시간 수행의 긴장이 불리한 학생 고려(부분 점수·재시도 설계). 장비·환경 준비 필요", en: "Consumes class time; consider students who underperform under live pressure (partial credit, retries); needs equipment/setup" },
    examples: { ko: "Monash '직접 관찰' 전략, Sydney Lane 1 'contemporaneous in-class assessment', UCL Category 1의 실습·토론 기반 평가", en: "Monash 'direct observation', Sydney Lane 1 'contemporaneous in-class assessment', UCL Category 1 lab/discussion-based formats" }
  },
  {
    id: "sampling", lane: 2, levels: [2, 3, 4], burden: "mid",
    name: { ko: "과제 + 표본 구술확인", en: "Assignment + Spot-Check Viva" },
    short: { ko: "과제 제출 후 일부 학생 무작위 구술 확인", en: "Submitted work plus randomised follow-up interviews" },
    desc: { ko: "일반 과제를 제출받되, 무작위 또는 의심 사례에 대해 5~10분의 짧은 구술 확인을 실시합니다. 전수 구술의 부담 없이 억지력을 확보합니다.", en: "Collect regular assignments, then run short 5–10 minute vivas with a random sample (or flagged cases). Deterrence without the cost of interviewing everyone." },
    fit: { ko: "중·대형 강의의 에세이·보고서 과제, 구술 전수 확인이 불가능한 수업", en: "Essay/report assignments in medium-to-large classes where full vivas are infeasible" },
    pros: { ko: "적은 시간으로 전체에 억지 효과. '누구든 설명을 요구받을 수 있다'는 기대가 자기 작업을 유도", en: "Small time investment, class-wide deterrence; the expectation of being asked induces authentic work" },
    cautions: { ko: "표본 선정 기준(무작위 원칙)을 실라버스에 사전 고지해야 공정성 확보. 구술 결과의 성적 반영 방식을 명확히 정의할 것", en: "Pre-announce the (random) selection rule in the syllabus for fairness; define clearly how viva outcomes affect grades" },
    examples: { ko: "UCL '의심 시 면담이 표준 1차 조치', Monash '구술 설명' 검증 전략, Sydney의 관문 배치 원리 응용", en: "UCL's standard first-step conversation, Monash 'verbal explanations' strategy, an application of Sydney's gateway principle" }
  }
],

// ---------------- 10 university cases ----------------
cases: [
  {
    id: "sydney", country: { ko: "호주", en: "Australia" },
    name: { ko: "시드니대학교", en: "University of Sydney" },
    tag: { ko: "Two-Lane 접근", en: "Two-Lane approach" },
    policyLevel: { ko: "전교 공통 정책 (Coursework Policy 반영)", en: "University-wide (embedded in Coursework Policy)" },
    posture: { ko: "2025년 1학기부터 AI 허용이 기본값 (시험·수업내 평가 제외)", en: "AI allowed by default from S1 2025 (except exams/in-class tests)" },
    points: {
      ko: ["평가를 Lane 1(보안·대면: 시험, 구술, 수업내 평가)과 Lane 2(개방: AI 기본 허용)로 이원화", "\"재택 과제의 AI 전면 금지는 실행 불가능하고 바람직하지도 않다\"(부총장보) — 보안은 관문에 집중", "비감독 평가에 단계적 허용 스케일 사용을 명시적으로 거부 (중간 단계 없음)", "Lane 2에서는 AI 사용 인정 + 비판적 사고·독창성 요구", "프로그램 수준 설계: 진급 시점·졸업 전에 보안 평가를 전략 배치"],
      en: ["Assessment split into Lane 1 (secured, in-person: exams, vivas, in-class) and Lane 2 (open: AI allowed by default)", "\"A blanket ban on take-home work is not practical, enforceable or desirable\" (PVC) — security concentrated at gateways", "Explicitly rejects graded permission scales for unsecured assessment (no 'amber')", "Lane 2 requires acknowledgment of AI use plus critical thinking and original work", "Program-level design: secured assessments placed at progression points and before graduation"]
    },
    url: "https://www.sydney.edu.au/news-opinion/news/2024/11/27/university-of-sydney-ai-assessment-policy.html"
  },
  {
    id: "monash", country: { ko: "호주", en: "Australia" },
    name: { ko: "모나쉬대학교", en: "Monash University" },
    tag: { ko: "AI Statement + 학습의 가시화", en: "AI Statements + visible learning" },
    policyLevel: { ko: "전교 프레임 내 과목(유닛) 단위 결정 — Chief Examiner가 명시 의무", en: "Unit-level decisions within a university framework — Chief Examiners must specify" },
    posture: { ko: "AI 제한 시 교육적·인증상 근거 명시 필요", en: "Restrictions require an articulated pedagogical or accreditation rationale" },
    points: {
      ko: ["2범주 체계: 'AI 사용 가능(교육자 가이드라인 내)' vs '비보조 인간 역량 증명 필요' — LMS의 AI Statement로 고지", "AI 탐지 도구 전면 불허: 승인된 탐지기 없음, 탐지기 출력은 부정행위 증거로 사용 불가", "대안: 직접 관찰, 구술 설명, 초안·과정 문서, 시기별 표본, 감독 환경, 아날로그 과제", "위반 2유형 명문화: 금지된 과제의 AI 사용 + AI 사용 미신고(허위 신고 포함)", "'내 과제를 AI가 풀 수 있나' 테스트 프로토콜, 프롬프트+Track Changes 제출 예시 제공"],
      en: ["Two categories: 'AI may be used within educator's guidelines' vs 'evidence of unassisted human skill required' — communicated via AI Statements in the LMS", "Detection tools banned outright: none approved, detector output inadmissible as evidence", "Alternatives: direct observation, verbal explanations, drafts and process documents, sampling over time, supervised settings, analog tasks", "Two defined breach triggers: using AI where prohibited, and failing to acknowledge AI use", "Provides a 'can AI do my assignment?' testing protocol and prompt + Track Changes exemplar tasks"]
    },
    url: "https://www.monash.edu/learning-teaching/teachhq/Teaching-practices/artificial-intelligence/ai-and-assessment"
  },
  {
    id: "oxford", country: { ko: "영국", en: "UK" },
    name: { ko: "옥스퍼드대학교", en: "University of Oxford" },
    tag: { ko: "명시적 허용 원칙", en: "Permitted-only-when-explicit" },
    policyLevel: { ko: "대학 공식 정책 'AI Use in Summative Assessment' (2025.7) + 학부·과목 재량", en: "University policy 'AI Use in Summative Assessment' (July 2025) + departmental discretion" },
    posture: { ko: "금지가 기본값 — 명시적으로 허용된 경우에만 사용 가능", en: "Prohibited by default — AI only where explicitly permitted" },
    points: {
      ko: ["Education Committee 공식 정책: 출제자와 응시자 모두에 적용", "과정 책임자가 허용 범주를 개발해 학생에게 고지 (2026.4 브리핑 노트)", "허용 시 전통 출처처럼 인용 + 사용 방식의 명확한 인정 요구", "무단 사용은 학사부정 — 표절 정의에 AI 생성 콘텐츠 포함하도록 개정", "Russell Group 5원칙 채택, 장애 지원 보조도구는 예외 인정"],
      en: ["Formal Education Committee policy applying to both assessment setters and students", "Course leaders develop categories of permitted AI use and communicate them (April 2026 briefing note)", "Where permitted: cite AI like traditional sources with clear acknowledgment of how it was used", "Unauthorised use is academic misconduct; plagiarism definition updated to cover AI content", "Adopts Russell Group's five principles; assistive tools exempt as disability accommodations"]
    },
    url: "https://governance.admin.ox.ac.uk/node/4646386"
  },
  {
    id: "ucl", country: { ko: "영국", en: "UK" },
    name: { ko: "UCL", en: "UCL" },
    tag: { ko: "3범주 체계", en: "Three-category system" },
    policyLevel: { ko: "전교 공통 3범주 프레임 + 범주 선택은 과제 설정 교수 재량", en: "University-wide 3-category framework; category chosen by the assessment setter" },
    posture: { ko: "\"금지 대신 지원\" — 보조적 사용 허용이 기본 입장", en: "\"Support, not prohibit\" — assistive use is the default stance" },
    points: {
      ko: ["Category 1: AI 사용 불가(형식 자체로 보안: 대면시험·구술·실습) / Category 2: 보조적 사용 / Category 3: AI가 필수·통합적 역할", "인정(acknowledgment) 의무, 정식 인용은 불요 — 전용 라이브러리 가이드 제공", "AI 탐지기 사용 안 함 (교직원의 학생 과제물 탐지기 입력 금지)", "의심 시 1차 조치는 학생 면담·조사용 구술(investigatory viva)", "교수 지원: 재설계 옵션 카드 40종 'Assessment Menu', 가이드 영상 6종"],
      en: ["Category 1: no AI (secured by format: in-person exams, vivas, labs) / Category 2: assistive use / Category 3: AI integral to the assessment", "Acknowledgment required, formal citation not — with a dedicated library guide", "No AI detectors used (staff barred from feeding student work into them)", "First step on suspicion: a conversation / investigatory viva", "Faculty support: 40-card 'Assessment Menu' and six redesign videos"]
    },
    url: "https://www.ucl.ac.uk/teaching-learning/generative-ai-hub/three-categories-genai-use-assessment"
  },
  {
    id: "harvard", country: { ko: "미국", en: "USA" },
    name: { ko: "하버드대학교 (FAS)", en: "Harvard University (FAS)" },
    tag: { ko: "3종 템플릿 정책", en: "Three template policies" },
    policyLevel: { ko: "단일 규정 없음 — 모든 교수가 자기 과목 정책을 정해 고지할 의무", en: "No single rule — every instructor must set and post a course policy" },
    posture: { ko: "과목별 상이 (템플릿: 최대 제한 / 최대 허용 / 혼합)", en: "Varies by course (templates: maximally restrictive / fully encouraging / mixed)" },
    points: {
      ko: ["3종 템플릿: ① 모든 단계 AI 금지 ② 인정·인용 조건부 허용 ③ 지정 과제만 허용", "정책은 Canvas(LMS)에 게시 의무", "자동 AI 탐지 의존 비권고 — 탐지·차단 SW 제공 계획 없음", "교수도 학생의 문서화된 동의 없이 학생 과제물을 AI에 입력 금지 (프라이버시)", "위반은 기존 학사부정 절차로 처리"],
      en: ["Three templates: ① AI forbidden at all stages ② allowed with acknowledgment and citation ③ allowed on designated assignments only", "Policies must be posted on the course Canvas site", "Advises against relying on automated detection; no detection software provided", "Faculty may not enter student work into AI systems without documented student permission", "Violations handled through existing misconduct procedures"]
    },
    url: "https://oue.fas.harvard.edu/faculty-resources/generative-ai-guidance/"
  },
  {
    id: "stanford", country: { ko: "미국", en: "USA" },
    name: { ko: "스탠퍼드대학교", en: "Stanford University" },
    tag: { ko: "Honor Code 기본값", en: "Honor Code default" },
    policyLevel: { ko: "대학은 Honor Code 차원의 기본값만 설정, 과목별 정책은 교수 재량", en: "University sets only an Honor Code default; course policies at instructor discretion" },
    posture: { ko: "교수가 침묵하면 'AI = 타인의 조력'으로 취급 — 과제·시험의 실질적 AI 완성은 금지", en: "Absent instructor guidance, AI is treated like help from another person — substantially completing work with AI is prohibited" },
    points: {
      ko: ["기본 규칙: 시험·과제 문항을 AI에 입력해 실질적으로 완성하는 것은 Honor Code 위반", "부수적 사용 이상은 인정 의무 — '의심스러우면 공개'가 기본", "과목 정책은 실라버스에 명시·소통 의무", "탐지 SW를 쓸 경우 학생에게 사전 고지 권고", "2023년 2월 채택, 도구 발전에 따라 갱신 여지 명시"],
      en: ["Default: entering exam or assignment questions into AI to substantially complete them violates the Honor Code", "Non-incidental use must be acknowledged — 'disclose when in doubt'", "Course policies must be set and communicated in the syllabus", "Advance notice recommended if detection software may be used", "Adopted February 2023 with an explicit commitment to update as tools evolve"]
    },
    url: "https://communitystandards.stanford.edu/generative-ai-policy-guidance"
  },
  {
    id: "yale", country: { ko: "미국", en: "USA" },
    name: { ko: "예일대학교", en: "Yale University" },
    tag: { ko: "샘플 문구 스펙트럼", en: "Sample statement spectrum" },
    policyLevel: { ko: "과목 단위 교수 재량 — Poorvu Center가 모델 정책 제공", en: "Course-level discretion — model policies from the Poorvu Center" },
    posture: { ko: "과목별 상이 (금지 ~ 장려·필수 스펙트럼)", en: "Varies (spectrum from prohibited to encouraged/required)" },
    points: {
      ko: ["샘플 실라버스 문구가 사실상의 다단계 체계: 금지 / 출처표기 허용 / 공개 허용 / 장려·필수", "구체적 인용 형식: 프롬프트 + 접근일 + URL", "'무엇을 썼는가'가 아니라 '어떻게 썼는가'를 각주로 설명하는 과정 공개 모델", "AI 탐지 도구 비지지 — 기존 학칙 절차로 처리", "교수 지원: AI-Resilient Assessment 가이드, 과제 사례집, AI Course Revision Grant"],
      en: ["Sample statements form a de facto multi-level system: prohibited / permitted with attribution / permitted with disclosure / encouraged-required", "Concrete citation format: prompt + access date + URL", "Process-disclosure model: footnotes explaining how AI was used, not just that it was", "Does not support AI detection tools; standard integrity procedures apply", "Support: AI-Resilient Assessment guidance, case studies, AI Course Revision Grants"]
    },
    url: "https://poorvucenter.yale.edu/teaching/teaching-resource-library/ai-guidance-for-teachers"
  },
  {
    id: "nus", country: { ko: "싱가포르", en: "Singapore" },
    name: { ko: "싱가포르국립대학교 (NUS)", en: "National University of Singapore" },
    tag: { ko: "단일 정책 + AI 리터러시 제도화", en: "Single policy + institutional AI literacy" },
    policyLevel: { ko: "단일 대학 정책 문서 'Policy for Use of AI in Teaching and Learning' (2026.4 개정)", en: "Single policy document 'Policy for Use of AI in Teaching and Learning' (rev. April 2026)" },
    posture: { ko: "Human-AI Partnership — 스마트·책임·현명한 사용", en: "Human-AI Partnership — smart, responsible, wise use" },
    points: {
      ko: ["3대 축: Human-AI 파트너십 / AI의 한계 인식 / 학문적 정직성(표절 금지·출처 표기)", "신입생 전원 대상 AI 사용 교육 모듈(THE1005) 운영 — 학생 AI 리터러시의 제도화", "AI 사용의 적절한 출처 표기 의무", "정책 본문은 교수학습센터(CTLT) 관리 — 대학 차원의 일원화된 관리 사례"],
      en: ["Three pillars: the Human-AI Partnership / understanding AI's limitations / academic integrity (no plagiarism, proper attribution)", "Mandatory AI-use module for all first-years (THE1005) — institutionalised student AI literacy", "Proper attribution of AI use required", "Policy maintained centrally by the teaching centre (CTLT) — a model of unified university-level stewardship"]
    },
    url: "https://ctlt.nus.edu.sg/wp-content/uploads/2026/04/Policy-for-Use-of-AI-in-Teaching-and-Learning.pdf"
  },
  {
    id: "ntu", country: { ko: "싱가포르", en: "Singapore" },
    name: { ko: "난양공과대학교 (NTU)", en: "Nanyang Technological University" },
    tag: { ko: "허용 기본값 + 선언 의무", en: "Default-allow + declaration" },
    policyLevel: { ko: "대학 공식 성명(2025.6) + 과제 단위 교수 금지 재량", en: "Official university statement (June 2025) + per-assignment instructor discretion to prohibit" },
    posture: { ko: "AI 사용 허용이 기본값 — \"AI는 계속 존재한다\"", en: "AI permitted by default — \"AI is here to stay\"" },
    points: {
      ko: ["목표: 생산적·윤리적·비판적 AI 사용 역량", "선언(declaration) 의무 + 생성 콘텐츠의 최종 책임은 학생(사실 확인·출처 인용)", "교수가 특정 과제에서 금지 가능 — 단, 사유를 학생에게 명확히 고지해야", "실제 집행: 연구 역량·독창성 평가 과제에서 무단 사용 학생 3명 징계 사례 공개"],
      en: ["Goal: productive, ethical and critical use of AI", "Declaration required; students bear final responsibility for AI content (accuracy, citation)", "Instructors may prohibit AI for specific assignments — with reasons clearly communicated", "Enforced in practice: three students penalised for unauthorised use in a course assessing originality and research skills"]
    },
    url: "https://www.ntu.edu.sg/research/research-at-ntu/detail/comment-on-the-use-of-ai-in-education"
  },
  {
    id: "hku", country: { ko: "홍콩", en: "Hong Kong" },
    name: { ko: "홍콩대학교 (HKU)", en: "University of Hong Kong" },
    tag: { ko: "금지→수용 전환 사례", en: "From ban to embrace" },
    policyLevel: { ko: "Senate 승인(2023.6) 전교 프레임 + 과제 단위 교수 재량", en: "Senate-endorsed framework (June 2023) + per-assignment discretion" },
    posture: { ko: "2023년 초 전면 금지 → AI 리터러시 필수 역량으로 전환", en: "Early-2023 ban reversed into AI literacy as a core competency" },
    points: {
      ko: ["6개 영역 프레임: 접근 형평, 보안, AI 리터러시, 교수법, 평가, 진실성", "번호 스케일 없이 목적 기반 판단: '그 과제가 기르려는 기술을 AI가 무력화하면 부적절'", "권장 공개 방식: 과제 표지 인정 문구 + 사용 방식 설명 + 필요시 프롬프트·모델명·응답 부록", "'Course Cover Sheet for Acceptable Use of AI Tools' 양식, 적절/부적절 사용 체크리스트 제공", "전 구성원에 기관 GenAI 접근 제공 (학생 월 50만 토큰) — 접근 형평 정책의 실행"],
      en: ["Six-area framework: equitable access, security, AI literacy, pedagogy, assessment, integrity", "Purpose-based test instead of a numbered scale: AI use is inappropriate if it obviates the skills the task develops", "Recommended disclosure: cover-page acknowledgment + explanation of use + optional appendix of prompts, models, responses", "Provides a 'Course Cover Sheet for Acceptable Use of AI Tools' and use checklists", "Institutional GenAI access for all (500k tokens/month for students) — equity in practice"]
    },
    url: "https://tl.hku.hk/genai/"
  }
],

// ---------------- syllabus templates (per AIAS level) ----------------
templates: [
  {
    level: 1,
    title: { ko: "Level 1 · No AI (감독 평가용)", en: "Level 1 · No AI (for supervised assessment)" },
    ko: "이 평가는 여러분 자신의 지식과 역량을 확인하기 위한 것으로, 감독 환경에서 AI 도구 없이 진행됩니다. 시험 중 생성형 AI를 포함한 모든 외부 도구의 사용은 금지되며, 위반 시 학사부정 절차가 적용됩니다. 시험 준비(복습·연습) 단계에서의 AI 활용은 무방합니다.",
    en: "This assessment verifies your own knowledge and skills and takes place in a supervised setting without AI tools. Use of any external aid, including generative AI, is prohibited during the assessment and will be handled under academic misconduct procedures. You are welcome to use AI while preparing and revising beforehand."
  },
  {
    level: 2,
    title: { ko: "Level 2 · AI Planning (계획 단계만 허용)", en: "Level 2 · AI Planning" },
    ko: "이 과제에서는 브레인스토밍, 개요 작성, 초기 자료조사 등 계획 단계에 한해 생성형 AI를 사용할 수 있습니다. 제출물 본문은 AI의 도움 없이 직접 작성해야 합니다. 계획 단계에서 AI를 사용한 경우, 제출물 끝에 어떤 도구를 어떤 용도로 사용했는지 2~3문장으로 밝혀 주세요.",
    en: "For this assignment you may use generative AI only for planning: brainstorming, outlining, and initial research. The submitted text itself must be written without AI assistance. If you used AI in planning, add two or three sentences at the end describing which tools you used and for what purpose."
  },
  {
    level: 3,
    title: { ko: "Level 3 · AI Collaboration (협업 허용 + 비판적 검증)", en: "Level 3 · AI Collaboration" },
    ko: "이 과제에서는 초안 작성, 피드백, 다듬기에 생성형 AI를 활용할 수 있습니다. 다만 AI 산출물을 그대로 제출해서는 안 되며, 내용의 정확성을 직접 검증하고 여러분의 분석과 판단으로 수정·발전시켜야 합니다. 제출 시 다음을 포함하세요: (1) 사용한 AI 도구와 주요 프롬프트, (2) AI 산출물에서 발견한 한계나 오류와 이를 어떻게 개선했는지에 대한 간단한 성찰(반 쪽 이내). 제출물의 모든 내용에 대한 최종 책임은 여러분에게 있습니다.",
    en: "You may use generative AI for drafting, feedback, and refinement. However, AI output must not be submitted as-is: verify its accuracy and develop it with your own analysis and judgment. With your submission, include (1) the tools and key prompts you used, and (2) a brief reflection (half a page max) on the limitations or errors you found in the AI output and how you addressed them. You bear full responsibility for everything you submit."
  },
  {
    level: 4,
    title: { ko: "Level 4 · Full AI (전면 허용)", en: "Level 4 · Full AI" },
    ko: "이 과제에서는 생성형 AI를 자유롭게 활용할 수 있으며, 평가는 최종 결과물의 품질을 중심으로 이루어집니다. AI를 사용한 경우 사용 사실을 간단히 인정(acknowledge)해 주세요. 사실관계 오류, 부적절한 인용 등 결과물의 모든 문제는 AI가 아닌 여러분의 책임입니다. 결과물의 완성도 기준이 그만큼 높게 적용됨을 유의하세요.",
    en: "You may use generative AI freely; assessment focuses on the quality of the final product. Briefly acknowledge any AI use. All problems in the work — factual errors, improper citations — are your responsibility, not the AI's. Note that the bar for quality is correspondingly higher."
  },
  {
    level: 5,
    title: { ko: "Level 5 · AI Exploration (AI 활용 자체가 과제)", en: "Level 5 · AI Exploration" },
    ko: "이 과제의 목표는 AI를 활용한 새로운 문제해결 방식을 탐구하는 것입니다. 생성형 AI의 창의적 활용을 적극 권장하며, 평가는 (1) AI 활용 전략의 적절성과 창의성, (2) 산출물의 품질, (3) 활용 과정에 대한 성찰의 깊이를 기준으로 합니다. 사용한 도구, 접근 방법, 시행착오를 포함한 과정 기록을 함께 제출하세요.",
    en: "The goal of this assignment is to explore new, AI-augmented ways of solving problems. Creative use of generative AI is encouraged. Assessment criteria: (1) the aptness and creativity of your AI strategy, (2) the quality of the outcome, and (3) the depth of your reflection on the process. Submit a process log covering tools used, approaches, and trial-and-error."
  }
],

// ---------------- checklist ----------------
checklist: [
  {
    phase: { ko: "학기 시작 전", en: "Before the semester" },
    items: {
      ko: [
        "각 평가 항목에 AI 허용 수준(Level 1~5)을 지정했다",
        "실라버스에 AI 정책 문구를 포함하고 첫 수업에서 설명할 계획이다",
        "핵심 학습목표를 검증하는 관문 평가(Lane 1)를 한 개 이상 배치했다",
        "내 과제를 AI에 입력해 어느 수준까지 수행 가능한지 직접 확인해 봤다 (Monash 권장)"
      ],
      en: [
        "Assigned an AI permission level (1–5) to every assessment component",
        "Included an AI policy statement in the syllabus, to be explained in the first class",
        "Placed at least one secured gateway assessment (Lane 1) covering core outcomes",
        "Tested my own assignments against AI to see how well it performs them (per Monash)"
      ]
    }
  },
  {
    phase: { ko: "과제 설계 시", en: "When designing an assignment" },
    items: {
      ko: [
        "허용 수준과 함께 '왜 이 수준인지'(어떤 역량을 기르는 과제인지)를 학생에게 설명한다",
        "AI 허용 과제라면 사용 공개 방식(인정 문구 / 프롬프트 기록 / 성찰문)을 정했다",
        "라벨만 바꾸지 않고 과제 구조를 재설계했다 (단계 제출, 수업 연계, 과정 증거 등)",
        "채점기준(루브릭)에 AI 시대에 맞는 항목(비판적 검증, 분석의 독창성)을 반영했다"
      ],
      en: [
        "Explain not just the level but why — what skills the task is meant to build",
        "For AI-permitted tasks, chose a disclosure format (acknowledgment / prompt log / reflection)",
        "Redesigned the task structure, not just the label (staged submissions, in-class links, process evidence)",
        "Updated the rubric with AI-era criteria (critical verification, originality of analysis)"
      ]
    }
  },
  {
    phase: { ko: "평가·검증 시", en: "During assessment and verification" },
    items: {
      ko: [
        "AI 탐지 도구의 판정을 부정행위의 증거로 사용하지 않는다 (10개교 공통 관행)",
        "의심 사례의 1차 대응은 학생과의 대화·구술 확인이다",
        "학생 과제물을 학생 동의 없이 외부 AI 서비스에 입력하지 않는다 (Harvard 원칙)",
        "표본 구술확인을 쓴다면 무작위 선정 원칙을 사전에 고지했다"
      ],
      en: [
        "Never treat AI-detector output as evidence of misconduct (consensus across all 10 universities)",
        "First response to suspicion is a conversation or short viva with the student",
        "Do not enter student work into external AI services without student consent (Harvard's rule)",
        "If using spot-check vivas, the random-selection rule was announced in advance"
      ]
    }
  }
],

// ---------------- FAQ ----------------
faq: [
  {
    q: { ko: "AI 탐지 도구를 써도 되나요?", en: "Can I use AI detection tools?" },
    a: { ko: "조사한 10개교 중 어느 곳도 탐지 도구를 신뢰하지 않습니다. Monash는 탐지기 출력의 증거 사용을 금지하고, UCL은 아예 사용하지 않으며, Yale·Harvard는 비권고 입장입니다. 오탐(특히 비원어민 글에 대한)이 많고 신뢰성이 검증되지 않았기 때문입니다. 검증이 필요하다면 구술 확인, 과정 증거, 감독 환경이 대안입니다.", en: "None of the 10 universities surveyed trusts them. Monash bans detector output as evidence, UCL doesn't use them at all, and Yale and Harvard advise against them — false positives (especially for non-native writers) are common and reliability is unproven. Verify through conversations, process evidence, and supervised settings instead." }
  },
  {
    q: { ko: "학생이 AI 사용을 부인하면 어떻게 하나요?", en: "What if a student denies using AI?" },
    a: { ko: "탐지기 판정으로 다투지 말고, 제출물에 대한 짧은 구술 확인을 하세요. 핵심 논지를 설명하게 하고, 특정 문단의 근거나 용어 선택 이유를 물어보면 본인 작업 여부가 대체로 드러납니다. UCL은 이를 'investigatory viva'로 공식화했습니다. 처음부터 과정 증거(초안, 단계 제출)를 요구하는 과제 설계가 이런 상황 자체를 줄여줍니다.", en: "Don't argue from a detector score — hold a short viva on the submission. Ask the student to explain the core argument or justify specific passages; authentic authorship usually shows. UCL formalises this as an 'investigatory viva'. Designing assignments with process evidence (drafts, staged submissions) prevents most such disputes in the first place." }
  },
  {
    q: { ko: "그냥 전부 필기시험으로 돌아가면 안 되나요?", en: "Why not just return to written exams for everything?" },
    a: { ko: "가능하지만 비용이 큽니다. 시드니대학의 결론은 '모든 평가의 보안화는 교수·학생 부담 면에서 지속 불가능하다'였습니다. 시험은 지식 확인에는 강하지만 분석·종합·실무 역량 평가에는 한계가 있고, 학습을 지원하는 평가(피드백 기능)를 잃게 됩니다. 권장 조합은 핵심 관문(중간·기말)만 보안 평가로 하고 나머지는 개방형으로 설계하는 것입니다.", en: "You can, but at a cost. Sydney's conclusion: securing every assessment is untenable for staff and student workload. Exams verify knowledge well but poorly assess analysis, synthesis and applied skills, and you lose assessment-for-learning. The recommended mix: secure the key gateways (midterm/final) and design the rest as open assessment." }
  },
  {
    q: { ko: "AI 사용 공개는 어떤 형식으로 받아야 하나요?", en: "What form should AI-use disclosure take?" },
    a: { ko: "부담 순으로 세 가지가 있습니다. ① 간단한 인정 문구(UCL식: \"이 과제에 ChatGPT를 개요 작성에 사용함\") ② 사용 방식 설명(Yale식: 어떻게 썼는지 각주로) ③ 전체 기록 제출(HKU·Monash식: 프롬프트, 모델명, 수정내역). AI 활용의 질 자체를 평가하려면 ③, 투명성 확보가 목적이면 ①로 충분합니다.", en: "Three tiers by burden: ① a simple acknowledgment (UCL-style: \"ChatGPT was used for outlining\"); ② an explanation of how (Yale-style footnotes); ③ a full log (HKU/Monash-style: prompts, model names, tracked changes). Use ③ when grading the quality of AI use itself; ① suffices for basic transparency." }
  },
  {
    q: { ko: "대형 강의에서는 구술 확인이 현실적으로 불가능한데요?", en: "Vivas are impossible in my large class — what then?" },
    a: { ko: "전수 확인 대신 표본 구술확인을 쓰세요. 무작위로 일부 학생만 5~10분 확인해도 '누구든 설명을 요구받을 수 있다'는 기대가 수업 전체에 억지력을 만듭니다. 단, 무작위 선정 원칙을 실라버스에 미리 고지해야 공정합니다. 그 외에 대형 강의에 적합한 방식은 감독형 시험과 단계별 제출(과정중심)입니다.", en: "Use spot-check vivas: interview a random sample for 5–10 minutes each. The expectation that anyone might be asked deters the whole class. Announce the random-selection rule in the syllabus for fairness. Supervised exams and staged submissions also scale well to large classes." }
  },
  {
    q: { ko: "AI를 허용하면 성적 변별력이 사라지지 않나요?", en: "If AI is allowed, how do grades still differentiate students?" },
    a: { ko: "채점기준을 'AI가 잘하는 것'에서 'AI를 잘 쓰는 것'으로 옮기면 변별력이 유지됩니다. 문장력·형식 완성도의 배점을 줄이고, 분석의 독창성, 맥락 적합성(예: 한국 정책 현실 반영), AI 산출물의 오류를 잡아냈는지, 근거의 검증 여부에 배점을 두세요. 시드니대학도 '고차원 역량 중심 루브릭'을 재설계의 핵심으로 지원합니다.", en: "Shift the rubric from what AI does well to what using AI well requires: reduce weight on fluency and polish; add weight on originality of analysis, contextual fit (e.g., grounding in actual policy settings), catching AI errors, and verified evidence. Sydney supports exactly this with rubrics emphasising higher-order skills." }
  },
  {
    q: { ko: "실라버스에는 최소한 무엇을 써야 하나요?", en: "What's the minimum my syllabus should say?" },
    a: { ko: "조사된 대학들의 공통 요건은 세 가지입니다: ① 이 수업(과제별)에서 AI 사용이 허용되는 범위, ② 사용 시 공개 방법, ③ 위반 시 처리 방침. 여기에 '왜 이 수준인지'(이 과제가 기르려는 역량)를 한 문장 덧붙이면 학생의 수용도가 크게 올라갑니다. 이 사이트의 템플릿 페이지에서 수준별 문구를 복사해 수정하시면 됩니다.", en: "Three elements are common across all universities: ① what AI use is permitted (per assignment), ② how to disclose it, ③ how violations are handled. Adding one sentence on why — the skills the task builds — greatly improves student buy-in. Copy and adapt the level-specific statements on the Templates page." }
  },
  {
    q: { ko: "이 가이드는 KDI대학원의 공식 규정인가요?", en: "Is this guide an official KDI School regulation?" },
    a: { ko: "아닙니다. 본 가이드는 교원의 평가 설계를 돕기 위한 참고 자료이며, 학칙이나 공식 지침이 아닙니다. 각 수업의 평가 방식은 교수 재량입니다. 인용된 해외 대학 정책도 계속 개정되므로, 인용이 필요하면 원문 링크에서 최신 버전을 확인하세요.", en: "No. It is a reference resource to support assessment design, not a regulation or official directive — assessment remains at each instructor's discretion. The cited policies are also revised over time; check the original links for the latest versions." }
  }
],

// ---------------- wizard ----------------
wizard: {
  questions: [
    {
      id: "size", multi: false,
      q: { ko: "수강 인원은 어느 정도인가요?", en: "How large is your class?" },
      opts: [
        { v: "small", t: { ko: "소형 (~15명)", en: "Small (up to 15)" } },
        { v: "medium", t: { ko: "중형 (16~40명)", en: "Medium (16–40)" } },
        { v: "large", t: { ko: "대형 (41명~)", en: "Large (41+)" } }
      ]
    },
    {
      id: "subject", multi: false,
      q: { ko: "과목의 성격에 가장 가까운 것은?", en: "Which best describes the subject?" },
      opts: [
        { v: "theory", t: { ko: "이론·개념 중심", en: "Theory & concepts" } },
        { v: "quant", t: { ko: "정량분석·방법론", en: "Quantitative methods" } },
        { v: "policy", t: { ko: "정책실무·사례", en: "Policy practice & cases" } },
        { v: "writing", t: { ko: "글쓰기 중심", en: "Writing-intensive" } }
      ]
    },
    {
      id: "format", multi: false,
      q: { ko: "수업 운영 방식은?", en: "How is the class taught?" },
      opts: [
        { v: "lecture", t: { ko: "강의 중심", en: "Lecture-centred" } },
        { v: "mixed", t: { ko: "강의 + 토론 혼합", en: "Mixed lecture & discussion" } },
        { v: "participation", t: { ko: "토론·세미나 등 참여 중심", en: "Participation-centred (seminar)" } }
      ]
    },
    {
      id: "artifacts", multi: true,
      q: { ko: "주로 사용하는(계획 중인) 평가물은? (복수 선택)", en: "Which assessments do you use or plan to use? (select all)" },
      opts: [
        { v: "exam", t: { ko: "지필·구술 시험", en: "Written/oral exams" } },
        { v: "essay", t: { ko: "에세이·보고서", en: "Essays & reports" } },
        { v: "project", t: { ko: "데이터분석·프로젝트", en: "Data analysis & projects" } },
        { v: "presentation", t: { ko: "발표·토론", en: "Presentations & discussion" } }
      ]
    },
    {
      id: "stance", multi: false,
      q: { ko: "학생의 AI 활용에 대한 기본 방침은?", en: "Your basic stance on student AI use?" },
      opts: [
        { v: "restrict", t: { ko: "가능한 제한하고 싶다", en: "Restrict as much as possible" } },
        { v: "controlled", t: { ko: "통제된 범위에서 허용하고 싶다", en: "Allow within controlled bounds" } },
        { v: "embrace", t: { ko: "적극 활용하게 하고 싶다", en: "Actively encourage it" } },
        { v: "unsure", t: { ko: "아직 모르겠다 (추천받고 싶다)", en: "Not sure yet — recommend for me" } }
      ]
    },
    {
      id: "capacity", multi: false,
      q: { ko: "검증(구술·과정 확인 등)에 쓸 수 있는 시간·노력은?", en: "Time you can spend on verification (vivas, process checks)?" },
      opts: [
        { v: "low", t: { ko: "부담을 최소화하고 싶다", en: "Keep it minimal" } },
        { v: "high", t: { ko: "일정 부담은 감수할 수 있다", en: "Some extra effort is fine" } }
      ]
    }
  ],
  artifactNames: {
    exam: { ko: "지필·구술 시험", en: "Written/oral exams" },
    essay: { ko: "에세이·보고서", en: "Essays & reports" },
    project: { ko: "데이터분석·프로젝트", en: "Data analysis & projects" },
    presentation: { ko: "발표·토론", en: "Presentations & discussion" }
  },
  // per-artifact base affinity to methods
  affinity: {
    exam:         { supervised: 3, oral: 2, performance: 1 },
    essay:        { process: 3, ailog: 2, critique: 2, sampling: 2, oral: 1 },
    project:      { performance: 3, process: 2, ailog: 2, critique: 1, sampling: 1 },
    presentation: { oral: 3, performance: 2, critique: 1 }
  },
  // modifiers[answerKey][answerValue] = {methodId: delta}
  modifiers: {
    size: {
      small: { oral: 2 },
      medium: { sampling: 1 },
      large: { oral: -3, supervised: 1, sampling: 1 }
    },
    subject: {
      theory: { supervised: 1, oral: 1 },
      quant: { performance: 1, supervised: 1 },
      policy: { performance: 1, ailog: 1 },
      writing: { process: 1, critique: 1 }
    },
    format: {
      lecture: { supervised: 1, sampling: 1 },
      mixed: {},
      participation: { oral: 1, performance: 1 }
    },
    stance: {
      restrict: { supervised: 2, oral: 1, process: 1, ailog: -2, critique: -1 },
      controlled: { process: 1, ailog: 1, sampling: 1 },
      embrace: { ailog: 2, critique: 2, process: 1, supervised: -1 },
      unsure: {}
    },
    capacity: {
      low: { oral: -2, process: -1, supervised: 1 },
      high: { oral: 1 }
    }
  },
  // stance -> suggested AIAS levels text
  levelSuggestion: {
    restrict: {
      ko: "Level 1~2 권장 — 관문 평가는 Level 1(감독), 재택 과제는 Level 2(계획 단계만). 단, 재택 과제의 AI 제한은 실제 집행이 어렵다는 점(10개교 공통 인식)을 감안해 과정 증거를 함께 요구하세요.",
      en: "Levels 1–2 — Level 1 (supervised) for gateways, Level 2 (planning only) for take-home work. Note that restricting AI on take-home work is hard to enforce (a consensus finding), so pair it with process evidence."
    },
    controlled: {
      ko: "Level 2~3 권장 — 과제별로 계획 단계 허용(L2) 또는 협업 허용+비판적 검증(L3)을 지정하고, 사용 공개 방식을 명확히 정하세요.",
      en: "Levels 2–3 — assign AI Planning (L2) or AI Collaboration with critical verification (L3) per assignment, with a clear disclosure format."
    },
    embrace: {
      ko: "Level 3~5 권장 — 협업(L3)을 기본으로 하되, AI 활용 역량 자체가 목표인 과제는 L4~5로 설계하고 채점기준을 '결과물 품질 + 활용의 질'로 조정하세요.",
      en: "Levels 3–5 — default to Collaboration (L3); design L4–5 tasks where AI capability is itself the goal, and shift rubrics toward output quality plus quality of AI use."
    },
    unsure: {
      ko: "Two-lane 조합 권장 — 핵심 관문(중간·기말)은 Level 1(감독)으로 성취를 확실히 검증하고, 나머지 과제는 Level 3(협업+비판적 검증)으로 설계하는 것이 조사된 대학들의 가장 표준적인 조합입니다.",
      en: "A two-lane mix — verify attainment with Level 1 (supervised) gateways at midterm/final, and design remaining assignments at Level 3 (collaboration with critical verification). This is the most standard combination among the universities surveyed."
    }
  },
  // reason snippets per method (shown in results)
  reasons: {
    supervised: { ko: "AI 배제가 실제로 보장되는 유일한 형식으로, 핵심 관문 검증에 적합합니다.", en: "The only format where AI absence is assured — ideal for gateway verification." },
    oral: { ko: "AI가 실시간으로 대체할 수 없어 이해의 깊이를 직접 확인할 수 있습니다.", en: "AI cannot replicate it live; probes depth of understanding directly." },
    process: { ko: "단계별 제출로 사고 과정이 드러나 검증과 피드백을 겸합니다.", en: "Staged submissions make thinking visible — verification and feedback in one." },
    ailog: { ko: "AI 사용을 투명하게 만들고 활용의 질 자체를 평가할 수 있습니다.", en: "Makes AI use transparent and lets you grade the quality of that use." },
    critique: { ko: "AI를 쓸수록 학생의 실력이 드러나는 구조로, 비판적 사고를 기릅니다.", en: "Student ability shows through the critique itself; builds critical thinking." },
    performance: { ko: "실시간 수행으로 실무 역량을 직접 관찰하며 별도 검증이 불필요합니다.", en: "Live performance is directly observed — no separate verification needed." },
    sampling: { ko: "적은 시간으로 수업 전체에 억지 효과를 만드는 현실적 절충안입니다.", en: "A pragmatic compromise: class-wide deterrence for a small time investment." }
  }
}

};
