---
theme: default
title: "10년 쓴 Neovim을 요즘 거의 안 켭니다"
author: vimkim
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
highlighter: shiki
transition: slide-left
duration: 20min
timer: countdown
css: unocss
presenter: dev
---

<div class="border-l-4 border-teal-700 pl-6 py-1">
  <div class="kicker">vimrc 2026 / 20분 발표</div>

# 10년 쓴 Neovim을<br/>요즘 거의 안 켭니다

  <p class="text-lg text-slate-600 mt-3 max-w-2xl leading-relaxed">
    140만 줄 C/C++ DB 엔진에서 <strong>Herdr, CLI, 데몬, Skill</strong>로<br/>
    토큰 소모를 줄이고 설계 검증까지 자동화한 지난 1년의 기록
  </p>
</div>

<div class="mt-10 pt-5 border-t border-slate-200 grid grid-cols-3 gap-6 max-w-2xl text-sm">
  <div>
    <div class="font-mono text-xs text-slate-500">에디터 이력</div>
    <div class="font-semibold text-slate-900 mt-0.5">2015년부터 Vim / Neovim</div>
  </div>
  <div>
    <div class="font-mono text-xs text-slate-500">실무 코드베이스</div>
    <div class="font-semibold text-slate-900 mt-0.5">CUBRID 엔진 1,405,634줄</div>
  </div>
  <div>
    <div class="font-mono text-xs text-slate-500">발표자</div>
    <div class="font-semibold text-slate-900 mt-0.5">vimkim (github.com/vimkim)</div>
  </div>
</div>

<!--
[00:00 - 00:45] 오프닝
안녕하세요, CUBRID에서 데이터베이스 엔진을 개발하는 vimkim입니다.
오늘 vimrc 무대에 섰는데 처음부터 고백을 하나 해야 합니다. 제가 2015년부터 10년 넘게 Vim이랑 Neovim만 주력 에디터로 썼고 cubrid.nvim 같은 플러그인까지 만들었는데, 지난 1년 동안 코딩 환경이 바뀌면서 요즘은 Neovim을 거의 안 켭니다.
Vim을 그만둔 건 아니고, 내 손에 맞게 CLI와 데몬을 깎아 쓰던 감각이 에디터 밖으로 번졌다고 보시면 됩니다. 오늘 20분 동안 140만 줄짜리 C/C++ DB 엔진에서 어떻게 토큰을 아끼면서 에이전트 작업을 자동화했는지 공유하겠습니다.
-->

---
layout: default
---

# 에디터 한 창에서, 여러 터미널 워크스페이스 관리로

<p class="lead-line">2015년부터 <code>.vimrc</code>와 <code>LazyVim</code>을 손보던 습관이 이제는 에이전트 작업 환경으로 옮겨왔습니다.</p>

<div class="grid grid-cols-2 gap-6 h-[305px]">
  <div class="flex flex-col gap-2">
    <div class="flex items-baseline justify-between border-b border-slate-200 pb-1">
      <span class="text-xs font-semibold text-slate-900">이전 (2015–2025)</span>
      <span class="font-mono text-xs text-slate-500">Neovim + LazyVim + Tmux</span>
    </div>
    <div class="flex-1 min-h-0">
      <MediaSlot
        src="/media/before-neovim.png"
        filename="public/media/before-neovim.png"
        label="AI 도입 전 Neovim 화면"
        hint="just fetch-readme-shots 실행 시 자동 저장"
      />
    </div>
  </div>
  <div class="flex flex-col gap-2">
    <div class="flex items-baseline justify-between border-b border-teal-700 pb-1">
      <span class="text-xs font-semibold text-teal-800">현재 (2026)</span>
      <span class="font-mono text-xs text-teal-700">Herdr Space + CLI + Agent</span>
    </div>
    <div class="flex-1 min-h-0">
      <MediaSlot
        src="/media/after-herdr.png"
        filename="public/media/after-herdr.png"
        label="현재 Herdr 워크스페이스 화면"
        hint="just fetch-readme-shots 실행 시 자동 저장"
      />
    </div>
  </div>
</div>

<p class="mt-3 text-xs text-slate-600 border-t border-slate-200 pt-2.5">
  직접 코드를 타이핑하는 시간은 줄고, <strong>브랜치 격리, 작업 분해, 상태 복구, 설계 검증</strong>에 쓰는 시간이 대부분이 됐습니다.
</p>

<!--
[00:45 - 01:45] 작업 방식의 변화
왼쪽이 예전 제 화면입니다. LazyVim에 터미널 멀티플렉서를 띄워놓고 직접 코드를 치던 시절이죠.
오른쪽이 요즘 제 화면입니다. 왼쪽엔 티켓별로 열린 Herdr Space 목록이 있고, 오른쪽엔 에이전트 세션들이 붙어 있습니다.
직접 코드를 치는 시간은 줄고, 대신 에이전트가 서로 발을 밟지 않게 환경을 격리하고, 작업을 쪼개고, 검증하는 일을 주로 합니다.
-->

---
layout: default
---

# 140만 줄 DB 엔진에서 채팅 한 창으로 일하면 생기는 문제

<p class="lead-line"><code>CUBRID/cubrid</code> (<code>develop</code>) 실제 규모와 단순 프롬프팅의 한계</p>

<div class="grid grid-cols-12 gap-6 items-start mt-2">
  <div class="col-span-5 flex flex-col">
    <div class="pb-3">
      <div class="big-stat">1,405,634</div>
      <div class="text-xs text-slate-500 mt-1 font-mono">순수 코드 라인 수 (2,579 files · 주석/공백 제외)</div>
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">1. 로그만 붙여넣어도 컨텍스트 포화</div>
        <div class="text-slate-600 mt-0.5">빌드 로그와 <code>ctest</code> 출력을 한 세션에 모으면 토큰과 성능이 바로 떨어집니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">2. Git만 나누면 런타임 자원 충돌</div>
        <div class="text-slate-600 mt-0.5">DB 서버는 TCP 포트, SysV 공유 메모리(SHM), 소켓 경로가 겹치면 바로 죽습니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">3. 긴 CI 대기와 동시성 버그</div>
        <div class="text-slate-600 mt-0.5">CI 대기에 <code>sleep</code>을 돌리면 비용만 나가고, 래치·복구 결함은 테스트로 잡기 어렵습니다.</div>
      </div>
    </div>
  </div>
  <div class="col-span-7 cli-block mt-1">
    <div class="cli-header">$ tokei ~/gh/cb/develop --compact</div>
    <pre class="cli-body">Language            Files       Lines        Code    Comments
─────────────────────────────────────────────────────────────
<span class="text-emerald-400 font-bold">C                     381   1,265,369     925,748     193,752</span>
C Header              807     206,568     137,939      40,075
<span class="text-sky-400 font-bold">C++                   356     240,864     178,761      32,444</span>
C++ Header            303      49,859      30,339      11,966
Java                  337      75,910      51,511      13,187
Happy / Lex / Etc.    395     102,524      81,336     121,198
─────────────────────────────────────────────────────────────
<span class="text-amber-300 font-bold">Total               2,579   2,041,094   1,405,634     400,622</span></pre>
  </div>
</div>

<!--
[01:45 - 02:45] 140만 줄 DB 엔진의 현실
제가 다루는 CUBRID `develop` 브랜치를 `tokei`로 재보면 순수 코드만 140만 5천 줄, C와 C++만 합쳐도 127만 줄이 넘습니다.
이런 코드베이스에서 채팅 창 하나 켜고 "이 버그 고쳐줘"라고 시키면 금방 벽에 막힙니다.
빌드 로그와 테스트 실패 로그가 컨텍스트를 다 잡아먹고, 브랜치 두 개를 동시에 띄우면 DB 포트와 SysV 공유 메모리 키가 충돌합니다. CI를 `sleep`으로 기다리면 토큰만 쓰고, 페이지 래치나 복구 버그는 단위 테스트로 재현하기도 까다롭습니다.
-->

---
layout: default
---

# 판단은 LLM에게, 상태·격리·대기는 로컬 CLI와 데몬에게

<div class="svg-stage h-[340px] mt-2">
  <AssetImg src="/assets/workflow-overview-light.svg" alt="CLI-First Multi-Agent Workflow Overview" />
</div>

<div class="grid grid-cols-4 gap-4 mt-2.5 pt-2 border-t border-slate-200 text-xs">
  <div><strong class="text-slate-900">격리</strong> <span class="text-slate-600">Worktree + Host Workenv</span></div>
  <div><strong class="text-slate-900">상태·검색</strong> <span class="text-slate-600">SQLite WAL + CPU RAG</span></div>
  <div><strong class="text-slate-900">지휘·대기</strong> <span class="text-slate-600">Herdr 4-Tier + Daemon</span></div>
  <div><strong class="text-slate-900">검증·개선</strong> <span class="text-slate-600">TLA+ + Failure Ledger</span></div>
</div>

<!--
[02:45 - 04:00] 핵심 원칙
그래서 기준을 딱 나눴습니다.
결정론적으로 처리할 수 있는 상태 저장, 포트 격리, 검색, CI 대기는 전부 로컬 CLI와 SQLite, 데몬이 맡고, 비싼 LLM은 판단과 오케스트레이션만 합니다.
이 그림이 지금 쓰고 있는 전체 흐름입니다. 크게 세 덩어리로 나눠서 하나씩 보겠습니다.
-->

---
layout: section
---

<div class="font-mono text-sm font-semibold text-teal-700 mb-2">01</div>

# 작업 환경 격리와 로컬 상태

<p class="text-base text-slate-600 mt-3 max-w-3xl mx-auto text-center">
  <code>cubrid-worktree</code>, <code>cubrid-xref</code>, <code>cubrid-workenv</code>, <code>work-tracker</code>, <code>cubrid-jira-dup</code>
</p>

<!--
[04:00 - 04:15] 1부 시작
먼저 1부입니다. 여러 에이전트가 한 리눅스 서버 위에서 서로 충돌 없이 싸게 일할 수 있는 바닥부터 어떻게 깔았는지 보겠습니다.
-->

---
layout: default
---

# `cubrid-worktree`와 `cubrid-xref`: 티켓, 워크트리, 스페이스 1:1 연결

<div class="grid grid-cols-12 gap-5 mt-2 items-stretch">
  <div class="col-span-7 svg-stage h-[335px]">
    <AssetImg src="/assets/cubrid-worktree-light.svg" alt="cubrid-worktree lifecycle" />
  </div>
  <div class="col-span-5 flex flex-col justify-between">
    <div class="cli-block">
      <div class="cli-header">ticket-first CLI (--json / --plain / --dry-run)</div>
      <pre class="cli-body"><span class="text-emerald-400">$ cubrid-worktree create CBRD-28099</span>
# ~/gh/cb/CBRD-28099 + Herdr Space 생성
<span class="block h-1.5"></span><span class="text-emerald-400">$ cubrid-worktree review 7887</span>
# PR 제목에서 티켓 파싱 후 리뷰 체크아웃
<span class="block h-1.5"></span><span class="text-sky-400">$ cubrid-xref CBRD-28257 --follow-links</span>
# Engine PR + Private TC PR 양방향 조회</pre>
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900"><code>/proc</code> 기반 삭제 가드</div>
        <div class="text-slate-600 mt-0.5"><code>delete</code> 전에 해당 경로를 쓰는 살아있는 <code>cub_*</code> 프로세스가 있으면 삭제를 막습니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">24시간 로컬 SQLite WAL 캐시</div>
        <div class="text-slate-600 mt-0.5"><code>cubrid-xref</code>가 JIRA와 엔진/TC PR 묶음을 캐시해 중복 API 호출과 토큰 소모를 막습니다.</div>
      </div>
    </div>
  </div>
</div>

<!--
[04:15 - 05:15] cubrid-worktree + cubrid-xref
에이전트에게 브랜치 관리를 그냥 맡기면 디렉터리 이름도 제멋대로고 서브모듈이 꼬입니다.
`cubrid-worktree`는 어느 경로에서 실행하든 `CBRD-xxxxx` 규칙으로 형제 워크트리를 만들고 Herdr Space도 하나 열어줍니다. 지울 때는 `/proc`를 검사해서 살아있는 DB 프로세스가 있으면 멈춥니다.
`cubrid-xref`는 분리된 엔진 PR과 비공개 TC PR, JIRA 이슈를 로컬 SQLite에 24시간 캐시해서 에이전트가 매번 API를 뒤지지 않게 합니다.
-->

---
layout: default
---

# `cubrid-workenv`: 왜 Docker 대신 호스트 격리를 직접 짰나

<p class="lead-line">같은 <code>testdb</code> 이름으로도 워크트리 A(<code>111</code>)와 B(<code>222</code>)가 한 서버에서 동시에 돕니다.</p>

<div class="flex justify-center h-[138px]">
  <AssetImg src="/assets/cubrid-workenv-light.svg" alt="Two worktrees running separate testdb instances on one host" class="h-full rounded-md" />
</div>

<table class="editorial-table mt-3">
  <thead>
    <tr>
      <th class="w-[20%]">항목</th>
      <th class="w-[40%]">Docker / Dev Container</th>
      <th class="w-[40%] text-teal-800">cubrid-workenv (단일 호스트)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="font-semibold text-slate-900">빌드 캐시</td>
      <td>컨테이너별 볼륨 마운트와 거대한 C++ 산출물·<code>ccache</code> 관리 번거로움</td>
      <td class="text-slate-900">호스트 <code>ccache</code>와 vcpkg를 그대로 공유해 빌드 속도와 디스크 절약</td>
    </tr>
    <tr>
      <td class="font-semibold text-slate-900">디버깅·프로파일</td>
      <td><code>gdb</code>, <code>perf</code>, <code>ptrace</code> 사용 시 권한 설정 필요</td>
      <td class="text-slate-900">호스트 PID 그대로 <code>gdb</code>, <code>perf c2c</code>, ASan 즉시 연결</td>
    </tr>
    <tr>
      <td class="font-semibold text-slate-900">도구·소켓 공유</td>
      <td>컨테이너마다 CLI, 스킬, 인증, Herdr 소켓 재마운트 필요</td>
      <td class="text-slate-900">Herdr, <code>work-tracker</code>, <code>hcmd</code>와 마운트 없이 즉시 연동</td>
    </tr>
    <tr>
      <td class="font-semibold text-slate-900">자원 충돌 방지</td>
      <td>네트워크·IPC 네임스페이스로 격리</td>
      <td class="text-slate-900">마스터/브로커 포트, SysV SHM 키, <code>/tmp</code> 소켓, DB 레지스트리를 자동 할당·회수</td>
    </tr>
  </tbody>
</table>

<!--
[05:15 - 06:45] cubrid-workenv vs Docker
"그냥 Docker 쓰면 되지 않나요?"라는 질문을 자주 받습니다.
웹 서비스는 컨테이너가 편하지만, 140만 줄 C++ DB 엔진은 다릅니다. 거대한 빌드 캐시와 vcpkg를 공유하기 번거롭고, `gdb`나 `perf`를 바로 붙이기도 까다롭습니다. 제 로컬 CLI들과 Herdr 소켓도 매번 마운트해야 하죠.
그래서 호스트 레벨에서 마스터/브로커 TCP 포트, SysV 공유 메모리 키, 소켓 경로를 워크트리마다 자동으로 나눠주고 작업이 끝나면 회수하는 `cubrid-workenv`를 만들었습니다. 덕분에 같은 `testdb` 이름으로도 두 브랜치를 한 호스트에서 동시에 띄워 `csql`과 JDBC로 검증할 수 있습니다.
-->

---
layout: default
---

# `work-tracker`: 내 손으로 고쳐 쓰는 SQLite WAL 작업 기억

<div class="svg-stage h-[148px] mt-1">
  <AssetImg src="/assets/work-tracker-light.svg" alt="work-tracker pwd-scoped SQLite WAL memory" />
</div>

<div class="grid grid-cols-12 gap-5 mt-3 items-start">
  <div class="col-span-6 rule-list text-xs">
    <div class="rule-item">
      <div class="font-semibold text-slate-900"><code>pwd</code> 기반 결정론적 복구 (Rust, Zero Daemon)</div>
      <div class="text-slate-600 mt-0.5"><code>claude-mem</code>처럼 작동하되 확률적 요약 대신 현재 디렉터리의 상태, 노트, 이력을 SQLite WAL에 저장합니다.</div>
    </div>
    <div class="rule-item">
      <div class="font-semibold text-slate-900">직접 짰기에 바로 붙이는 커스텀 기능</div>
      <div class="text-slate-600 mt-0.5"><code>work-tracker dep add</code>(선행 블로킹 의존성), <code>todo</code> 이월, SSH 터널링용 읽기 전용 HTML 대시보드를 필요할 때마다 추가했습니다.</div>
    </div>
  </div>
  <div class="col-span-6 cli-block">
    <div class="cli-header">SessionStart hook (startup | clear | compact) + dep</div>
    <pre class="cli-body"><span class="text-sky-300">"SessionStart"</span>: [{
  <span class="text-amber-300">"matcher"</span>: "startup|clear|compact",
  <span class="text-amber-300">"command"</span>: "work-tracker hook session-start"
}] // 현재 pwd의 진행 항목과 최신 노트 최대 9,000자 자동 주입
<span class="block h-1.5"></span><span class="text-emerald-400">$ work-tracker dep add 42 --blocked-by 38</span>
<span class="text-emerald-400">$ work-tracker brief --json</span>   # 실패 시에도 exit 0 보장</pre>
  </div>
</div>

<!--
[06:45 - 08:00] work-tracker
에이전트를 쓰다 `/clear`나 `/compact`를 치면 작업 문맥이 끊기기 쉽습니다.
저는 Rust와 SQLite WAL로 `work-tracker`를 직접 짰습니다. 현재 작업 디렉터리(`pwd`)에 작업 상태가 묶여 있어서, `SessionStart` 훅이 새 세션이나 컴팩션 직후에 해당 폴더의 진행 상황과 최신 노트를 최대 9,000자 이내로 자동 주입합니다.
무엇보다 제가 직접 만든 CLI라서, PR 간 선행 의존성을 거는 `work-tracker dep add` 같은 기능을 필요할 때 바로 추가할 수 있다는 점이 가장 좋습니다.
-->

---
layout: default
---

# `cubrid-jira-dup`: 원리는 깊게 몰라도 로컬 CPU에서 잘 됩니다

<div class="grid grid-cols-12 gap-5 mt-2 items-stretch">
  <div class="col-span-6 flex flex-col justify-between">
    <div class="svg-stage h-[175px]">
      <AssetImg src="/assets/cubrid-jira-dup-light.svg" alt="cubrid-jira-dup 5-channel CPU RAG workflow" />
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">SQLite 파일 1개 + CPU 전용 5-Channel 가중 RRF</div>
        <div class="text-slate-600 mt-0.5">GPU나 별도 벡터 서버 없이 콜 스택 상위 2함수 BM25(×4), 본문 BM25(×2), 다국어 <code>e5-small</code>(×1), 제목 BM25/임베딩(각 ×1)을 합칩니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">역할 분리: CLI가 후보 정렬, LLM이 최종 판정</div>
        <div class="text-slate-600 mt-0.5">상위 10~20개 후보만 넘기므로 JIRA 검색에 쓰는 토큰이 크게 줄어듭니다.</div>
      </div>
    </div>
  </div>
  <div class="col-span-6 flex flex-col justify-between">
    <div class="flex items-baseline gap-6 border-y border-slate-200 py-3">
      <div>
        <div class="big-stat text-teal-800">0.825</div>
        <div class="text-xs font-mono text-slate-500 mt-1">recall@10 (103 test pairs)</div>
      </div>
      <div>
        <div class="big-stat text-slate-800">0.835</div>
        <div class="text-xs font-mono text-slate-500 mt-1">recall@20</div>
      </div>
    </div>
    <div class="cli-block">
      <div class="cli-header">$ cubrid-jira-dup candidate-find CBRD-27944 --no-sync -k 3</div>
      <pre class="cli-body">Rank  Issue        Common Identifiers
───────────────────────────────────────────────────────
<span class="text-emerald-400">1</span>     CBRD-27945   <span class="text-sky-300">oos_file.cpp</span>
<span class="text-emerald-400">2</span>     CBRD-27925   <span class="text-sky-300">pending_deletes, oos_file.cpp</span>
<span class="text-emerald-400">3</span>     CBRD-27872   <span class="text-sky-300">pending_deletes, swept_this_boot</span></pre>
    </div>
    <div class="text-xs text-slate-500">2026-11-09 스냅샷 오프라인 평가 기준 (2026년 신규 35쌍 구간 recall@10 = 0.800)</div>
  </div>
</div>

<!--
[08:00 - 09:00] cubrid-jira-dup
새 버그 리포트를 올리기 전에 기존 JIRA와 중복되는지 찾는 것도 은근히 시간이 듭니다.
솔직히 최신 RAG 이론이나 임베딩 수식을 깊게 알고 짠 건 아닙니다. 그냥 SQLite 파일 하나에 BM25랑 작은 CPU 임베딩(`multilingual-e5-small`)을 넣고, DB 버그 특성상 콜 스택 상위 함수 2개에 가중치 4배를 줬습니다.
그런데 103개 정답 쌍으로 재보니 `recall@10`이 0.825가 나옵니다. 원리를 깊게 몰라도 로컬 CPU에서 0원으로 그냥 잘 됩니다. CLI가 후보 10개만 추려주면 에이전트는 그것만 읽고 중복 여부를 판단합니다.
-->

---
layout: section
---

<div class="font-mono text-sm font-semibold text-teal-700 mb-2">02</div>

# 계층 위임과 백그라운드 데몬

<p class="text-base text-slate-600 mt-3 max-w-3xl mx-auto text-center">
  <code>herdr</code> + <code>herdr-commander</code>, PR/CI/HITL 루프, <code>cubrid-ci-watch</code> → <code>hermes-notify</code> ↔ Discord
</p>

<!--
[09:00 - 09:15] 2부 시작
환경과 로컬 기억을 갖췄으니, 이제 2부에서는 여러 에이전트를 실제로 지휘하고 기다림을 데몬으로 넘기는 구조를 설명하겠습니다.
-->

---
layout: default
---

# `herdr` + `herdr-commander`: 4계층 위임으로 컨텍스트 보호

<div class="grid grid-cols-12 gap-5 mt-2 items-stretch">
  <div class="col-span-7 svg-stage h-[335px]">
    <AssetImg src="/assets/herdr-hierarchy-light.svg" alt="Herdr 4-Tier Agent Hierarchy" />
  </div>
  <div class="col-span-5 flex flex-col justify-between">
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">Tier 0 · Herdr Commander (<code>hcmd</code>)</div>
        <div class="text-slate-600 mt-0.5">비동기 디스패치와 <code>digest</code> / <code>status</code> / <code>peek</code> 요약 수확만 담당</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">Tier 1 · Space Lead (<code>tabs[0], panes[0]</code>)</div>
        <div class="text-slate-600 mt-0.5">티켓 1개 + <code>cubrid-workenv</code> 소유, 최대 8개 sub-tab 생성</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">Tier 2 · Tab Lead (<code>tabs[1..8]</code>)</div>
        <div class="text-slate-600 mt-0.5">단일 작업 단위(<code>Tab 1</code> 리뷰 수정 등), 2×2 worker pane 분할</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">Tier 3 · Pane Worker (<code>panes[1..3]</code>)</div>
        <div class="text-slate-600 mt-0.5">컴파일·테스트 실행 전용. 추가 탭/패널 분기 차단</div>
      </div>
    </div>
    <div class="text-xs text-slate-700 bg-teal-50 border border-teal-200 rounded px-3 py-2">
      <strong>핵심 규칙:</strong> <code>sleep</code> 루프 대신 <code>hcmd tab wait</code> Unix 소켓 이벤트 대기 · worktree당 single-writer · 시끄러운 빌드 로그는 worker pane에만 격리
    </div>
  </div>
</div>

<!--
[09:15 - 10:45] Herdr 4-Tier 계층 위임
지휘하는 에이전트가 직접 컴파일하고 테스트 로그 수만 줄을 읽기 시작하면 금방 문맥이 흐려집니다.
그래서 Herdr와 `herdr-commander`(`hcmd`)로 4계층을 엄격히 나눴습니다.
Commander는 Space Lead에게 일만 넘기고 요약만 회수합니다. 실제 시끄러운 빌드와 테스트는 Tab Lead와 Pane Worker가 처리하고, Worker는 자식을 더 낳지 못하게 막았습니다. 기다릴 때도 쉘 `sleep` 대신 Herdr Unix 소켓 이벤트(`hcmd tab wait`)로 깨어납니다.
-->

---
layout: default
---

# 데모 1: `hcmd`, `cubrid-worktree`, `work-tracker` 연동 화면

<div class="grid grid-cols-12 gap-5 mt-2 items-stretch h-[335px]">
  <div class="col-span-8">
    <MediaSlot
      src="/media/demo-herdr.gif"
      filename="public/media/demo-herdr.gif"
      label="라이브 데모 또는 녹화 GIF: Herdr 계층 위임"
      hint="Space 생성 → Tab/Pane 위임 → work-tracker brief 확인 (just demo-herdr)"
    />
  </div>
  <div class="col-span-4 flex flex-col justify-between">
    <div class="cli-block">
      <div class="cli-header">Demo Cue (Slide 12)</div>
      <pre class="cli-body"><span class="text-slate-400"># 1. Space + 원장 동시 조회</span>
<span class="text-emerald-400">$ hcmd status --with-tracker</span>
<span class="block h-1.5"></span><span class="text-slate-400"># 2. 워크트리 + Space 생성</span>
<span class="text-sky-400">$ cubrid-worktree create CBRD-28099</span>
<span class="block h-1.5"></span><span class="text-slate-400"># 3. pwd 기준 컨텍스트 복구</span>
<span class="text-amber-300">$ work-tracker brief</span></pre>
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item"><code>tabs[0]</code> 레이아웃 순서 기준 상태 파악</div>
      <div class="rule-item">모든 CLI가 <code>--json</code> / <code>--plain</code> 출력 지원</div>
      <div class="rule-item">세션이 초기화돼도 즉시 작업 재개</div>
    </div>
  </div>
</div>

<!--
[10:45 - 12:00] 데모 #1
(여기서 GIF 재생 또는 라이브 터미널 전환)
`hcmd status --with-tracker`를 실행하면 현재 열려 있는 Herdr Space들과 그 디렉터리에 묶인 `work-tracker` 상태가 한눈에 나옵니다.
새 티켓이 들어오면 `cubrid-worktree create`로 브랜치와 Space를 만들고, 안에서 `work-tracker brief`로 직전 작업 내용을 바로 이어받습니다.
-->

---
layout: default
---

# 버그 수정부터 PR, 리뷰, 테스트, 버그 리포트까지 닫힌 루프

<div class="svg-stage h-[290px] mt-1">
  <AssetImg src="/assets/pr-ci-hitl-loop-light.svg" alt="Closed-Loop PR CI HITL Delivery" />
</div>

<div class="grid grid-cols-3 gap-5 mt-3 pt-2.5 border-t border-slate-200 text-xs">
  <div>
    <div class="font-semibold text-slate-900">리뷰 코멘트 자동 수정</div>
    <div class="text-slate-600 mt-0.5"><code>gh-pr-comments-fetch</code>가 스레드를 모아 <code>Tab 1</code> 에이전트(<code>fix_in_herdr</code>)를 깨워 수정·재푸시</div>
  </div>
  <div>
    <div class="font-semibold text-slate-900">CI 실패 분류 및 1회 재실행</div>
    <div class="text-slate-600 mt-0.5"><code>cubrid-ci</code> + <code>tc-chronicle</code>/<code>tc-registry</code>로 알려진 Flake면 1회만 자동 재실행</div>
  </div>
  <div>
    <div class="font-semibold text-teal-800">외부 쓰기 HITL 게이트 (H1–H4)</div>
    <div class="text-slate-600 mt-0.5">Draft PR, 신규 JIRA 등록(중복 체크 후), 최종 Squash 머지는 사람 확인 후 실행</div>
  </div>
</div>

<!--
[12:00 - 13:15] 닫힌 루프
코드 수정이 끝나 PR을 올리면 또 하나의 루프가 돕니다.
리뷰 코멘트가 달리면 `gh-pr-comments-fetch`가 코멘트를 모아 `Tab 1` 에이전트를 깨워서 수정하고 테스트한 뒤 푸시합니다. CI가 깨지면 기존 이력 DB와 대조해서 알려진 Flake는 딱 1번만 다시 돌리고, 새 버그 같으면 `cubrid-jira-dup`으로 중복을 확인한 뒤 사람에게 등록할지 묻습니다.
외부 API에 기록을 남기는 PR 생성, JIRA 발행, 머지는 반드시 사람 승인을 거칩니다.
-->

---
layout: default
---

# `cubrid-ci-watch` → `hermes-notify` ↔ Discord: 기다림은 데몬에게

<div class="grid grid-cols-12 gap-5 mt-2 items-stretch">
  <div class="col-span-7 flex flex-col justify-between">
    <div class="svg-stage h-[185px]">
      <AssetImg src="/assets/hermes-notify-light.svg" alt="hermes-notify SQLite outbox architecture" />
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <strong class="text-slate-900">토큰 0원 대기 (<code>systemd --user</code>)</strong> · <code>cubrid-ci-watch</code>가 요청된 <code>gha-ci</code> 실행 상태만 SQLite에 추적합니다.
      </div>
      <div class="rule-item">
        <strong class="text-slate-900">중복 발송 방지 &amp; Fail-Closed</strong> · <code>hermes-notify</code>가 <code>UNIQUE(dedupe_key)</code> Outbox를 쓰고, 불확실한 전송(<code>unknown</code>)은 재시도 없이 정지합니다.
      </div>
      <div class="rule-item">
        <strong class="text-slate-900">Discord 액션 카드</strong> · <code>hermes</code>가 이벤트 종류별로 채널을 라우팅해 GitHub Actions 링크와 함께 알립니다.
      </div>
    </div>
  </div>
  <div class="col-span-5 flex flex-col gap-2">
    <div class="flex items-baseline justify-between border-b border-slate-200 pb-1 text-xs">
      <span class="font-semibold text-slate-900">Discord 알림 카드</span>
      <span class="font-mono text-slate-500">ci_early_failure / ci_passed</span>
    </div>
    <div class="flex-1 min-h-0">
      <MediaSlot
        src="/media/discord-alert.png"
        filename="public/media/discord-alert.png"
        label="Discord 알림 스크린샷"
        hint="Actions URL이 포함된 실제 Discord 알림 카드 캡처"
      />
    </div>
  </div>
</div>

<!--
[13:15 - 14:30] cubrid-ci-watch -> hermes <-> Discord
CUBRID CI가 한 번 돌면 수십 분이 걸립니다. 그걸 LLM이 기다리게 두면 토큰만 나갑니다.
그래서 기다림은 `systemd --user` 데몬 두 개로 뺐습니다. `cubrid-ci-watch`가 상태를 추적하고 `hermes-notify`가 `dedupe_key`로 중복 없이 Discord 카드를 보냅니다. 저는 Discord 알림을 보고 실패 원인을 확인하거나 해당 Space만 다시 깨웁니다.
-->

---
layout: section
---

<div class="font-mono text-sm font-semibold text-teal-700 mb-2">03</div>

# TLA+ 설계 검증과 자기 개선

<p class="text-base text-slate-600 mt-3 max-w-3xl mx-auto text-center">
  관련 버그 이슈를 모은 모델 체킹과 <code>failure-tracker</code> 원장
</p>

<!--
[14:30 - 14:45] 3부 시작
마지막 3부는 단순 코딩 보조를 넘어서, 아키텍처 설계 결함까지 잡고 워크플로우 스스로를 고치는 이야기입니다.
-->

---
layout: default
---

# 관련 이슈를 모아 TLA+에 돌리니 근본 설계 모순이 보였다

<p class="lead-line">에이전트가 코드와 형식 스펙 사이를 이어주면서 TLA+ 진입장벽이 낮아졌습니다.</p>

<div class="grid grid-cols-12 gap-5 items-stretch mt-1">
  <div class="col-span-6 rule-list text-xs flex flex-col justify-between">
    <div class="rule-item">
      <div class="font-semibold text-slate-900">관련 버그 묶음 모델링 (OOS ADR-0008 &amp; Sidecar POC)</div>
      <div class="text-slate-600 mt-0.5"><code>CBRD-27858</code>, <code>CBRD-27781</code>, <code>CBRD-27237</code> 등 반복되던 Vacuum·OOS·Undo 이슈를 모아 <code>cubrid-verify-vacuum-slot-undo</code> 스킬로 만들었습니다.</div>
    </div>
    <div class="rule-item">
      <div class="font-semibold text-slate-900">실제 C/C++ 소스를 직접 읽는 <code>check.py</code></div>
      <div class="text-slate-600 mt-0.5">래치 해제 시점과 회수 순서를 코드에서 자동 추출해 25~50초 안에 TLC 모델 체커를 5회 실행합니다.</div>
    </div>
    <div class="rule-item">
      <div class="font-semibold text-slate-900">코드 작성 전에 가설 설계 먼저 검증 (<code>--set</code>)</div>
      <div class="text-slate-600 mt-0.5"><code>--set fwd_release=after_sysop_end</code>처럼 대안을 바꿔보며 설계 자체가 안전한지 미리 확인합니다.</div>
    </div>
    <div class="pt-2 text-teal-800 font-medium">
      단순 땜질 패치가 아니라 구조적 설계 모순을 잡아낼 수 있다는 점이 핵심입니다.
    </div>
  </div>
  <div class="col-span-6 cli-block">
    <div class="cli-header">모델 체킹으로 확인한 실제 설계 결함 2건</div>
    <pre class="cli-body"><span class="text-rose-400 font-bold">[VacuumSlotUndo]</span>
  1) Vacuum이 forward page 래치 해제
  2) OOS 참조 조회 실패 → <span class="text-amber-300">log_sysop_abort</span>
  3) 그 사이 동시 <span class="text-sky-300">INSERT</span>가 빈 슬롯 재사용
  4) Undo(<span class="text-rose-300">spage_insert_for_recovery</span>)가 덮어써서
     디버그 Assert / 릴리즈 행 손실 발생
<span class="block h-1.5"></span><span class="text-rose-400 font-bold">[Sidecar POC · store-read-forward-aba]</span>
  재배치 forward OID만 재검사 → rollback + 재사용 ABA
  <span class="text-emerald-400">OK: --set fwd_slot_reuse=no</span> 적용 시 즉시 PASS</pre>
  </div>
</div>

<!--
[14:45 - 16:30] TLA+ 설계 검증 인사이트
DB 엔진을 고치다 보면 비슷한 타이밍 버그가 다른 곳에서 또 터지곤 합니다.
저도 예전엔 TLA+를 어렵게만 생각했는데, 에이전트가 스펙 작성과 코드 대조를 도와주니 쓸 만해졌습니다.
`CBRD-27858`, `27781`, `27237`처럼 연관된 Vacuum과 Undo, OOS 회수 버그를 모아서 코드 직결 TLA+ 스킬을 짰습니다. `check.py`가 실제 C/C++ 코드에서 래치 해제 지점을 읽어서 30초 만에 TLC를 돌립니다. 덕분에 abort 도중 INSERT가 빈 슬롯을 낚아채서 복구 Undo가 커밋된 행을 덮어쓰는 모순을 잡았고, `--set` 옵션으로 코드를 고치기 전에 설계안부터 먼저 검증할 수 있었습니다.
-->

---
layout: default
---

# 데모 2: TLA+ 4단계 최단 반례 추적과 Statechart 해석

<div class="grid grid-cols-12 gap-5 mt-2 items-stretch h-[335px]">
  <div class="col-span-5 flex flex-col justify-between py-1">
    <div class="timeline-spine text-xs">
      <div class="timeline-step">
        <div class="timeline-dot"></div>
        <div class="font-mono text-[0.68rem] text-slate-500">STEP 1 · Vacuum</div>
        <div class="text-slate-900 mt-0.5"><code>spage_vacuum_slot</code>으로 forward 슬롯을 비우고 <strong>래치 해제</strong></div>
      </div>
      <div class="timeline-step">
        <div class="timeline-dot"></div>
        <div class="font-mono text-[0.68rem] text-slate-500">STEP 2 · Abort 시작</div>
        <div class="text-slate-900 mt-0.5"><code>heap_recdes_get_oos_refs</code> 실패로 <code>log_sysop_abort</code> 호출</div>
      </div>
      <div class="timeline-step">
        <div class="timeline-dot"></div>
        <div class="font-mono text-[0.68rem] text-slate-500">STEP 3 · Concurrent INSERT</div>
        <div class="text-slate-900 mt-0.5">다른 트랜잭션이 <code>REC_DELETED_WILL_REUSE</code> 슬롯을 선점해 커밋</div>
      </div>
      <div class="timeline-step">
        <div class="timeline-dot danger"></div>
        <div class="font-mono text-[0.68rem] text-red-700 font-semibold">STEP 4 · Undo 충돌</div>
        <div class="text-red-800 mt-0.5"><code>spage_insert_for_recovery</code>가 남의 행 위에 덮어씀 → <strong>Assert / 행 손실</strong></div>
      </div>
    </div>
    <div class="text-xs text-slate-600 border-t border-slate-200 pt-2">
      생성된 <code>MC.tla</code>를 <code>/statechart</code> 스킬에 넘기면 반례를 쉬운 한국어 상태 흐름으로 풀어줍니다.
    </div>
  </div>
  <div class="col-span-7">
    <MediaSlot
      src="/media/demo-tla.gif"
      filename="public/media/demo-tla.gif"
      label="라이브 데모 또는 녹화 GIF: python3 check.py + /statechart"
      hint="TLC 5종 실행 및 최단 반례 출력 화면"
    />
  </div>
</div>

<!--
[16:30 - 17:30] 데모 #2 (TLA+)
이게 TLC가 찾아준 4단계 최단 반례입니다. 래치를 놓고, abort가 시작되는 찰나에, 다른 INSERT가 그 슬롯을 가져가고, 마지막에 복구 Undo가 충돌합니다.
이 결과를 `/statechart` 스킬로 넘기면 난해한 TLA+ 로그를 바로 읽을 수 있는 상태 전이 설명으로 바꿔줍니다.
-->

---
layout: default
---

# `failure-tracker`: 실패 패턴을 원장에 쌓고 병렬로 고치기

<div class="cli-block mt-1">
  <div class="cli-header">SQLite Failure Ledger · (target_repo, target_ref, failure_kind, key)</div>
  <pre class="cli-body"><span class="text-amber-300">$ failure-tracker record</span> --repo my-skills --ref skills/example/SKILL.md --kind skill_gap --title "Missing preflight check"
<span class="text-emerald-400">$ failure-tracker claim</span> --repo my-skills --ttl 30m --json     # improve-failures 병렬 워커용 30분 임대
<span class="text-emerald-400">$ failure-tracker resolve</span> 1 --fix-layer <span class="text-sky-300">code_or_check</span> --commit abc1234</pre>
</div>

<div class="grid grid-cols-12 gap-6 mt-4 items-start">
  <div class="col-span-6 rule-list text-xs">
    <div class="rule-item">
      <div class="font-semibold text-slate-900">수정 우선순위 강제</div>
      <div class="flex flex-wrap items-center gap-1.5 mt-1.5">
        <span class="tag-plain tag-pine">1. code_or_check</span>
        <span class="text-slate-400">&gt;</span>
        <span class="tag-plain">2. delete_or_fix_doc</span>
        <span class="text-slate-400">&gt;</span>
        <span class="tag-plain">3. add_doc</span>
      </div>
      <div class="text-slate-600 mt-1">프롬프트 문장만 늘리는 대신 코드나 사전 체크로 원천 차단합니다.</div>
    </div>
    <div class="rule-item">
      <div class="font-semibold text-slate-900">재발 시 자동 재개 &amp; 에스컬레이션</div>
      <div class="text-slate-600 mt-0.5">고친 뒤 재발하면 자동으로 <code>open</code> 복귀, 2회 실패(<code>failed_attempts &gt;= 2</code>) 시 사람에게 넘깁니다.</div>
    </div>
  </div>
  <div class="col-span-6 rule-list text-xs">
    <div class="rule-item">
      <div class="font-semibold text-slate-900">Rule-to-Code Drift 감시 (<code>sync-lock.toml</code>)</div>
      <div class="text-slate-600 mt-0.5"><code>my-cubrid-workflow</code> 규칙 Markdown의 SHA-256 해시를 <code>sync-lock.toml</code>에 기록해 두고, 규칙과 구현이 어긋나면 <code>just drift</code>가 <code>STALE</code>를 띄웁니다.</div>
    </div>
    <div class="rule-item">
      <div class="font-semibold text-slate-900">언어 무관 4개 <code>just</code> 계약</div>
      <div class="text-slate-600 mt-0.5"><code>check</code>, <code>test</code>, <code>run</code>, <code>sync</code>만 맞추면 Python 프로토타입을 나중에 Rust나 Go로 갈아끼워도 워크플로우가 안 깨집니다.</div>
    </div>
  </div>
</div>

<!--
[17:30 - 18:45] failure-tracker
에이전트가 도구를 쓰다 실수하면 보통 채팅에서 미안하다고 하고 다음 날 또 똑같이 틀립니다.
그래서 `failure-tracker`에 실패 지문을 쌓아두고, 나중에 `improve-failures`가 레포별로 30분 임대(lease)를 잡아서 병렬로 고칩니다.
중요한 규칙은 수정 우선순위입니다. 문서를 한 줄 덧붙이는 건 최후순위고, 코드나 사전 체크(`code_or_check`)로 원인을 없애는 걸 1순위로 뒀습니다. 규칙과 코드가 어긋나면 `sync-lock.toml`이 바로 잡아줍니다.
-->

---
layout: center
---

<div class="max-w-3xl mx-auto">

# `.vimrc`를 깎던 손으로, 이제 내 작업 OS를 깎습니다

<div class="rule-list mt-6 text-sm">
  <div class="rule-item">
    <strong class="text-slate-900">1. LLM은 판단에만 쓰세요.</strong>
    <span class="text-slate-600"> 상태 저장, 환경 격리, 검색, CI 대기는 로컬 CLI와 SQLite, 데몬으로 빼는 게 싸고 빠릅니다.</span>
  </div>
  <div class="rule-item">
    <strong class="text-slate-900">2. 작더라도 직접 만들면 바로 고쳐 쓸 수 있습니다.</strong>
    <span class="text-slate-600"> <code>work-tracker dep</code>나 <code>cubrid-workenv</code>처럼 내 불편함에 맞춰 도구를 깎을 수 있습니다.</span>
  </div>
  <div class="rule-item">
    <strong class="text-slate-900">3. 코딩 다음은 설계 검증과 루프 개선입니다.</strong>
    <span class="text-slate-600"> 에이전트와 TLA+를 함께 돌려 설계 결함을 잡고, 실패 원장으로 워크플로우를 계속 다듬을 수 있습니다.</span>
  </div>
</div>

<p class="mt-6 text-sm text-slate-600 italic border-l-2 border-teal-700 pl-3.5">
  "What I cannot create, I do not understand." (Richard Feynman)
</p>

<div class="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between gap-4 font-mono text-xs text-slate-500">
  <span>Slides: <a href="https://vimkim.github.io/vimrc-2026-slides/" target="_blank" rel="noopener noreferrer" class="text-teal-700 underline underline-offset-2 hover:text-teal-900">https://vimkim.github.io/vimrc-2026-slides/</a></span>
  <span>github.com/vimkim &nbsp;|&nbsp; 감사합니다. 질문 받겠습니다.</span>
</div>

</div>

<!--
[18:45 - 20:00] 마무리
정리하겠습니다.
10년 넘게 Neovim을 썼지만 요즘 에디터를 잘 안 켜는 이유는, 에디터에서 손을 떼서가 아니라 터미널 전체와 데몬을 제 `.vimrc`처럼 깎고 있기 때문입니다.
결정론적인 건 로컬 CLI와 데몬으로 빼고, 내 불편함에 맞춰 직접 도구를 만들고, 에이전트 덕분에 쉬워진 TLA+로 설계 결함까지 잡아보세요.
들어주셔서 감사합니다. 질문 받겠습니다!
-->
