---
theme: default
title: "10년 차 Neovim 유저의 에이전트 시대 작업 환경 개조기"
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

# 10년 차 Neovim 유저의<br/>에이전트 시대 작업 환경 개조기

  <p class="text-lg text-slate-600 mt-3 max-w-2xl leading-relaxed">
    모든 워크플로우를 LLM에 맡겼다가 마주한 <strong>토큰 폭주·비결정성 문제</strong>를<br/>
    <strong>CLI · 데몬 · my-cubrid-workflow + hcmd-auto</strong>로 해결한 지난 1년의 기록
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
[00:00 - 00:20] 오프닝
안녕하세요, CUBRID에서 데이터베이스 엔진을 개발하는 vimkim입니다.
오늘 20분 동안 모든 워크플로우를 LLM에 맡겼다가 부딪힌 토큰 폭주와 비결정성 문제를, CLI와 데몬, my-cubrid-workflow, 그리고 hcmd-auto로 어떻게 풀었는지 공유하겠습니다.
-->

---
layout: default
---

# 안녕하세요, vimkim입니다

<p class="lead-line"><code>vimrc</code> 3회차 참석 — 1회 참가자 → 2회 도우미 → 올해는 첫 발표자로 함께합니다</p>

<div class="timeline-spine text-sm mt-4 max-w-3xl break-keep">
  <div class="timeline-step pb-4">
    <div class="timeline-dot"></div>
    <div class="text-xs font-semibold text-teal-700">2015 · Vim 입문의 계기</div>
    <div class="text-slate-800 mt-1 leading-relaxed">
      리눅스 서버 환경(<code>ssh · vim · bash · gcc</code>)에서 웹서버 과제를 하다 자연스럽게 Vim에 익숙해짐
    </div>
  </div>
  <div class="timeline-step pb-4">
    <div class="timeline-dot"></div>
    <div class="text-xs font-semibold text-teal-700">2017~ · Neovim 정착과 커스터마이징</div>
    <div class="text-slate-800 mt-1 leading-relaxed">
      2017년 Neovim 전환 후 손에 맞게 다듬으며 <code>vimrc</code> 커스터마이징 5천 줄 달성 · 플러그인만 100개 이상 깔아봄
    </div>
  </div>
  <div class="timeline-step pb-4">
    <div class="timeline-dot"></div>
    <div class="text-xs font-semibold text-teal-700">CLI / TUI 입문</div>
    <div class="text-slate-800 mt-1 leading-relaxed">
      <code>vim.kr</code> 디스코드 채널 입문 · 진헌(datamind)님과의 교류로 다양한 CLI/TUI(lazygit, zellij, dust, lazydocker 등)를 쓰며 철학과 문화를 체득
    </div>
    <div class="text-slate-600 text-[0.82rem] mt-1 leading-relaxed">
      Rust(<code>ratatui</code> + <code>crossterm</code>), Go(<code>bubbletea</code>), Python(<code>Rich</code>) 등을 이용하여 취미 CLI/TUI 툴 직접 제작
    </div>
  </div>
  <div class="timeline-step">
    <div class="timeline-dot"></div>
    <div class="text-xs font-semibold text-teal-700">현재 · 시스템 소프트웨어 개발자 (CUBRID DBMS 3년차)</div>
    <div class="text-slate-800 mt-1 leading-relaxed">
      C/C++로 <code>vacuum</code> · <code>storage</code> · <code>page buffer</code> 등 스토리지 엔진 로직을 개발하며, <strong>Rust · C++ · Linux</strong>에 큰 관심을 두고 있음
    </div>
  </div>
</div>

<!--
[00:20 - 00:55] 자기소개
제가 vimrc에 참석하는 건 이번이 세 번째입니다. 1회 때는 vim.kr 디스코드 채널의 진헌(datamind)님 소개로 청중으로 왔었고, 2회 때는 도우미로 참여했고, 3회인 올해는 첫 발표자로 함께하게 되어 영광입니다.
저는 Rust, C++, Linux에 큰 관심이 있는 시스템 소프트웨어 개발자이자, 현재 CUBRID라는 DBMS의 3년차 개발자로 C/C++로 vacuum, storage, page buffer 같은 스토리지 엔진 로직을 다루고 있습니다.
돌아보면 2015년에 리눅스 서버에서 ssh, vim, bash, gcc만으로 웹서버 과제를 하다가 자연스럽게 Vim에 익숙해졌고, 2017년부터는 Neovim을 주력으로 써왔습니다.
내 손에 맞게 계속 다듬다 보니 vimrc 커스터마이징만 5천 줄을 달성했고, 플러그인도 100개 넘게 깔아보며 설정을 깎아왔습니다.
그 뒤 vim.kr 디스코드에서 진헌님을 만나면서 Neovim 플러그인뿐 아니라 수많은 CLI와 TUI 도구를 접하며 CLI만의 철학과 문화, 상식을 체득했고, Rust의 ratatui + crossterm이나 Go의 bubbletea, Python Rich 등을 이용하여 취미 CLI/TUI 툴도 직접 만들어 왔습니다.
-->

---
layout: default
---

# 오늘 할 이야기: LLM으로 자동화하지 말고, 자동화하는 CLI를 만드세요

<p class="lead-line">토큰 비용을 아끼고, 제어하기 쉽고, 예측 가능한 자동화를 만드는 법</p>

<div class="border-l-4 border-teal-700 bg-teal-50/70 px-5 py-4 rounded-r mt-3 break-keep">
  <div class="text-base font-bold text-slate-900">LLM으로 직접 자동화하지 말고, LLM에게 "자동화하는 CLI"를 만들게 하세요.</div>
  <div class="text-sm text-slate-700 mt-1.5 leading-relaxed">
    매번 LLM이 절차를 즉석 실행하면 토큰이 새고 결과가 흔들립니다. 자동화 자체를 CLI로 굳혀두면 싸고, 제어하기 쉽고, 매번 같은 결과가 나옵니다.
  </div>
</div>

<div class="guardrail-grid mt-6 break-keep">
  <div class="guardrail-col accent">
    <div class="guardrail-title">1. 왜 CLI로 방향을 틀었나</div>
    <div class="guardrail-body text-xs leading-relaxed">
      LLM에 전부 맡겼을 때 겪은 잔 버그·비결정성·토큰 폭주와 역할 분리 기준을 짚습니다.
    </div>
  </div>
  <div class="guardrail-col">
    <div class="guardrail-title">2. 회사 업무를 어디까지 자동화했나</div>
    <div class="guardrail-body text-xs leading-relaxed">
      140만 줄 DB 엔진에서 <code>my-cubrid-workflow</code> + <code>hcmd-auto</code>로 돌리고 <code>hcmd-check</code>만 보는 실전 구조를 공유합니다.
    </div>
  </div>
  <div class="guardrail-col">
    <div class="guardrail-title">3. 자동화 CLI 만드는 꿀팁</div>
    <div class="guardrail-body text-xs leading-relaxed">
      CUBRID 밖에서도 바로 써먹는 <code>justfile</code> · SQLite WAL · SSOT · 실패 원장(ledger)과 TLA+ 설계 검증까지 정리합니다.
    </div>
  </div>
</div>

<!--
[00:55 - 01:20] 오늘 할 이야기
오늘 발표를 한 줄로 요약하면, LLM으로 직접 자동화하지 말고 LLM으로 자동화하는 CLI를 만들라는 이야기입니다.
자동화를 매번 LLM에게 시키면 토큰 비용이 크고 제어하기도 어렵고 결과도 흔들립니다. 대신 자동화할 수 있는 건 전부 CLI로 만들어두면 비용을 아끼면서도 예측 가능하게 돌릴 수 있습니다. 이제는 사내에서 이슈 해결을 옆 창에 띄워두고 당당히 내 CLI에 토큰을 투자해 깎아도 되는 시대가 됐죠.
오늘 20분 동안 왜 CLI로 방향을 틀었는지, 회사 업무를 어디까지 자동화했는지, 그리고 이런 CLI 툴을 잘 만드는 꿀팁까지 차례대로 공유하겠습니다.
-->

---
layout: default
---

# 에디터 한 창에서, 여러 터미널 워크스페이스 관리로

<p class="lead-line">2015년부터 <code>.vimrc</code>와 <code>LazyVim</code>을 손보던 습관이 이제는 에이전트 작업 환경으로 옮겨왔습니다.</p>

<div class="grid grid-cols-2 gap-6">
  <div class="flex flex-col gap-2">
    <div class="flex items-baseline justify-between border-b border-slate-200 pb-1">
      <span class="text-xs font-semibold text-slate-900">이전 (2015–2025)</span>
      <span class="font-mono text-xs text-slate-500">Neovim + LazyVim + Tmux</span>
    </div>
    <MediaSlot
      src="/media/before-neovim.png"
      filename="public/media/before-neovim.png"
      label="AI 도입 전 Neovim 화면"
      hint="just fetch-readme-shots 실행 시 자동 저장"
      aspect-ratio="16 / 10"
      fit="cover"
    />
  </div>
  <div class="flex flex-col gap-2">
    <div class="flex items-baseline justify-between border-b border-teal-700 pb-1">
      <span class="text-xs font-semibold text-teal-800">현재 (2026)</span>
      <span class="font-mono text-xs text-teal-700">Herdr Space + CLI + Agent</span>
    </div>
    <MediaSlot
      src="/media/after-herdr.png"
      filename="public/media/after-herdr.png"
      label="현재 Herdr 워크스페이스 화면"
      hint="just fetch-readme-shots 실행 시 자동 저장"
      aspect-ratio="16 / 10"
      fit="cover"
    />
  </div>
</div>

<p class="mt-3 text-xs text-slate-600 border-t border-slate-200 pt-2.5">
  직접 코드를 타이핑하던 시간은 줄고, <code>.vimrc</code>를 깎던 감각을 에디터 밖 <strong>터미널·워크스페이스 OS 전체</strong>로 넓혀 에이전트를 격리·검증하는 일에 집중합니다.
</p>

<!--
[01:20 - 01:55] 작업 방식의 변화
왼쪽이 예전 제 화면입니다. LazyVim에 터미널 멀티플렉서를 띄워놓고 직접 코드를 치던 시절이죠.
오른쪽이 요즘 제 화면입니다. 왼쪽엔 티켓별로 열린 Herdr Space 목록이 있고, 오른쪽엔 에이전트 세션들이 붙어 있습니다.
직접 에디터에서 코드를 치는 비중은 크게 줄었고, 대신 .vimrc를 깎던 감각을 에디터 밖 터미널과 워크스페이스 전체로 넓혀 에이전트가 서로 발을 밟지 않게 격리하고 검증하는 일을 주로 합니다.
그렇다면 왜 굳이 이런 구조까지 짰을까요? 처음부터 모든 워크플로우를 LLM에 맡겼다가 겪은 문제부터 말씀드리겠습니다.
-->

---
layout: default
---

# 문제: 모든 워크플로우를 LLM에 맡겼다가 부딪힌 3가지 벽

<p class="lead-line">대 에이전트 시대, 자동화가 필요해 처음엔 LLM 프롬프트와 에이전트에게 전부 맡겨봤지만 실무에 오래 쓰기 어려웠습니다.</p>

<div class="border-l-4 border-slate-900 bg-slate-50 px-4 py-2.5 rounded-r text-xs leading-relaxed break-keep">
  <strong class="text-slate-900">초기 시도:</strong>
  이슈 분석 · 구현 · 리뷰 · CI 대기 · 머지까지 전 과정을 LLM이 매번 즉석에서 판단하고 실행하도록 구성했습니다.
</div>

<div class="guardrail-grid mt-4 break-keep">
  <div class="guardrail-col" style="border-top-color: var(--crimson); background: #fffafa;">
    <div class="guardrail-title">1. 잔 버그와 잦은 에러</div>
    <div class="guardrail-body">
      브랜치명, 경로, 포트, 인자 조합을 매번 즉석에서 생성하다 보니 사소한 실패가 반복됩니다.
    </div>
  </div>
  <div class="guardrail-col" style="border-top-color: var(--crimson); background: #fffafa;">
    <div class="guardrail-title">2. 비결정적(Non-deterministic) 결과</div>
    <div class="guardrail-body">
      같은 작업을 시켜도 매번 절차·순서·출력 형식이 달라져 신뢰하고 맡기기 어렵습니다.
    </div>
  </div>
  <div class="guardrail-col" style="border-top-color: var(--crimson); background: #fffafa;">
    <div class="guardrail-title">3. 과도한 토큰 소모</div>
    <div class="guardrail-body">
      상태 조회, 로그 파싱, CI <code>sleep</code> 폴링, 문맥 복구까지 LLM이 맡아 컨텍스트와 비용이 폭주합니다.
    </div>
  </div>
</div>

<div class="mt-4 pt-2.5 border-t border-slate-200 flex items-center justify-between text-xs break-keep">
  <span><strong class="text-slate-900">다음 장:</strong> 이 3가지 벽은 <strong>140만 줄 C/C++ DB 엔진 실무</strong>에서 훨씬 더 구체적인 병목으로 터집니다 →</span>
</div>

<!--
[01:55 - 02:35] 문제: LLM 단독 자동화의 3가지 벽
이 발표의 핵심 문제의식입니다.
대 에이전트 시대에 업무 자동화는 꼭 필요한데, 처음에는 이슈 분석부터 구현, 리뷰, CI 대기, 머지까지 모든 워크플로우를 LLM에 전부 맡겨보았습니다.
그런데 막상 돌려보니 세 가지 벽에 부딪혔습니다. 첫째, 브랜치명·경로·포트·옵션을 매번 즉석 생성하다 보니 잔 버그와 에러가 잦았고, 둘째, 같은 일을 시켜도 매번 결과가 달라지는 비결정성 문제가 있었습니다. 셋째, 상태 조회와 로그 파싱, CI `sleep` 폴링까지 LLM이 하다 보니 컨텍스트와 토큰 소모가 폭주했습니다.
그리고 이 세 가지 벽은 제가 다루는 140만 줄 C/C++ DB 엔진 실무에서 훨씬 더 구체적인 병목으로 터졌습니다.
-->

---
layout: default
---

# 문제 디테일: 140만 줄 DB 엔진에서 실제로 터지는 3대 병목

<p class="lead-line">앞선 LLM 단독 자동화의 한계가 <code>CUBRID/cubrid</code> 실무에서 어떻게 3대 병목으로 나타나는가</p>

<div class="grid grid-cols-12 gap-6 items-start mt-1">
  <div class="col-span-5 flex flex-col">
    <div class="pb-2">
      <div class="big-stat">1,405,634</div>
      <div class="text-xs text-slate-500 mt-1 font-mono">순수 코드 라인 수 (2,579 files · 주석/공백 제외)</div>
    </div>
    <div class="rule-list text-xs break-keep">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">1. 격리·상태 병목 <span class="font-mono text-[0.68rem] text-teal-700">(→ 1부 해결)</span></div>
        <div class="text-slate-600 mt-0.5">Git만 나누면 DB 포트·SysV SHM이 충돌하고, <code>/clear</code>마다 문맥 유실, JIRA 중복 검색에 토큰이 샙니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">2. 위임·대기·루프 병목 <span class="font-mono text-[0.68rem] text-teal-700">(→ 2부 해결)</span></div>
        <div class="text-slate-600 mt-0.5">빌드·테스트 로그로 컨텍스트가 포화되고, CI <code>sleep</code> 대기, 리뷰 수정 때마다 CI가 취소됩니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">3. 검증·재발 병목 <span class="font-mono text-[0.68rem] text-teal-700">(→ 3부 해결)</span></div>
        <div class="text-slate-600 mt-0.5">래치·복구 동시성 버그는 테스트로 재현하기 어렵고, 에이전트 실수는 다음 날 그대로 재발합니다.</div>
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

<div class="mt-2.5 pt-2 border-t border-slate-200 text-xs text-slate-700 break-keep">
  <strong class="text-teal-800">해결 방향:</strong> 이 문제들을 풀기 위해 <strong>자동화 가능한 전 영역을 결정론적 CLI와 데몬</strong>으로 개발하고, LLM은 판단만 맡겼습니다 →
</div>

<!--
[02:35 - 03:25] 문제 디테일: 140만 줄 DB 엔진의 3대 병목
제가 다루는 CUBRID `develop` 브랜치를 `tokei`로 재보면 순수 코드만 140만 5천 줄, C와 C++만 합쳐도 127만 줄이 넘습니다.
이런 코드베이스에서는 앞선 LLM 단독 자동화의 문제가 크게 세 가지 병목으로 터집니다.
첫째, 격리·상태 병목입니다. 브랜치만 나누면 DB 포트와 SysV 공유 메모리 키가 충돌하고, `/clear`를 칠 때마다 작업 문맥이 끊기며, JIRA 중복 이슈를 찾는 데도 토큰을 씁니다.
둘째, 위임·대기·루프 병목입니다. 빌드·테스트 로그가 컨텍스트를 다 잡아먹고, 수십 분짜리 CI를 `sleep`으로 기다리며, 리뷰를 고칠 때마다 CI가 취소됩니다.
셋째, 검증·재발 병목입니다. 페이지 래치나 복구 동시성 버그는 단위 테스트로 재현하기 어렵고, 에이전트가 한 번 낸 실수는 다음 날 그대로 재발합니다.
그래서 이 세 덩어리의 문제를 하나씩 해결하기 위해 결정론적 CLI와 데몬 생태계를 직접 개발했습니다. 먼저 전체 구조부터 보겠습니다.
-->

---
layout: default
---

# 해결: 판단은 LLM(L2)만, 나머지는 전부 CLI·SQLite·데몬으로

<p class="lead-line">5·6번의 문제를 풀기 위해 개발한 도구들을 5개 계층으로 나눈 역할 분리 지도</p>

<div class="layer-stack">
  <div class="layer-row layer-ext">
    <div>
      <div class="layer-title">L1 · 외부 시스템</div>
      <div class="layer-tags"><span class="tag-mini">External API</span></div>
    </div>
    <div class="layer-items">
      <code>Company JIRA</code>
      <code>GitHub (CUBRID/* · gha-ci)</code>
      <code>Discord</code>
    </div>
    <div class="layer-role">팀 공유 진실과 알림 채널. 외부 쓰기는 HITL 승인 후 실행.</div>
  </div>
  <div class="layer-row layer-llm">
    <div>
      <div class="layer-title">L2 · AI 판단 · 지휘</div>
      <div class="layer-tags"><span class="tag-mini tag-mini-pine">LLM 토큰 사용</span></div>
    </div>
    <div class="layer-items">
      <code>Herdr 4-Tier Agents</code>
      <span class="text-slate-500 text-[0.68rem]">(Commander → Space/Tab/Pane)</span>
      <code>Skills</code>
      <span class="text-slate-500 text-[0.68rem]">(<code>/hcmd-check</code> · <code>code-review</code> · <code>ci-analyze</code> · <code>daily-schedule</code>)</span>
    </div>
    <div class="layer-role">실제 판단·코드 수정·리뷰·요약에 LLM 토큰을 사용하는 층.</div>
  </div>
  <div class="layer-row">
    <div>
      <div class="layer-title">L3 · 백그라운드 데몬</div>
      <div class="layer-tags"><span class="tag-mini tag-mini-slate">systemd · 0토큰 감시</span><span class="tag-mini tag-mini-pine">이벤트 시 +LLM</span></div>
    </div>
    <div class="layer-items">
      <code class="chip-llm">hcmd-auto<span class="llm-badge">+LLM</span></code>
      <code class="chip-llm">cubrid-pr-flow<span class="llm-badge">+LLM</span></code>
      <code class="chip-llm">confirmed-issue-flow<span class="llm-badge">+LLM</span></code>
      <code class="chip-llm">cubrid-review-flow<span class="llm-badge">+LLM</span></code>
      <code>cubrid-ci-watch</code>
      <code>hermes-notify</code>
      <code>workflow-watchdog</code>
      <code>cubrid-tcr-patrol</code>
    </div>
    <div class="layer-role">평소 대기는 0토큰 상주 처리. <code>+LLM</code> 4종만 이벤트 시 L2 에이전트·스킬 호출.</div>
  </div>
  <div class="layer-row">
    <div>
      <div class="layer-title">L4 · 로컬 상태 · 검색 CLI</div>
      <div class="layer-tags"><span class="tag-mini tag-mini-slate">SQLite WAL · 0토큰</span></div>
    </div>
    <div class="layer-items">
      <code>work-tracker</code>
      <code>cubrid-xref</code>
      <code>tc-chronicle / registry</code>
      <code class="chip-llm">failure-tracker<span class="llm-badge-soft">→L2</span></code>
      <code class="chip-llm">cubrid-jira-dup<span class="llm-badge-soft">→L2</span></code>
    </div>
    <div class="layer-role">저장·임대·로컬 임베딩 축소까지 0토큰. <code>→L2</code> 2종은 수리·최종 판정만 L2 위임.</div>
  </div>
  <div class="layer-row">
    <div>
      <div class="layer-title">L5 · 단순 CLI · 격리 · 스펙</div>
      <div class="layer-tags"><span class="tag-mini">CLI-First (--json) · 0토큰</span></div>
    </div>
    <div class="layer-items">
      <code>hcmd</code>
      <code>daily-briefing</code>
      <code>cubrid-worktree</code>
      <code>cubrid-workenv</code>
      <code>cubrid-ci</code>
      <code>pr-final-merge-handoff</code>
      <code>cubrid-jira</code>
      <code>my-cubrid-workflow</code>
    </div>
    <div class="layer-role">워크트리·포트 격리, 안전 머지·브리핑 수집, 21개 규칙 SSOT 드리프트 검증.</div>
  </div>
</div>

<div class="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
  <span>핵심 경계: 평소 대기·상태·전처리는 <strong>L3–L5 0토큰</strong> · <strong class="text-teal-800">+LLM / →L2</strong> 도구만 필요 시 L2 호출</span>
  <span class="text-[0.72rem] text-slate-500">다음 장: 이 5계층이 실제로 연결되는 흐름도</span>
</div>

<!--
[03:25 - 04:05] 해결 구조: 5계층 역할 분리
5번과 6번에서 본 문제들을 풀기 위해 개발한 도구들을 5개 계층으로 나눴습니다.
맨 위 L1은 팀이 함께 쓰는 Company JIRA, GitHub, Discord 같은 외부 시스템입니다.
그 아래 L2가 실제로 LLM 토큰을 쓰는 층입니다. Herdr 위에서 도는 에이전트들과 `/hcmd-check`, `code-review`, `ci-analyze`, `daily-schedule` 같은 Skill이 여기에 들어갑니다.
아래 L3부터 L5는 기본적으로 0토큰 로컬 코드입니다. 다만 L3 데몬 중 `cubrid-ci-watch`, `hermes-notify`, `workflow-watchdog`, `cubrid-tcr-patrol`은 끝까지 순수 0토큰으로 돌고, `+LLM` 표기가 붙은 `hcmd-auto`, `cubrid-pr-flow`, `confirmed-issue-flow`, `cubrid-review-flow` 네 가지는 평소엔 0토큰으로 감시·스테이징만 하다가 실제 판단·리뷰·수정이 필요한 이벤트가 생겼을 때만 L2 에이전트와 스킬을 깨웁니다.
L4·L5는 `work-tracker`, `daily-briefing`, `cubrid-worktree`, `my-cubrid-workflow` 같은 0토큰 CLI이며, `failure-tracker`와 `cubrid-jira-dup`도 기록과 로컬 임베딩 후보 축소까지는 0토큰으로 끝내고 수리와 최종 판정만 L2 스킬로 넘깁니다.
MCP 서버를 수십 개 올리는 대신 `--json`과 `--dry-run`을 지원하는 CLI로 만들어 사람과 에이전트가 같은 도구를 공유합니다.
-->

---
layout: default
---

# 전체 흐름: 6번의 문제들을 해결하는 CLI 생태계 지도

<div class="svg-stage h-[335px] mt-1">
  <AssetImg src="/assets/workflow-overview-light.svg" alt="CLI-First Multi-Agent Workflow Overview" />
</div>

<div class="grid grid-cols-4 gap-4 mt-2.5 pt-2 border-t border-slate-200 text-xs">
  <div><strong class="text-teal-800">1부 · 격리·상태</strong> <span class="text-slate-600"><code>worktree</code> · <code>workenv</code> · <code>work-tracker</code> · <code>jira-dup</code></span></div>
  <div><strong class="text-teal-800">2부 · 위임·데몬</strong> <span class="text-slate-600"><code>herdr</code> · <code>pr-flow</code> · <code>ci-watch</code> · 2-Tier 안전장치</span></div>
  <div><strong class="text-teal-800">3부 · 검증·차단</strong> <span class="text-slate-600">코드 직결 <code>TLA+</code> · <code>failure-tracker</code></span></div>
  <div><strong class="text-slate-900">최종 결과</strong> <span class="text-slate-600"><code>hcmd-auto</code> + <code>hcmd-check</code></span></div>
</div>

<!--
[04:05 - 04:35] 전체 흐름도
방금 보신 5계층이 실제로 연결되어 6번의 병목들을 풀어내는 전체 흐름도입니다.
판단과 오케스트레이션은 L2 LLM이 맡고, 상태 저장·포트 격리·검색·CI 대기는 L3–L5 로컬 CLI와 SQLite, 데몬이 처리합니다.
이제 6번에서 짚은 세 가지 병목(격리·상태, 위임·대기·루프, 검증·재발)을 각각 어떤 CLI로 해결했는지 1·2·3부로 나눠 순서대로 보겠습니다.
-->

---
layout: section
---

<div class="font-mono text-sm font-semibold text-teal-700 mb-2">01 · 병목 1 해결</div>

# 작업 환경 격리와 로컬 상태

<p class="text-base text-slate-600 mt-3 max-w-3xl mx-auto text-center">
  <strong>문제:</strong> 브랜치·DB 포트·SHM 충돌, <code>/clear</code> 문맥 유실, JIRA 중복 검색 토큰 낭비<br/>
  <strong>해결:</strong> <code>cubrid-worktree</code>, <code>cubrid-xref</code>, <code>cubrid-workenv</code>, <code>work-tracker</code>, <code>cubrid-jira-dup</code>
</p>

<!--
[04:35 - 04:45] 1부 시작
먼저 1부입니다. 6번 첫 번째 병목이었던 격리와 상태 유실, 중복 검색 문제를 어떤 CLI들로 풀었는지 하나씩 보겠습니다.
-->

---
layout: default
---

# 브랜치·PR이 꼬이는 문제 → `cubrid-worktree` &amp; `cubrid-xref`

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>에이전트가 디렉터리·서브모듈·살아있는 DB를 꼬이게 만들고, 흩어진 PR 조회에 토큰 낭비</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span>티켓·워크트리·Space 1:1 고정 + <code>/proc</code> 가드 + 24시간 SQLite 캐시 CLI</span></div>
</div>

<div class="grid grid-cols-12 gap-5 items-stretch">
  <div class="col-span-7 svg-stage h-[290px]">
    <AssetImg src="/assets/cubrid-worktree-light.svg" alt="cubrid-worktree lifecycle" />
  </div>
  <div class="col-span-5 flex flex-col justify-between">
    <div class="cli-block">
      <div class="cli-header">CLI-First (--json / --plain / --dry-run)</div>
      <pre class="cli-body"><span class="text-emerald-400">$ cubrid-worktree create CBRD-28099</span>
# ~/gh/cb/CBRD-28099 + Herdr Space 생성
<span class="block h-1.5"></span><span class="text-emerald-400">$ cubrid-worktree review 7887</span>
# PR 제목에서 티켓 파싱 후 리뷰 체크아웃
<span class="block h-1.5"></span><span class="text-sky-400">$ cubrid-xref CBRD-28257 --follow-links</span>
# Engine PR + Private TC PR 양방향 조회</pre>
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">왜 MCP 대신 CLI인가</div>
        <div class="text-slate-600 mt-0.5">사람·<code>justfile</code>·<code>systemd</code>·에이전트가 같은 명령을 씁니다. 스키마 수십 개를 컨텍스트에 올리지 않습니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900"><code>/proc</code> 삭제 가드 + 24시간 SQLite WAL 캐시</div>
        <div class="text-slate-600 mt-0.5">살아있는 <code>cub_*</code> 프로세스가 있으면 삭제를 막고, <code>cubrid-xref</code>가 PR 묶음을 캐시해 API 호출을 줄입니다.</div>
      </div>
    </div>
  </div>
</div>

<!--
[04:45 - 05:30] 문제 → 해결: cubrid-worktree + cubrid-xref
첫 번째 문제는 에이전트에게 브랜치와 PR 관리를 맡기면 디렉터리명과 서브모듈이 꼬이고, 살아있는 DB 프로세스가 있는 디렉터리를 지워버리거나, 분리된 엔진 PR과 비공개 TC PR을 찾느라 매번 API를 호출해 토큰을 낭비한다는 점입니다.
해결책으로 만든 `cubrid-worktree`는 어느 경로에서 실행하든 `CBRD-xxxxx` 규칙으로 형제 워크트리를 만들고 Herdr Space도 하나 열어줍니다. 지울 때는 `/proc`를 검사해 살아있는 DB 프로세스가 있으면 멈춥니다.
그리고 저는 도구를 MCP 서버가 아니라 `--json`과 `--dry-run`을 지원하는 일반 CLI로 만듭니다. 그래야 사람 터미널과 `justfile`, 데몬, 에이전트가 똑같은 도구를 쓰고 MCP 스키마로 컨텍스트를 낭비하지 않습니다.
`cubrid-xref`는 엔진 PR과 비공개 TC PR, JIRA 이슈 연결을 로컬 SQLite에 24시간 캐시해 API 호출을 줄입니다.
-->

---
layout: default
---

# DB 포트·SHM 충돌 문제 → `cubrid-workenv` (왜 Docker가 아닌가)

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>워크트리 2개에서 같은 <code>testdb</code>를 띄우면 포트·SHM 충돌, Docker는 C++ 캐시·<code>gdb</code> 불편</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span>호스트 TCP·SHM·소켓 자동 할당·회수 CLI로 같은 <code>testdb</code> 동시 실행</span></div>
</div>

<div class="flex justify-center h-[120px]">
  <AssetImg src="/assets/cubrid-workenv-light.svg" alt="Two worktrees running separate testdb instances on one host" class="h-full rounded-md" />
</div>

<table class="editorial-table mt-2.5">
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
[05:30 - 06:20] 문제 → 해결: cubrid-workenv vs Docker
두 번째 문제는 워크트리만 나눴을 때 생기는 런타임 자원 충돌입니다. 두 브랜치에서 같은 `testdb`를 띄우면 TCP 포트와 SysV 공유 메모리 키, 소켓이 겹쳐 바로 죽습니다.
"그냥 Docker 쓰면 되지 않나요?"라는 질문을 자주 받지만, 140만 줄 C++ DB 엔진은 컨테이너별 빌드 캐시와 vcpkg 관리가 무겁고 `gdb`·`perf` 연결도 번거롭습니다. 로컬 CLI와 Herdr 소켓도 매번 마운트해야 하죠.
그래서 호스트 레벨에서 마스터/브로커 TCP 포트, SysV SHM 키, 소켓 경로를 워크트리마다 자동 할당하고 끝나면 회수하는 `cubrid-workenv`를 만들었습니다. 덕분에 같은 `testdb` 이름으로도 두 브랜치를 한 호스트에서 동시에 검증합니다.
-->

---
layout: default
---

# `/clear` 문맥 유실·파일 충돌 → `work-tracker` (SQLite WAL)

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span><code>/clear</code>·<code>/compact</code>마다 작업 문맥 단절, 병렬 에이전트의 <code>md + flock</code> 동시 쓰기 한계</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span><code>pwd</code> 기반 SQLite WAL 원장(ledger) + <code>SessionStart</code> 훅 자동 컨텍스트 복구</span></div>
</div>

<div class="svg-stage h-[172px] p-1.5">
  <AssetImg src="/assets/work-tracker-light.svg" alt="work-tracker pwd-scoped SQLite WAL memory" />
</div>

<div class="grid grid-cols-12 gap-5 mt-2.5 items-start">
  <div class="col-span-6 rule-list text-xs">
    <div class="rule-item">
      <div class="font-semibold text-slate-900"><code>pwd</code> 기반 결정론적 복구 (Rust, Zero Daemon)</div>
      <div class="text-slate-600 mt-0.5"><code>claude-mem</code>과 달리 확률적 요약 대신 현재 디렉터리 상태와 노트 이력을 SQLite WAL에 저장합니다.</div>
    </div>
    <div class="rule-item">
      <div class="font-semibold text-slate-900">106일간 1,070+건 · 9,833개 이력 → 병목 데이터화</div>
      <div class="text-slate-600 mt-0.5"><code>dep add</code>, <code>todo</code> 이월을 직접 붙여 썼고, 이 원장 로그가 뒤의 2-Tier 승인 개편 근거가 됐습니다.</div>
    </div>
  </div>
  <div class="col-span-6 cli-block">
    <div class="cli-header">SessionStart hook (startup | clear | compact) + dep</div>
    <pre class="cli-body"><span class="text-sky-300">"SessionStart"</span>: [{
  <span class="text-amber-300">"matcher"</span>: "startup|clear|compact",
  <span class="text-amber-300">"command"</span>: "work-tracker hook session-start"
}] // 현재 pwd 진행 항목과 최신 노트 최대 9,000자 주입
<span class="block h-1.5"></span><span class="text-emerald-400">$ work-tracker dep add 42 --blocked-by 38</span>
<span class="text-emerald-400">$ work-tracker brief --json</span>   # 실패 시에도 exit 0 보장</pre>
  </div>
</div>

<!--
[06:20 - 07:10] 문제 → 해결: work-tracker
세 번째 문제는 `/clear`나 `/compact`를 치면 진행 문맥이 끊기고, 여러 에이전트가 동시에 마크다운 파일에 `flock`을 걸며 쓰면 부분 갱신과 잠금 누락으로 깨지기 쉽다는 점입니다.
해결책으로 Rust와 SQLite WAL 기반 `work-tracker`를 만들었습니다. 여러 에이전트가 동시에 찔러도 트랜잭션으로 안전하고, 서버가 재부팅돼도 WAL로 복구됩니다.
`SessionStart` 훅이 새 세션이나 컴팩션 직후에 현재 `pwd`의 진행 상황과 최신 노트를 최대 9,000자 이내로 자동 주입합니다. 무엇보다 106일 동안 쌓은 1,070+건 이력 덕분에 뒤에서 볼 병목도 숫자로 찾아낼 수 있었습니다.
-->

---
layout: default
---

# 수천 건 JIRA 중복 검색 폭주 → `cubrid-jira-dup` (로컬 CPU RAG)

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>새 버그 등록 전 기존 JIRA 중복 검사를 LLM에 직접 맡기면 느리고 토큰 비용 폭주</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span>로컬 SQLite + CPU RRF가 0원으로 상위 10~20개 후보만 정렬, LLM은 최종 판정만</span></div>
</div>

<div class="grid grid-cols-12 gap-5 items-stretch">
  <div class="col-span-6 flex flex-col justify-between">
    <div class="svg-stage h-[145px]">
      <AssetImg src="/assets/cubrid-jira-dup-light.svg" alt="cubrid-jira-dup 5-channel CPU RAG workflow" />
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">SQLite 파일 1개 + CPU 전용 5-Channel 가중 RRF</div>
        <div class="text-slate-600 mt-0.5">GPU나 별도 벡터 서버 없이 콜 스택 상위 2함수 BM25(×4), 본문 BM25(×2), 다국어 <code>e5-small</code>(×1), 제목 BM25/임베딩(각 ×1)을 합칩니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">역할 분리: CLI가 후보 정렬, LLM이 최종 판정</div>
        <div class="text-slate-600 mt-0.5">원리는 깊게 몰라도 상위 10~20개 후보만 넘기므로 JIRA 검색 토큰이 크게 줄어듭니다.</div>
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
[07:10 - 07:50] 문제 → 해결: cubrid-jira-dup
1부 마지막 문제는 새 버그 리포트를 올리기 전 기존 JIRA 수천 건과 중복되는지 찾는 일입니다. 이걸 에이전트에게 직접 API로 훑게 하면 느리고 토큰이 많이 듭니다.
솔직히 최신 RAG 이론을 깊게 알고 짠 건 아닙니다. 그냥 SQLite 파일 하나에 BM25랑 작은 CPU 임베딩(`multilingual-e5-small`)을 넣고, DB 버그 특성상 콜 스택 상위 함수 2개에 가중치 4배를 줬습니다.
그런데 103개 정답 쌍으로 재보니 `recall@10`이 0.825가 나옵니다. 원리를 깊게 몰라도 로컬 CPU에서 0원으로 잘 됩니다. CLI가 후보 10개만 추려주면 LLM은 그것만 읽고 판정합니다.
-->

---
layout: section
---

<div class="font-mono text-sm font-semibold text-teal-700 mb-2">02 · 병목 2 해결</div>

# 계층 위임, 백그라운드 데몬, 운영 안전장치

<p class="text-base text-slate-600 mt-3 max-w-3xl mx-auto text-center">
  <strong>문제:</strong> 빌드 로그 오염, CI <code>sleep</code> 대기, 리뷰마다 CI 취소, 자동화 이후 2차 병목<br/>
  <strong>해결:</strong> <code>herdr</code> + <code>hcmd</code>, 리뷰 후 CI·안전 머지 CLI, <code>hermes-notify</code>, 2-Tier HITL · <code>watchdog</code>
</p>

<!--
[07:50 - 08:00] 2부 시작
이제 2부에서는 6번의 두 번째 병목이었던 빌드 로그 오염, 긴 CI 대기, 리뷰-CI 충돌, 그리고 자동화를 돌린 뒤 새로 발견한 2차 병목을 어떻게 풀었는지 보겠습니다.
-->

---
layout: default
---

# 빌드 로그 오염·`sleep` 대기 → `herdr` + `hcmd` 4계층 위임

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>지휘 에이전트가 빌드·테스트 로그 수만 줄을 직접 읽고 <code>sleep</code> 폴링하면 문맥 오염·토큰 낭비</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span>4계층 역할 격리(로그는 Worker만) + Unix 소켓 이벤트 대기(<code>hcmd tab wait</code>)</span></div>
</div>

<div class="grid grid-cols-12 gap-5 items-stretch">
  <div class="col-span-7 svg-stage h-[270px]">
    <AssetImg src="/assets/herdr-hierarchy-light.svg" alt="Herdr 4-Tier Agent Hierarchy" />
  </div>
  <div class="col-span-5 flex flex-col justify-between">
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">Tier 0 · Herdr Commander (<code>hcmd</code>)</div>
        <div class="text-slate-600 mt-0.5">비동기 디스패치, <code>hcmd-auto</code> 상시 감시, <code>hcmd-check</code> 결정 요약 수확만 담당</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">Tier 1 · Space Lead (<code>tabs[0], panes[0]</code>)</div>
        <div class="text-slate-600 mt-0.5">worktree·티켓 1개 소유, <code>just status</code>로 즉시 상황 인지·실행 (최대 8개 sub-tab)</div>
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
    <div class="text-xs text-slate-700 bg-teal-50 border border-teal-200 rounded px-3 py-1.5">
      <strong>핵심 규칙:</strong> <code>sleep</code> 대신 <code>hcmd tab wait</code> Unix 소켓 대기 · worktree당 single-writer · 빌드 로그는 worker만 확인
    </div>
  </div>
</div>

<div class="mt-2 pt-1.5 border-t border-slate-200 flex items-center justify-between font-mono text-[0.72rem] text-slate-500">
  <span>GitHub: <a href="https://github.com/vimkim/herdr-commander" target="_blank" rel="noopener noreferrer" class="text-teal-700 underline underline-offset-2 hover:text-teal-900">https://github.com/vimkim/herdr-commander</a></span>
  <span>Tier 0 CLI · <code>hcmd</code> / <code>hcmd-auto</code> / <code>hcmd-check</code></span>
</div>

<!--
[08:00 - 08:50] 문제 → 해결: Herdr 4-Tier 계층 위임
지휘하는 에이전트가 직접 컴파일하고 테스트 로그 수만 줄을 읽기 시작하면 금방 문맥이 오염됩니다.
그래서 Herdr와 `herdr-commander`(`hcmd`)로 4계층을 엄격히 나눴습니다.
Commander는 Space Lead에게 일만 넘기고 `hcmd-auto` 감시와 `hcmd-check` 결정 요약 회수만 담당합니다. 특정 worktree에 새로 spawn된 Space Lead는 사용하는 CLI의 `just status`만 보고도 바로 상황을 인지해 작업을 실행할 수 있도록 맞췄습니다. 시끄러운 빌드와 테스트는 Tab Lead와 Pane Worker에 가두고, Worker는 자식을 더 낳지 못하게 막았습니다. 기다릴 때도 쉘 `sleep` 대신 Herdr Unix 소켓 이벤트(`hcmd tab wait`)로 깨어납니다.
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
      <div class="cli-header">Demo Cue (Slide 16)</div>
      <pre class="cli-body"><span class="text-slate-400"># 1. Space + 원장(ledger) 동시 조회</span>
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
[08:50 - 09:45] 데모 #1
`hcmd status --with-tracker`를 실행하면 현재 열려 있는 Herdr Space들과 그 디렉터리에 묶인 `work-tracker` 상태가 한눈에 나옵니다.
새 티켓이 들어오면 `cubrid-worktree create`로 브랜치와 Space를 만들고, 안에서 `work-tracker brief`로 직전 작업 내용을 바로 이어받습니다.
-->

---
layout: default
---

# 리뷰마다 CI 취소·머지 사고 → 리뷰 후 CI 실행 &amp; 안전 머지 CLI

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>리뷰·CI를 같이 돌리면 수정 푸시마다 CI 취소, Flake 수동 재실행·미해결 코멘트 머지 실수 반복</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span>셀프 리뷰 통과 후 CI 실행 + 알려진 Flake 1회 재실행 + 머지 전 검증·순서 고정 CLI</span></div>
</div>

<div class="svg-stage h-[248px]">
  <AssetImg src="/assets/pr-ci-hitl-loop-light.svg" alt="Closed-Loop PR CI HITL Delivery" />
</div>

<div class="grid grid-cols-3 gap-5 mt-2.5 pt-2 border-t border-slate-200 text-xs">
  <div>
    <div class="font-semibold text-slate-900">셀프 리뷰 먼저 끝낸 뒤 CI 실행</div>
    <div class="text-slate-600 mt-0.5">독립 코드 리뷰(<code>cubrid-code-review</code>)와 <code>@greptileai</code> 지적을 먼저 정리한 뒤에야 <code>/run all</code> CI 실행</div>
  </div>
  <div>
    <div class="font-semibold text-slate-900">Flake 1회 자동 재실행 &amp; 주간 점검</div>
    <div class="text-slate-600 mt-0.5"><code>cubrid-ci</code> + <code>tc-chronicle</code>로 알려진 Flake만 1회 재실행하고, <code>cubrid-tcr-patrol</code>이 반복 실패를 매주 정리</div>
  </div>
  <div>
    <div class="font-semibold text-teal-800">머지 전 자동 검증 &amp; 순서 고정</div>
    <div class="text-slate-600 mt-0.5"><code>pr-final-merge-handoff</code>가 미해결 코멘트·승인·커밋 72열 린트를 확인하고, 단계별 기록을 남기며 TC → Engine 순으로 머지</div>
  </div>
</div>

<!--
[09:45 - 10:40] 문제 → 해결: 리뷰 후 CI 실행 & 안전 머지 CLI
Draft PR을 올리면 예전엔 리뷰와 CI를 같이 돌렸는데, 리뷰 지적을 고쳐 푸시할 때마다 돌고 있던 CI가 매번 취소됐습니다. 또 미해결 코멘트가 남거나 커밋 메시지 72열 린트가 깨진 채 머지하는 실수도 있었습니다.
그래서 `cubrid-pr-flow` 순서를 바꿨습니다. 독립 Herdr 코드 리뷰와 `@greptileai` 지적을 먼저 다 정리한 뒤에야 `/run all` CI를 돌립니다.
CI가 깨지면 `tc-chronicle` 이력과 대조해 알려진 Flake만 1회 다시 돌리고, 최종 머지도 `pr-final-merge-handoff`가 미해결 코멘트·승인·72열 린트를 먼저 확인한 뒤 단계별 기록을 남기며 TC → Engine 순으로 안전하게 처리합니다.
-->

---
layout: default
---

# 수십 분 CI 대기·알림 폭주 → `cubrid-ci-watch` &amp; `hermes-notify`

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>수십 분 걸리는 CI·이슈·리뷰 대기에 LLM을 묶으면 토큰 낭비, 단순 워처는 초기·중복 알림 폭주</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span><code>systemd</code> 0토큰 데몬 + <code>--seed-only</code> + <code>UNIQUE(dedupe_key)</code> Outbox → Discord</span></div>
</div>

<div class="grid grid-cols-12 gap-5 items-stretch">
  <div class="col-span-7 flex flex-col justify-between">
    <div class="svg-stage h-[155px]">
      <AssetImg src="/assets/hermes-notify-light.svg" alt="hermes-notify SQLite outbox architecture" />
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <strong class="text-slate-900">토큰 0원 대기 (<code>systemd --user</code>)</strong> · <code>cubrid-ci-watch</code>, <code>confirmed-issue-flow</code>, <code>cubrid-review-flow</code>가 <code>--seed-only</code>로 초기 폭주를 막고 이벤트만 냅니다.
      </div>
      <div class="rule-item">
        <strong class="text-slate-900">중복 발송 방지 &amp; Fail-Closed</strong> · <code>hermes-notify</code>가 <code>UNIQUE(dedupe_key)</code> 기반 Outbox로 84건 중복 0건을 지켰고, <code>unknown</code>은 재시도 없이 정지합니다.
      </div>
      <div class="rule-item">
        <strong class="text-slate-900">멀티 프로듀서 라우팅</strong> · CI 결과뿐 아니라 <code>workflow-watchdog</code> 일일 브리핑과 리뷰 에스컬레이션까지 채널별로 보냅니다.
      </div>
    </div>
  </div>
  <div class="col-span-5 flex flex-col gap-2">
    <div class="flex items-baseline justify-between border-b border-slate-200 pb-1 text-xs">
      <span class="font-semibold text-slate-900">Discord 알림 카드 (실발송 기반)</span>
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
[10:40 - 11:30] 문제 → 해결: cubrid-ci-watch -> hermes <-> Discord
CUBRID CI가 한 번 돌면 수십 분이 걸립니다. 이걸 LLM이 기다리게 두면 토큰만 나가고, 반대로 단순 워처를 띄우면 첫 실행 때 과거 이벤트가 한꺼번에 쏟아지거나 중복 알림이 옵니다.
그래서 기다림은 전부 `systemd --user` 데몬으로 빼고, 처음 켜는 워처는 `--seed-only`로 초기 폭주를 막은 뒤 `hermes-notify` 단일 SQLite Outbox로 이벤트를 모읍니다. `UNIQUE(dedupe_key)` 제약 덕분에 실운영 84건이 중복 없이 Discord로 나갔고, 저는 카드를 보고 필요한 Space만 깨웁니다.
-->

---
layout: default
---

# 자동화 이후 터진 2차 병목 → 1,070건 원장(ledger) 감사로 만든 안전장치

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>CLI 자동화 후 실운영을 감사해보니 승인 대기 병목(92.1%) · 스펙 무한 핑퐁 · 구버전 <code>uv</code> 실행 발생</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span>2-Tier Git 승인 분리 · <code>needs-decision</code> 탈출구 · <code>workflow-watchdog</code> &amp; <code>install-check</code></span></div>
</div>

<div class="stat-strip">
  <div class="stat-cell">
    <div class="stat-val text-teal-800">92.1%</div>
    <div class="stat-desc">승인 대기로 멈춘 240건(<code>blocked</code>의 39.6%) 중 개인 단독 레포 비중 (1,070건 원장 감사)</div>
  </div>
  <div class="stat-cell">
    <div class="stat-val">0회 vs 3회</div>
    <div class="stat-desc">코드 결함 수정은 무제한 재시도, 타임아웃·워커 장애만 3회 상한 분리 (<code>cubrid-pr-flow</code>)</div>
  </div>
  <div class="stat-cell">
    <div class="stat-val text-teal-800">21 / 21</div>
    <div class="stat-desc"><code>my-cubrid-workflow</code> 규칙 · 로컬 자동화 9종 · 외부 도구 12종 전수 <code>SYNCED</code></div>
  </div>
</div>

<div class="guardrail-grid mt-3">
  <div class="guardrail-col accent">
    <div class="guardrail-title">1. 2-Tier Git 승인 분리</div>
    <div class="guardrail-body">
      모든 푸시에 HITL을 걸면 사람이 병목이 됩니다. 개인 레포(<strong>Tier 1</strong>)는 검증 통과 시 자동 <code>ff-only</code> 머지·정리하고, 팀 공유 <code>CUBRID/*</code>와 외부 게시(<strong>Tier 2</strong>)만 사람 승인을 유지합니다.
    </div>
  </div>
  <div class="guardrail-col">
    <div class="guardrail-title">2. 무한 핑퐁 탈출구 (<code>needs-decision</code>)</div>
    <div class="guardrail-body">
      리뷰↔수정 루프에서 구현 버그가 아니라 스펙 합의가 필요하면 즉시 <code>needs-decision</code>으로 멈추고 선택지를 Discord로 에스컬레이션합니다(4회차 핑퐁 경고 포함).
    </div>
  </div>
  <div class="guardrail-col">
    <div class="guardrail-title">3. 무인 순찰 &amp; <code>install-check</code></div>
    <div class="guardrail-body">
      <code>workflow-watchdog</code>이 600GB 디스크·고아 워크트리·규칙 드리프트·<code>hermes</code> 라우트를 감시하고, 2연속 데몬 실패는 <code>failure-tracker</code>에 자동 기록합니다. <code>uv</code> 구버전 실행은 <code>install-check</code>로 막습니다.
    </div>
  </div>
</div>

<!--
[11:30 - 12:30] 문제 → 해결: 원장 감사가 바꾼 3가지 안전장치
CLI들을 다 깔고 돌린 뒤에도 새로운 2차 병목이 생겼습니다. `work-tracker` 원장 1,070건을 감사해보고 세 가지를 고쳤습니다.
첫째, `blocked` 전이의 거의 40%인 240건이 푸시 승인 대기였고, 그중 92.1%가 제 개인 문서나 도구 레포였습니다. 그래서 개인 레포는 검증 통과 시 자동 머지하는 Tier 1으로 풀고, 팀 공유 `CUBRID/*`와 외부 쓰기만 HITL로 남겼습니다.
둘째, 스펙 모호성 때문에 리뷰어와 에이전트가 무한 핑퐁치는 걸 막기 위해, 결함 수정은 무제한으로 두되 인프라 장애만 3회 상한을 두고, 스펙 판단이 필요하면 `needs-decision`으로 즉시 멈춰 Discord로 선택지를 보내게 바꿨습니다.
셋째, `workflow-watchdog`이 디스크와 고아 워크트리를 순찰하고, 소스 수정 후 구버전 `uv` 바이너리가 도는 실수는 `install-check`로 차단합니다.
-->

---
layout: section
---

<div class="font-mono text-sm font-semibold text-teal-700 mb-2">03 · 병목 3 해결</div>

# 설계 검증, 실패 원장(ledger), 그리고 결과와 꿀팁

<p class="text-base text-slate-600 mt-3 max-w-3xl mx-auto text-center">
  <strong>문제:</strong> 재현 어려운 동시성 버그, 어제 틀린 실수의 반복<br/>
  <strong>해결:</strong> 코드 직결 <code>TLA+</code> + <code>failure-tracker</code> → <code>my-cubrid-workflow</code> + <code>hcmd-auto</code> 결과와 6가지 꿀팁
</p>

<!--
[12:30 - 12:40] 3부 시작
마지막 3부는 6번 세 번째 병목이었던 재현 어려운 동시성 버그와 반복 실수 해결, 그리고 이 모든 CLI 자동화가 만들어낸 최종 결과와 바로 가져가실 꿀팁 6가지를 정리합니다.
-->

---
layout: default
---

# 테스트로 못 잡는 동시성 버그 → 코드 직결 `TLA+` 설계 검증

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>Vacuum·OOS·Undo 래치 타이밍 버그는 단위 테스트로 재현이 어렵고 땜질 패치만 하면 재발</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span>실제 C/C++ 소스를 읽어 30초 만에 TLC 5종을 돌리는 <code>check.py</code> + <code>--set</code> 사전 검증</span></div>
</div>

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
[12:40 - 13:45] 문제 → 해결: TLA+ 설계 검증
DB 엔진의 래치나 복구 타이밍 버그는 단위 테스트로 재현하기 어렵고, 땜질 패치만 하면 다른 곳에서 또 터집니다.
예전엔 TLA+ 진입장벽이 높았지만, 에이전트가 코드와 스펙을 이어주면서 실무 도구가 됐습니다.
연관된 Vacuum·OOS·Undo 버그를 모아 코드 직결 TLA+ 스킬을 짰고, `check.py`가 실제 C/C++ 소스를 읽어 30초 만에 TLC를 돌립니다. 덕분에 abort 도중 INSERT가 빈 슬롯을 낚아채 복구 Undo가 커밋된 행을 덮어쓰는 모순을 잡았고, `--set`으로 코드 수정 전 설계부터 검증할 수 있었습니다.
-->

---
layout: default
---

# 데모 2: TLA+ 코드 직결 검증과 4단계 최단 반례 추적

<div class="grid grid-cols-12 gap-5 mt-2 items-stretch h-[335px]">
  <div class="col-span-5 flex flex-col justify-between py-1">
    <div class="timeline-spine text-xs">
      <div class="timeline-step">
        <div class="timeline-dot"></div>
        <div class="font-mono text-[0.68rem] text-slate-500">STEP 1 · Vacuum (<code>before_oos_delete</code>)</div>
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
        <div class="font-mono text-[0.68rem] text-red-700 font-semibold">STEP 4 · Undo 충돌 (318 states FAIL)</div>
        <div class="text-red-800 mt-0.5"><code>spage_insert_for_recovery</code>가 남의 행 위에 덮어씀 → 수정본은 <strong>6,062 states PASS</strong></div>
      </div>
    </div>
    <div class="text-xs text-slate-600 border-t border-slate-200 pt-2">
      <code>--set</code>으로 수정 전 설계의 최단 반례를 재현하고, 수정본의 TLC 5종 PASS를 바로 확인합니다.
    </div>
  </div>
  <div class="col-span-7">
    <MediaSlot
      src="/media/demo-tla.gif"
      filename="public/media/demo-tla.gif"
      label="라이브 데모 또는 녹화 GIF: python3 check.py (TLC 검증)"
      hint="TLC 5종 실행 및 최단 반례 출력 화면"
    />
  </div>
</div>

<!--
[13:45 - 14:40] 데모 #2 (TLA+)
화면에 보시는 것처럼 `--set fwd_release=before_oos_delete`로 수정 전 설계를 돌리면 단 318개 상태 만에 4단계 최단 반례가 나옵니다.
반면 현재 `develop`의 `after_sysop_end` 형태는 5가지 속성 전부 6,062개 상태를 탐색하고 PASS합니다. 이처럼 TLA+를 코드 수정 전후의 안전성을 빠르게 확인하는 검증기로 활용하고 있습니다.
-->

---
layout: default
---

# 어제 틀린 실수를 또 하는 에이전트 → `failure-tracker` 실패 원장(ledger)

<div class="ps-bar break-keep">
  <div class="ps-cell"><span class="tag-mini tag-mini-crimson">문제</span><span>실수를 채팅으로만 지적하거나 프롬프트 문장만 덧붙이면 다음 날 또 틀리고 문서만 비대해짐</span></div>
  <span class="ps-arrow">→</span>
  <div class="ps-cell"><span class="tag-mini tag-mini-pine">해결</span><span>실패 지문을 SQLite 원장에 누적하고 <code>code_or_check</code> 우선순위(79%)로 병렬 수리</span></div>
</div>

<div class="cli-block">
  <div class="cli-header">SQLite Failure Ledger · 실운영 33건 패턴 중 29건 수정 · 23건(79%) code_or_check</div>
  <pre class="cli-body"><span class="text-amber-300">$ failure-tracker record</span> --repo my-skills --ref skills/example/SKILL.md --kind skill_gap --title "Missing preflight check"
<span class="text-emerald-400">$ failure-tracker claim</span> --repo my-skills --ttl 30m --json     # improve-failures 병렬 워커용 30분 임대
<span class="text-emerald-400">$ failure-tracker resolve</span> 1 --fix-layer <span class="text-sky-300">code_or_check</span> --commit abc1234</pre>
</div>

<div class="grid grid-cols-12 gap-6 mt-3 items-start">
  <div class="col-span-6 rule-list text-xs">
    <div class="rule-item">
      <div class="font-semibold text-slate-900">수정 우선순위 강제 (<code>code_or_check</code> 79% vs <code>add_doc</code> 5건)</div>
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
      <div class="font-semibold text-slate-900">재발 시 자동 재개 &amp; 워치독 자동 기록</div>
      <div class="text-slate-600 mt-0.5"><code>workflow-watchdog</code>의 2연속 데몬 실패를 자동 등록하고, 2회 수리 실패(<code>failed_attempts &gt;= 2</code>) 시 사람에게 넘깁니다.</div>
    </div>
  </div>
  <div class="col-span-6 rule-list text-xs">
    <div class="rule-item">
      <div class="font-semibold text-slate-900">실패 지문 중복 제거 (<code>record-failure</code>)</div>
      <div class="text-slate-600 mt-0.5"><code>(target_repo, target_ref, failure_kind, key)</code>로 반복 실수를 한 패턴에 묶고 원시 증상 로그를 누적합니다.</div>
    </div>
    <div class="rule-item">
      <div class="font-semibold text-slate-900">레포별 병렬 수리 (<code>improve-failures</code>)</div>
      <div class="text-slate-600 mt-0.5"><code>claim --ttl 30m</code> SQLite 임대로 워커를 분리해 격리 워크트리에서 고치고 검증 커밋과 함께 <code>resolve</code>합니다.</div>
    </div>
  </div>
</div>

<!--
[14:40 - 15:35] 문제 → 해결: failure-tracker
에이전트가 도구를 쓰다 실수하면 보통 채팅에서 미안하다고 하고 다음 날 또 똑같이 틀립니다. 그렇다고 `CLAUDE.md` 문장만 계속 덧붙이면 프롬프트가 비대해질 뿐입니다.
해결책으로 `failure-tracker`에 모든 실패 지문을 쌓고, `improve-failures`가 레포별로 30분 임대를 잡아 격리 워크트리에서 병렬로 고칩니다.
지금까지 33건 패턴 중 29건이 수정됐고, 그중 23건(79%)을 문서 추가가 아니라 `code_or_check`로 코드 레벨에서 막았습니다. `workflow-watchdog`이 데몬 2연속 실패도 자동 등록하기 때문에 발견부터 수리까지 폐루프로 돕니다.
-->

---
layout: default
---

# 결과: 모든 문제를 CLI로 푼 뒤 — 이제는 `hcmd-check`만 봅니다

<p class="lead-line">5·6번의 문제들을 결정론적 CLI로 해결한 결과, 회사 업무 전체를 <code>my-cubrid-workflow</code> + <code>hcmd-auto</code>로 돌리고 있습니다.</p>

<div class="stat-strip mt-1 break-keep">
  <div class="stat-cell">
    <div class="stat-val text-teal-800">토큰 소모 ↓</div>
    <div class="stat-desc">0-토큰 프리필터(<code>busy_bg</code> 스킵 · 5분 쿨다운 · 해시 중복 제거)와 로컬 CLI 분리로 변경 없으면 LLM 호출 0회</div>
  </div>
  <div class="stat-cell">
    <div class="stat-val">결과 일관성 ↑</div>
    <div class="stat-desc">21/21 규칙(<code>my-cubrid-workflow</code>) · SQLite WAL · 79% <code>code_or_check</code>로 잔 버그와 비결정성 차단</div>
  </div>
  <div class="stat-cell">
    <div class="stat-val text-teal-800">수 시간마다 1회</div>
    <div class="stat-desc">에이전트를 지켜보는 대신 몇 시간에 한 번 <code>hcmd-check</code>로 내가 결정할 항목만 리포팅 수신</div>
  </div>
</div>

<div class="grid grid-cols-12 gap-5 mt-3.5 items-stretch break-keep">
  <div class="col-span-5 flex flex-col justify-between">
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">회사 업무 전체 자동화 (<code>my-cubrid-workflow</code> + <code>hcmd-auto</code>)</div>
        <div class="text-slate-600 mt-0.5"><code>systemd</code> 데몬이 10분마다 전 Space를 순찰해 테스트·로컬 수정·브랜치 동기화·PR 정리를 자동 진행합니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">결정론적 하드스톱 (Python 강제)</div>
        <div class="text-slate-600 mt-0.5">PR 머지(<code>gh pr merge</code>)와 워크스페이스 종료(<code>/close-gate</code>)는 코드로 차단해 반드시 사람 승인을 거칩니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">사람은 의사결정만 (<code>hcmd-check</code>)</div>
        <div class="text-slate-600 mt-0.5">몇 시간마다 <code>hcmd digest --since-last --compact</code>로 변경분 중 결정이 필요한 항목만 권장안과 함께 확인합니다.</div>
      </div>
    </div>
  </div>
  <div class="col-span-7 cli-block">
    <div class="cli-header">실제 하루 운영 루틴: hcmd-auto on (상시) → 수 시간마다 hcmd-check</div>
    <pre class="cli-body"><span class="text-emerald-400">$ hcmd-auto on --json</span>
# systemd 상시 감시 ON (0-토큰 프리필터 · 머지/종료 하드스톱)
<span class="block h-1.5"></span><span class="text-sky-400">$ hcmd-check</span>  <span class="text-slate-400"># 몇 시간에 한 번만 실행 (--since-last --compact)</span>
<span class="text-amber-300 font-bold">[사용자 결정 필요 · 2건]</span>
1. [CBRD-28099] CI Green · 리뷰 반영 완료 → 추천: PR 머지 승인
2. [CBRD-28142] 스펙 모호 (Option A vs B) → 추천: Option A 진행
<span class="block h-1.5"></span><span class="text-emerald-400 font-bold">[자동 처리 완료 · 사람 개입 0회]</span>
- CBRD-28115: 테스트 수정 · 커밋 · CI 재실행 완료
- CBRD-28120: 리뷰 반영 · 브랜치 동기화 완료 (활성 3 / 유휴 1)</pre>
  </div>
</div>

<!--
[15:35 - 16:55] 결과: my-cubrid-workflow + hcmd-auto, 그리고 hcmd-check
지금까지 보신 것처럼 5·6번의 문제들을 CLI와 데몬으로 빼고 나니 결과가 확실히 달라졌습니다.
첫째, 0-토큰 프리필터 덕분에 변경이 없으면 LLM을 부르지 않아 토큰 소모가 크게 줄었습니다.
둘째, 21개 규칙 SSOT와 SQLite WAL, `failure-tracker` 덕분에 잔 버그가 줄고 매번 일관적인 결과가 나옵니다.
그래서 지금은 회사 업무 전체를 `my-cubrid-workflow`와 `hcmd-auto` 모드로 상시 자동화해 돌리고 있습니다.
단, PR 머지나 워크스페이스 종료는 Python 코드로 하드스톱을 걸어두었고요. 저는 몇 시간에 한 번씩 `hcmd-check`만 실행해서 내가 직접 결정해야 할 항목만 추천안과 함께 리포팅받습니다.
-->

---
layout: default
---

# CUBRID를 안 써도 가져갈 자동화 CLI 설계 꿀팁 (1~4)

<p class="lead-line">AI 없이도 사람이 운영하고, 병렬·재부팅·구조 변경·반복 실패를 버티는 로컬 작업 OS 체크리스트</p>

<div class="grid grid-cols-12 gap-5 mt-1 items-stretch">
  <div class="col-span-7">
    <table class="editorial-table compact break-keep">
      <thead>
        <tr>
          <th class="w-[27%]">설계 꿀팁</th>
          <th>해결하는 문제와 실전 구현</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="font-semibold text-slate-900">1. <code>justfile</code> 제어면</td>
          <td><strong>공통 철학:</strong> 사람의 3초 탈출구이자, 특정 worktree에 새로 spawn된 <code>Space Lead</code>가 CLI의 <code>just status</code>만 보고 즉시 상황을 인지·실행하는 진입점. 데몬은 <code>just-daemonize</code>(<code>up</code>/<code>down</code>/<code>serve</code>/<code>logs</code>)로 통일합니다.</td>
        </tr>
        <tr>
          <td class="font-semibold text-slate-900">2. <code>SQLite WAL</code> 상태</td>
          <td><code>md + flock</code>은 다중 에이전트 동시 접근과 부분 갱신에 취약합니다. SQLite <strong>WAL 모드</strong>로 동시성·<code>lease</code>·<code>UNIQUE</code> 제약을 처리하고, 서버 재부팅 후에도 복구합니다.</td>
        </tr>
        <tr>
          <td class="font-semibold text-slate-900">3. SSOT + 에이전트</td>
          <td>도구가 5개 이상 늘면 조용히 깨집니다. 21개 규칙을 <code>my-cubrid-workflow</code>(<code>rules/*.md</code>)와 <code>sync-lock.toml</code>에 통합하고, 전담 에이전트 모순 검토와 <code>install-check</code>로 구버전 실행을 막습니다.</td>
        </tr>
        <tr>
          <td class="font-semibold text-slate-900">4. 실패 원장(ledger) &amp; 차단</td>
          <td>프롬프트만 늘리면 다음 날 또 틀립니다. 모든 실패를 <code>failure-tracker</code>에 기록하고 <code>improve-failures</code>로 수리하되 <code>code_or_check</code>로 원인을 코드 레벨에서 차단합니다.</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="col-span-5 flex flex-col justify-between gap-2.5">
    <div class="cli-block">
      <div class="cli-header">1·2) 공통 justfile 제어면 (사람·Space Lead 공용)</div>
      <pre class="cli-body"><span class="text-slate-400"># uv / Rust / Go 공통 · 사람·새 Space Lead 공용</span>
<span class="text-emerald-400">$ just install &amp;&amp; just doctor</span>
<span class="text-emerald-400">$ just status</span>           <span class="text-slate-400"># 1초 상황 인지·즉시 착수</span>
<span class="text-sky-400">$ just up &amp;&amp; just logs</span>  <span class="text-slate-400"># 데몬 기동·로그</span>
<span class="text-sky-400">$ just down / serve</span>     <span class="text-slate-400"># 중지 · 디버그</span></pre>
    </div>
    <div class="cli-block">
      <div class="cli-header">3·4) SSOT 드리프트 · 설치 검증 · 실패 차단</div>
      <pre class="cli-body"><span class="text-slate-400"># 21개 규칙 영향 범위 &amp; 설치본 해시 검증</span>
<span class="text-amber-300">$ just drift</span>            <span class="text-slate-400"># 21/21 SYNCED</span>
<span class="text-emerald-400">$ just install-check</span>    <span class="text-slate-400"># direct_url 검증</span>
<span class="block h-1.5"></span><span class="text-slate-400"># 실패 지문 기록 → 코드·체크로 재발 차단</span>
<span class="text-emerald-400">$ failure-tracker record</span> <span class="text-slate-400">... &amp;&amp;</span> <span class="text-emerald-400">resolve</span></pre>
    </div>
  </div>
</div>

<!--
[16:55 - 17:35] 자동화 CLI 설계 꿀팁 (1~4)
마지막으로 CUBRID를 쓰지 않으시더라도 내 환경에 바로 옮겨 쓸 수 있는 자동화 CLI 설계 꿀팁 여섯 가지를 두 장으로 나눠 정리하겠습니다.
먼저 앞의 네 가지는 운영 바닥입니다.
첫째, `justfile` 제어면은 모든 CLI에 깔린 공통 철학입니다. 토큰 한도가 다 찼거나 에이전트가 헛돌 때 사람이 3초 만에 개입하는 탈출구일 뿐 아니라, 특정 worktree에 새로 spawn된 Herdr Space Lead도 사용하는 CLI의 `just status` 출력만 보고 바로 상황을 인지해 작업을 실행할 수 있는 공통 진입점입니다. `just install`, `just status`, `--dry-run`을 열어두고, 데몬은 `just-daemonize`처럼 `up`, `down`, `serve`, `logs`로 통일합니다.
둘째, 상태는 마크다운에 `flock`을 거는 대신 SQLite WAL 모드로 저장해 동시성과 재부팅 복구를 확보합니다.
셋째, 도구가 늘어나면 단일 스펙 SSOT와 `sync-lock.toml`을 두고, 전담 에이전트 모순 검토와 `just install-check`로 구버전 바이너리 실행을 막습니다.
넷째, 모든 실패 내역을 `failure-tracker`에 기록하고, 프롬프트 문장만 늘리지 않고 `code_or_check`로 같은 실패가 두 번 나지 않게 막습니다.
-->

---
layout: default
---

# 자동화 CLI 실전 꿀팁 (5·6): 로컬 웹 모니터 &amp; PATH exec 래퍼

<p class="lead-line !mb-2">터미널 텍스트의 시야 한계와 쉘별 alias 관리를 로컬 웹 대시보드와 PATH exec 래퍼로 풉니다.</p>

<div class="grid grid-cols-12 gap-5 mt-1 items-stretch break-keep">
  <div class="col-span-5 flex flex-col justify-between gap-2">
    <div>
      <div class="text-sm font-bold text-slate-900 pb-1 border-b-2 border-teal-700">5. <code>localhost</code> 웹 상태 모니터링</div>
      <div class="rule-list text-xs mt-1">
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">터미널 텍스트의 한계 보완</strong>
          <div class="text-slate-600 mt-0.5">다중 에이전트, PR 대기열, CI 추이처럼 전체 흐름을 봐야 할 때는 텍스트 출력만으로 놓치기 쉽습니다.</div>
        </div>
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">CLI에 바로 붙는 로컬 대시보드</strong>
          <div class="text-slate-600 mt-0.5">별도 서버 인프라 없이 CLI에 <code>just serve</code>로 <code>localhost:&lt;port&gt;</code> 웹 UI를 붙여, AI 없이도 상태를 한눈에 모니터링합니다.</div>
        </div>
      </div>
    </div>
    <div class="cli-block">
      <div class="cli-header">5) SQLite WAL 읽기 전용 로컬 웹 대시보드</div>
      <pre class="cli-body !py-2"><span class="text-emerald-400">$ just serve</span>       <span class="text-slate-400"># http://localhost:8771/</span>
<span class="text-slate-400"># my-cubrid-prs · tc-health · work-tracker</span>
<span class="text-slate-400"># PR 큐·CI 추이·작업 원장(ledger) 브라우저 조회</span></pre>
    </div>
  </div>
  <div class="col-span-7 flex flex-col justify-between gap-2">
    <div>
      <div class="text-sm font-bold text-slate-900 pb-1 border-b-2 border-slate-900">6. <code>PATH</code> <code>exec</code> 래퍼: 직접 실행 투명성 + 세부 CLI 제어</div>
      <div class="rule-list text-xs mt-1">
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">직접 실행한 것과 동일한 투명성 (<code>exec</code>)</strong>
          <div class="text-slate-600 mt-0.5">서브쉘을 남기지 않고 프로세스를 교체해 <strong>PID · TTY · 시그널 · 입출력 · 종료 코드</strong>가 원본 바이너리를 직접 실행한 것처럼 그대로 전달됩니다.</div>
        </div>
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">세부 CLI 설정·정책의 투명한 주입</strong>
          <div class="text-slate-600 mt-0.5">사람이나 에이전트는 짧은 명령만 실행하고, 래퍼 안에서 기본 플래그(<code>--dangerously-skip-permissions</code>, <code>--settings</code>, <code>--profile</code>)와 환경 변수를 중앙 통제합니다.</div>
        </div>
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">완전한 Shell-Agnostic</strong>
          <div class="text-slate-600 mt-0.5"><code>.bashrc</code> · <code>.zshrc</code> · <code>config.nu</code>마다 alias를 따로 두지 않고 <code>~/.local/bin/</code> 파일 하나로 <code>bash</code> · <code>zsh</code> · <code>nushell</code> · 에이전트 서브쉘 · <code>justfile</code> 공용.</div>
        </div>
      </div>
    </div>
    <div class="cli-block">
      <div class="cli-header">6) ~/.local/bin/ exec 래퍼 예시 (chmod +x)</div>
      <pre class="cli-body !py-2"><span class="text-slate-400"># ~/.local/bin/ay (직접 실행처럼 동작 + 권한 프롬프트 설정 주입)</span>
<span class="text-slate-400">#!/bin/sh</span>
<span class="text-sky-400">exec</span> agy --dangerously-skip-permissions <span class="text-amber-300">"$@"</span>
<span class="block h-1"></span><span class="text-slate-400"># ~/.local/bin/hcmd-digest (bash · zsh · nushell · justfile 공용)</span>
<span class="text-slate-400">#!/bin/sh</span>
<span class="text-sky-400">exec</span> hcmd digest --since-last --compact <span class="text-amber-300">"$@"</span></pre>
    </div>
  </div>
</div>

<!--
[17:35 - 18:25] 실전 꿀팁 (5·6): localhost 웹 모니터 & PATH exec 래퍼
나머지 두 가지는 써보면 체감이 큰 실전 꿀팁입니다.
다섯째, CLI나 데몬에 `localhost:<port>` 로컬 모니터링 웹페이지를 붙이는 것입니다. 터미널 출력만으로는 다중 작업이나 PR 대기열 전체 흐름을 놓치기 쉬워서, `just serve` 한 줄로 SQLite WAL 상태를 브라우저에서 한눈에 볼 수 있게 둡니다.
여섯째, `PATH`에 `exec` 래퍼 스크립트를 두는 패턴입니다. `.bashrc`, `.zshrc`, `config.nu`마다 문법이 다른 alias를 관리할 필요가 없을 뿐 아니라, `exec`로 프로세스를 교체하기 때문에 사람이나 에이전트가 원본 바이너리를 직접 실행한 것처럼 PID, TTY, 시그널, 종료 코드가 그대로 전달되면서도, 뒤에서는 권한 플래그나 `--settings`, 환경 변수 같은 세부 CLI 설정을 한 곳에서 주입할 수 있습니다.
-->

---
layout: default
---

<div class="kicker">FAQ · Q&amp;A (1/2)</div>

# 자주 묻는 질문 (1/2)

<p class="lead-line mb-2">CLI-First 워크플로우를 공유할 때 자주 나오는 질문: 인터페이스와 언어 선택</p>

<div class="grid grid-cols-2 gap-5 mt-1 items-stretch break-keep">
  <div class="border border-slate-200 border-t-[2.5px] border-t-teal-700 rounded-md bg-white overflow-hidden flex flex-col justify-between">
    <div class="px-4 py-3">
      <div class="flex items-center justify-between gap-2">
        <span class="tag-plain tag-pine">Q1</span>
        <span class="font-mono text-[0.68rem] text-slate-500">Skill + CLI vs. MCP</span>
      </div>
      <div class="mt-2 text-[1rem] font-bold text-slate-900 leading-snug">왜 MCP 대신 CLI인가요?</div>
      <div class="mt-0.5 text-[0.74rem] font-semibold text-teal-800">결론: Skill + CLI 조합이 개발하고 운영하기 훨씬 편했습니다.</div>
      <div class="rule-list mt-2.5 text-[0.74rem]">
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">별도 서버 불필요</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">MCP 서버 프로세스를 띄우고 관리할 필요 없이 로컬 명령 하나로 바로 실행합니다.</div>
        </div>
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">사람·웹·자동화가 같은 도구 공유</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">에이전트 전용이 아니라 사람도 터미널에서 직접 쓰고, 모니터링 웹페이지 서빙·데몬·<code>justfile</code>에도 그대로 붙입니다.</div>
        </div>
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">빠른 개발과 디버깅</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">프로토콜 스키마를 맞추는 것보다 <code>Skill</code> 문서와 <code>--json</code> CLI로 나누는 편이 만들고 고치기 쉬웠습니다.</div>
        </div>
      </div>
    </div>
    <div class="px-4 py-2 border-t border-slate-200 bg-slate-50 text-[0.73rem] text-slate-600 leading-snug">
      <strong class="text-slate-900">예외:</strong> <code>shell</code> 접근이 없는 환경(웹 채팅·제한된 샌드박스 등)이라면 MCP를 고려하는 편이 맞습니다.
    </div>
  </div>
  <div class="border border-slate-200 border-t-[2.5px] border-t-slate-800 rounded-md bg-white overflow-hidden flex flex-col justify-between">
    <div class="px-4 py-3">
      <div class="flex items-center justify-between gap-2">
        <span class="tag-plain">Q2</span>
        <span class="font-mono text-[0.68rem] text-slate-500">uv Python → Go / Rust</span>
      </div>
      <div class="mt-2 text-[1rem] font-bold text-slate-900 leading-snug">CLI 언어는 뭘로 할까요?</div>
      <div class="mt-0.5 text-[0.74rem] font-semibold text-slate-700">결론: Does not matter. 편한 언어로 시작해 필요할 때 옮깁니다.</div>
      <div class="rule-list mt-2.5 text-[0.74rem]">
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">언어 자체는 상관없음</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">에이전트는 <code>--json</code> 출력과 종료 코드만 맞으면 구현 언어를 가리지 않습니다. <code>justfile</code> 계약 덕분에 교체도 쉽습니다.</div>
        </div>
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">기본 시작점은 <code>uv</code> Python</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">빠른 프로토타이핑, 텍스트·SQLite 처리, 모니터링 웹 서빙까지 주로 <code>uv</code> Python으로 먼저 만듭니다.</div>
        </div>
        <div class="rule-item !py-1.5">
          <strong class="text-slate-900">이후 Go / Rust로 전환</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">훅 실행 속도, 단일 바이너리 배포, 높은 동시성이 필요해지는 시점에 Go나 Rust로 넘어갑니다.</div>
        </div>
      </div>
    </div>
    <div class="px-4 py-2 border-t border-slate-200 bg-teal-50/60 text-[0.73rem] text-slate-600 leading-snug">
      <strong class="text-teal-900">의견 환영:</strong> CLI 언어 선택이나 배포에 더 좋은 생각·경험이 있으시면 Q&amp;A나 발표 후에 꼭 공유해 주세요.
    </div>
  </div>
</div>

<!--
[18:25 - 18:55] 자주 묻는 질문 (1/2)
마무리하고 질문을 받기 전에, 이 구조를 소개할 때 가장 자주 나오는 질문 네 가지 중 앞의 두 가지를 먼저 정리했습니다.
첫 번째는 "왜 MCP 대신 CLI인가요?"입니다. 별도 MCP 서버를 띄우고 관리할 필요가 없다는 점도 크고, 에이전트 전용이 아니라 사람도 터미널에서 직접 쓰고 모니터링 웹페이지를 서빙하는 등 활용 폭이 훨씬 넓습니다. 무엇보다 직접 만들어 보니 MCP보다 Skill과 CLI 조합이 개발하고 디버깅하기가 훨씬 편했습니다. 물론 웹 채팅이나 제한된 샌드박스처럼 shell 실행 자체가 없는 환경이라면 MCP를 고려해야 합니다.
두 번째는 "CLI 언어는 뭘로 할까요?"입니다. 사실 언어는 크게 상관없습니다. 저는 프로토타이핑과 웹 서빙까지 빠른 uv Python으로 주로 시작하고, 훅 지연 시간이나 단일 바이너리 배포가 필요해지면 Go나 Rust로 넘어갑니다. 이 부분에 더 좋은 의견이나 경험이 있으시면 꼭 공유해 주시면 감사하겠습니다.
-->

---
layout: default
---

<div class="kicker">FAQ · Q&amp;A (2/2)</div>

# 자주 묻는 질문 (2/2)

<p class="lead-line mb-2">도구 스택 선택에 대한 질문: 멀티 채널 알림 계층과 공통 명령 제어면</p>

<div class="flex flex-col gap-3.5 mt-1 break-keep">
  <div class="border border-slate-200 border-l-[3.5px] border-l-teal-700 rounded-md bg-white overflow-hidden grid grid-cols-12">
    <div class="col-span-4 bg-slate-50/70 border-r border-slate-200 px-4 py-3 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="tag-plain tag-pine">Q3</span>
          <span class="font-mono text-[0.66rem] text-slate-500">hermes-agent</span>
        </div>
        <div class="mt-1.5 text-[0.98rem] font-bold text-slate-900 leading-snug"><code>hermes</code>는 왜 썼나요?</div>
      </div>
      <div class="mt-1 text-[0.72rem] font-semibold text-teal-800 leading-snug">결론: 여러 메신저·웹 채널 연동을 직접 유지보수하지 않기 위해서입니다.</div>
    </div>
    <div class="col-span-8 flex flex-col justify-between">
      <div class="grid grid-cols-2 gap-3.5 px-4 py-2.5 text-[0.73rem]">
        <div>
          <strong class="text-slate-900">멀티 인터페이스를 쉽게 연결</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">Discord, Teams, Slack, 자체 웹 등 여러 채널을 봇 API마다 따로 뚫지 않고 하나의 관문으로 붙일 수 있습니다.</div>
        </div>
        <div>
          <strong class="text-slate-900">커뮤니티가 연동을 최신화</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">각 플랫폼 API·SDK 변경을 혼자 따라잡는 대신 커뮤니티가 인터페이스를 계속 업데이트해 주어 유지보수 부담이 줄어듭니다.</div>
        </div>
      </div>
      <div class="px-4 py-1.5 border-t border-slate-200 bg-slate-50 text-[0.71rem] text-slate-600 leading-snug">
        <strong class="text-slate-900">역할 분리:</strong> 채널 연동은 <code>hermes</code>에 맡기고, 중복 방지(<code>UNIQUE(dedupe_key)</code>)·재시도 차단·라우팅만 <code>hermes-notify</code>로 얇게 감쌌습니다.
      </div>
    </div>
  </div>
  <div class="border border-slate-200 border-l-[3.5px] border-l-slate-800 rounded-md bg-white overflow-hidden grid grid-cols-12">
    <div class="col-span-4 bg-slate-50/70 border-r border-slate-200 px-4 py-3 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="tag-plain">Q4</span>
          <span class="font-mono text-[0.66rem] text-slate-500">just vs. Make</span>
        </div>
        <div class="mt-1.5 text-[0.98rem] font-bold text-slate-900 leading-snug"><code>justfile</code>은 왜 썼나요?</div>
      </div>
      <div class="mt-1 text-[0.72rem] font-semibold text-slate-700 leading-snug">결론: Makefile 함정 없이 사람이 읽기·고르기 쉬운 명령 진입점이기 때문입니다.</div>
    </div>
    <div class="col-span-8 flex flex-col justify-between">
      <div class="grid grid-cols-2 gap-x-4 gap-y-2 px-4 py-2.5 text-[0.73rem]">
        <div>
          <strong class="text-slate-900"><code>.PHONY</code>가 기본값</strong>
          <div class="text-slate-600 mt-0.5 leading-snug"><code>Makefile</code>처럼 파일 타깃과 충돌하거나 매번 <code>.PHONY</code>를 선언할 필요 없이 모든 레시피가 기본 커맨드입니다.</div>
        </div>
        <div>
          <strong class="text-slate-900">편리한 문법</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">탭 들여쓰기 함정이나 쉘 이스케이프 고통 없이 변수, 인자, <code>set shell</code>, 레시피 그룹을 깔끔하게 씁니다.</div>
        </div>
        <div>
          <strong class="text-slate-900">직관적인 <code>just --choose</code></strong>
          <div class="text-slate-600 mt-0.5 leading-snug">명령 이름을 외우지 않아도 <code>fzf</code> 선택기로 프로젝트 레시피를 바로 골라 실행할 수 있습니다.</div>
        </div>
        <div>
          <strong class="text-slate-900">Human-friendly</strong>
          <div class="text-slate-600 mt-0.5 leading-snug">주석과 <code>just --list</code>가 읽기 쉬워 사람도 3초 만에 개입하고, 새로 뜬 에이전트도 바로 파악합니다.</div>
        </div>
      </div>
      <div class="px-4 py-1.5 border-t border-slate-200 bg-teal-50/60 text-[0.71rem] text-slate-600 leading-snug">
        <strong class="text-teal-900">실전 패턴:</strong> 기본 레시피를 <code>if [ -t 1 ]; then just --choose; else just --list; fi</code>로 두어 사람과 에이전트 모두 편하게 씁니다.
      </div>
    </div>
  </div>
</div>

<!--
[18:55 - 19:25] 자주 묻는 질문 (2/2)
다음은 도구 스택 선택에 대해 자주 나오는 두 가지 질문입니다.
세 번째는 "hermes는 왜 썼나요?"입니다. Discord, Teams, Slack, 자체 웹처럼 여러 채널을 직접 붙이려면 각 봇 API와 SDK 변화를 계속 따라가야 합니다. hermes를 쓰면 여러 인터페이스를 쉽게 연결할 수 있고, 커뮤니티가 연동을 계속 업데이트해 줍니다. 그래서 저는 채널 어댑터는 hermes에 맡기고, 중복 방지와 라우팅만 hermes-notify로 얇게 감쌌습니다.
네 번째는 "justfile은 왜 썼나요?"입니다. Makefile 대신 모든 레시피가 기본적으로 phony로 동작하고, 탭이나 이스케이프 문법 함정 없이 훨씬 편리합니다. 무엇보다 just --choose로 레시피를 바로 고를 수 있고, 출력이 human-friendly해서 사람도 3초 만에 개입하고 새로 뜬 에이전트도 즉시 파악할 수 있습니다.
-->

---
layout: center
---

<div class="max-w-4xl w-full mx-auto">

# 의의: `.vimrc`를 깎던 손으로, 에이전트 시대의 작업 OS를 깎습니다

<div class="border-l-4 border-teal-700 bg-teal-50/70 px-4 py-3 rounded-r mt-2.5 break-keep">
  <div class="text-[0.95rem] font-bold text-slate-900 leading-snug">결국 CLI로 할 수 있는 것: 개발자가 LLM 없이도 알고 보면 쉽게 할 수 있는 일에 토큰을 낭비하지 않는 것</div>
  <div class="text-xs text-slate-700 mt-1 leading-relaxed">결정론적으로 풀 수 있는 네 영역은 CLI·SQLite WAL·데몬으로 빼고, LLM과 사람은 설계 판단과 핵심 의사결정에만 집중합니다.</div>
</div>

<div class="grid grid-cols-2 gap-x-7 mt-3.5 text-xs break-keep">
  <div class="border-t border-slate-200 py-2.5">
    <div class="flex items-baseline justify-between gap-2">
      <strong class="text-slate-900 text-[0.82rem] shrink-0">1. 격리</strong>
      <span class="font-mono text-[0.65rem] text-teal-700 text-right">cubrid-worktree · cubrid-workenv · herdr + hcmd</span>
    </div>
    <div class="text-slate-600 mt-1 leading-snug">Git worktree, DB 포트·SHM, 터미널 세션과 빌드 로그를 코드로 분리해 충돌과 컨텍스트 오염을 막습니다.</div>
  </div>
  <div class="border-t border-slate-200 py-2.5">
    <div class="flex items-baseline justify-between gap-2">
      <strong class="text-slate-900 text-[0.82rem] shrink-0">2. 검증</strong>
      <span class="font-mono text-[0.65rem] text-teal-700 text-right">just drift · install-check · pr-final-merge-handoff · TLA+</span>
    </div>
    <div class="text-slate-600 mt-1 leading-snug">린트, 설치본 해시, SSOT 드리프트, 머지 전 게이트와 코드 직결 TLA+ 동시성 모델 체크를 결정론적으로 검사합니다.</div>
  </div>
  <div class="border-t border-b border-slate-200 py-2.5">
    <div class="flex items-baseline justify-between gap-2">
      <strong class="text-slate-900 text-[0.82rem] shrink-0">3. 중복 검사 / 제거</strong>
      <span class="font-mono text-[0.65rem] text-teal-700 text-right">cubrid-jira-dup · hermes-notify · failure-tracker</span>
    </div>
    <div class="text-slate-600 mt-1 leading-snug">JIRA 중복 이슈를 로컬 CPU RAG로 먼저 추리고, 알림 Outbox 중복 발송과 반복 실패 지문을 원장(ledger)에서 차단합니다.</div>
  </div>
  <div class="border-t border-b border-slate-200 py-2.5">
    <div class="flex items-baseline justify-between gap-2">
      <strong class="text-slate-900 text-[0.82rem] shrink-0">4. 현황 파악</strong>
      <span class="font-mono text-[0.65rem] text-teal-700 text-right">just status · hcmd-check · work-tracker · just serve</span>
    </div>
    <div class="text-slate-600 mt-1 leading-snug">0-토큰 프리필터, 1초 상태 진입점, SQLite 원장(ledger) 요약과 로컬 웹 대시보드로 사람이 바로 결정할 항목만 봅니다.</div>
  </div>
</div>

<p class="mt-4 text-sm text-slate-600 italic border-l-2 border-teal-700 pl-3.5">
  "What I cannot create, I do not understand." (Richard Feynman)
</p>

<div class="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between gap-4 font-mono text-xs text-slate-500">
  <span>Slides: <a href="https://vimkim.github.io/vimrc-2026-slides/" target="_blank" rel="noopener noreferrer" class="text-teal-700 underline underline-offset-2 hover:text-teal-900">https://vimkim.github.io/vimrc-2026-slides/</a></span>
  <span>github.com/vimkim &nbsp;|&nbsp; 감사합니다. 질문 받겠습니다.</span>
</div>

</div>

<!--
[19:25 - 20:00] 의의와 마무리
오늘 이야기를 한 줄로 묶어 마무리하겠습니다.
결국 CLI로 할 수 있는 것은, 개발자가 LLM 없이도 알고 보면 쉽게 할 수 있는 일들에 토큰을 낭비하지 않는 것입니다.
지금까지 보신 것처럼 격리, 검증, 중복 검사 및 제거, 현황 파악 같은 작업들은 LLM이 즉석에서 헤맬 필요 없이 CLI와 SQLite WAL, 데몬으로 결정론적으로 풀 수 있습니다.
이 네 가지를 CLI로 빼두고 나면, LLM과 사람은 설계 판단과 TLA+ 검증, 그리고 `hcmd-check`에서 올라오는 핵심 의사결정에만 집중할 수 있습니다.
10년 넘게 `.vimrc`를 내 손에 맞게 깎던 감각이, 이제는 에이전트 시대의 작업 OS를 깎는 가장 강력한 무기가 되었습니다.
들어주셔서 감사합니다. 질문 받겠습니다!
-->
