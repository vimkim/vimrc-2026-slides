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
      CUBRID 밖에서도 바로 써먹는 <code>justfile</code> · SQLite WAL · SSOT · 실패 원장과 TLA+ 설계 검증까지 정리합니다.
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
  직접 타이핑하는 시간은 줄고, <strong>diff 리뷰·140만 줄 LSP 추적·스펙 편집</strong>은 여전히 Neovim으로 빠르게 처리합니다. 그 <code>.vimrc</code> 감각을 <strong>작업 환경 OS 전체</strong>로 넓혔습니다.
</p>

<!--
[01:20 - 01:55] 작업 방식의 변화
왼쪽이 예전 제 화면입니다. LazyVim에 터미널 멀티플렉서를 띄워놓고 직접 코드를 치던 시절이죠.
오른쪽이 요즘 제 화면입니다. 왼쪽엔 티켓별로 열린 Herdr Space 목록이 있고, 오른쪽엔 에이전트 세션들이 붙어 있습니다.
물론 diff 리뷰나 140만 줄 C/C++ 코드 추적, TLA+ 스펙 직접 편집은 여전히 Neovim이 가장 빠릅니다. 다만 .vimrc를 깎던 감각을 에디터 밖 터미널과 워크스페이스 전체로 넓혀, 에이전트가 서로 발을 밟지 않게 격리하고 검증하는 일을 주로 합니다.
그렇다면 왜 굳이 이런 구조까지 짰을까요? 처음부터 모든 워크플로우를 LLM에 맡겼다가 겪은 문제부터 말씀드리겠습니다.
-->

---
layout: default
---

# 문제와 해결: 모든 워크플로우를 LLM에 맡겼다가 부딪힌 벽

<p class="lead-line">대 에이전트 시대, 자동화가 필요해 처음엔 LLM에 전부 맡겼지만 결국 결정론적 CLI로 방향을 틀었습니다.</p>

<div class="border-l-4 border-slate-900 bg-slate-50 px-4 py-2.5 rounded-r text-xs leading-relaxed break-keep">
  <strong class="text-slate-900">문제 (Problem):</strong>
  대 에이전트 시대, 이슈 분석·구현·리뷰·CI·머지까지 자동화가 필요했습니다. 처음에는 워크플로우 전체를 LLM 프롬프트와 에이전트에게 직접 맡겨보았지만, 실무에 오래 쓰기 어려웠습니다.
</div>

<div class="contrast-grid mt-3.5 break-keep">
  <div class="contrast-panel danger">
    <div class="contrast-head">
      <span>문제 원인: LLM에 전부 맡긴 초기 시도</span>
      <span class="tag-mini text-red-700 border-red-200 bg-red-50">실패 요인</span>
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">1. 잔 버그와 잦은 에러</div>
        <div class="text-slate-600 mt-0.5">브랜치명, 경로, 포트, 인자 조합을 매번 즉석에서 생성하다 보니 사소한 실패가 반복됩니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">2. 비결정적(Non-deterministic) 결과</div>
        <div class="text-slate-600 mt-0.5">같은 작업을 시켜도 매번 절차·순서·출력 형식이 달라져 신뢰하고 맡기기 어렵습니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">3. 과도한 토큰 소모</div>
        <div class="text-slate-600 mt-0.5">상태 조회, 로그 파싱, CI 폴링, 문맥 복구까지 LLM이 직접 처리하면서 컨텍스트와 비용이 폭주합니다.</div>
      </div>
    </div>
  </div>
  <div class="contrast-panel accent">
    <div class="contrast-head">
      <span>해결 방법: 자동화 가능한 모든 영역을 CLI로</span>
      <span class="tag-mini tag-mini-pine">CLI-First</span>
    </div>
    <div class="rule-list text-xs">
      <div class="rule-item">
        <div class="font-semibold text-slate-900">1. 반복 절차 → 결정론적 CLI</div>
        <div class="text-slate-600 mt-0.5">워크트리, 격리 환경, 중복 검색, 머지 게이트를 <code>--json</code>·<code>--dry-run</code> CLI로 고정해 잔 버그를 차단합니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">2. 상태·대기 → SQLite WAL &amp; 데몬</div>
        <div class="text-slate-600 mt-0.5">상태 저장과 CI·리뷰·이슈 순찰을 0-토큰 로컬 코드로 빼서 매번 같은 결과를 보장합니다.</div>
      </div>
      <div class="rule-item">
        <div class="font-semibold text-slate-900">3. LLM은 판단에만 집중</div>
        <div class="text-slate-600 mt-0.5">설계·코드 수정·리뷰 대응·의사결정 초안에만 토큰을 써서 소모량을 구조적으로 줄입니다.</div>
      </div>
    </div>
  </div>
</div>

<div class="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-xs break-keep">
  <span><strong class="text-teal-800">결과 요약:</strong> 토큰 소모↓ · 결과 일관성↑ → 회사 업무 전체를 <code>my-cubrid-workflow</code> + <code>hcmd-auto</code>로 돌리고, 수 시간마다 <code>hcmd-check</code>로 결정만 확인</span>
</div>

<!--
[01:55 - 02:55] 문제와 원인, 그리고 해결 방향
이 발표의 핵심 문제의식입니다.
대 에이전트 시대에 업무 자동화는 꼭 필요한데, 처음에는 모든 워크플로우를 LLM에 전부 맡기려는 시도를 했습니다.
그런데 막상 돌려보니 세 가지 원인 때문에 한계에 부딪혔습니다. 첫째, 경로나 옵션을 매번 즉석 생성하다 보니 잔 버그와 에러가 잦았고, 둘째, 같은 일을 시켜도 매번 결과가 달라지는 비결정성 문제가 있었습니다. 셋째, 상태 조회와 폴링까지 LLM이 하다 보니 토큰 소모가 너무 컸습니다.
그래서 해결책으로 방향을 완전히 틀었습니다. 자동화할 수 있는 모든 영역을 결정론적 CLI와 백그라운드 데몬으로 빼고, LLM은 판단에만 쓰도록 바꿨습니다.
그 결과 토큰 소모가 줄고 결과도 일관적으로 바뀌었고, 지금은 회사 업무 전체를 my-cubrid-workflow와 hcmd-auto로 돌리고 저는 몇 시간에 한 번씩 hcmd-check만 보며 결정이 필요한 항목만 리포팅받습니다.
-->

---
layout: default
---

# 140만 줄 DB 엔진에서 채팅 한 창으로 일하면 생기는 문제

<p class="lead-line">앞선 LLM 단독 자동화의 한계는 140만 줄 C/C++ DB 엔진(<code>CUBRID/cubrid</code>)에서 더 크게 터집니다.</p>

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
[02:55 - 03:35] 140만 줄 DB 엔진의 현실
제가 다루는 CUBRID `develop` 브랜치를 `tokei`로 재보면 순수 코드만 140만 5천 줄, C와 C++만 합쳐도 127만 줄이 넘습니다.
이런 코드베이스에서 채팅 창 하나 켜고 "이 버그 고쳐줘"라고 시키면 금방 벽에 막힙니다.
빌드 로그와 테스트 실패 로그가 컨텍스트를 다 잡아먹고, 브랜치 두 개를 동시에 띄우면 DB 포트와 SysV 공유 메모리 키가 충돌합니다. CI를 `sleep`으로 기다리면 토큰만 쓰고, 페이지 래치나 복구 버그는 단위 테스트로 재현하기도 까다롭습니다.
-->

---
layout: default
---

# CUBRID를 안 써도 가져갈 4가지 운영 노하우

<p class="lead-line">도구 목록보다 중요한 4가지 설계 원칙입니다. 뒤에서 구현을 보고 마지막에 체크리스트로 정리합니다.</p>

<div class="takeaway-grid mt-2">
  <div class="takeaway-cell">
    <div class="takeaway-head">
      <span class="takeaway-num">01</span>
      <span class="takeaway-title"><code>justfile</code>로 AI 없이도 사람이 직접 운영</span>
    </div>
    <ul class="takeaway-points">
      <li><code>just install</code>·<code>just status</code>·<code>just test</code>로 AI 없이 설치하고 현재 상태를 바로 확인합니다.</li>
      <li>데몬은 <code>just-daemonize</code> 스킬 패턴으로 <code>up</code> / <code>down</code> / <code>serve</code> / <code>logs</code>를 단일 제어면으로 통일합니다.</li>
    </ul>
  </div>
  <div class="takeaway-cell">
    <div class="takeaway-head">
      <span class="takeaway-num">02</span>
      <span class="takeaway-title">로컬 상태는 <code>md + flock</code> 대신 SQLite WAL</span>
    </div>
    <ul class="takeaway-points">
      <li>병렬 에이전트가 동시에 쓰고 읽을 때 <code>md</code> + <code>flock</code>의 잠금·부분 갱신 한계를 트랜잭션으로 해결합니다.</li>
      <li>서버가 갑자기 꺼졌다 켜져도 <strong>WAL 모드</strong>로 중요 상태를 깨짐 없이 자동 복구합니다.</li>
    </ul>
  </div>
  <div class="takeaway-cell">
    <div class="takeaway-head">
      <span class="takeaway-num">03</span>
      <span class="takeaway-title">단일 스펙 SSOT + Lock + 전담 에이전트 자문</span>
    </div>
    <ul class="takeaway-points">
      <li>21개 규칙과 CLI·데몬 의존관계를 <code>my-cubrid-workflow</code> 스펙과 <code>sync-lock.toml</code>에 통합 관리합니다.</li>
      <li>CLI 하나만 따로 고치지 않고 전담 에이전트에 모순을 검토받고, 과거 기록으로 주기적 개선을 묻습니다.</li>
    </ul>
  </div>
  <div class="takeaway-cell">
    <div class="takeaway-head">
      <span class="takeaway-num">04</span>
      <span class="takeaway-title">모든 실패를 기록하고 재발 자체를 차단</span>
    </div>
    <ul class="takeaway-points">
      <li>에이전트·도구 실수를 <code>failure-tracker</code> 원장에 누적해 같은 실수가 반복되지 않게 관리합니다.</li>
      <li>프롬프트 문장 덧대기보다 코드·사전 체크(<code>code_or_check</code>)로 원인을 구조적으로 제거합니다.</li>
    </ul>
  </div>
</div>

<div class="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
  <span>핵심 전제: <strong class="text-teal-800">판단은 LLM에게, 상태·격리·운영은 로컬 결정론 코드에게</strong></span>
  <span class="text-[0.72rem] text-slate-500">다음 장: 이 4원칙이 배치되는 5계층 지도</span>
</div>

<!--
[03:35 - 04:20] 초반 핵심 노하우 4가지
본론에 들어가기 전에, CUBRID나 C++을 다루지 않으시더라도 오늘 발표에서 바로 가져가실 수 있는 네 가지 운영 노하우를 먼저 짚겠습니다.
첫째, `justfile`로 에이전트뿐 아니라 사람도 직접 `install`하고 `status`를 찍어보며 운영할 수 있게 둡니다. 데몬이라면 `up`, `down`, `serve`까지 한 곳에 묶어둡니다.
둘째, 상태는 마크다운 파일에 `flock`을 거는 대신 SQLite WAL에 저장합니다. 여러 에이전트가 동시에 찔러도 안전하고, 서버가 꺼졌다 켜져도 복구됩니다.
셋째, 도구가 늘수록 CLI 하나만 따로 고치지 않고 `my-cubrid-workflow` 같은 단일 스펙 21개와 lock 파일에 의존관계를 두고, 전담 에이전트에게 모순 검토와 주기적 개선을 묻습니다.
넷째, 모든 실패 내역을 원장에 기록해서 같은 실패가 다시 나지 않게 코드와 체크로 막습니다.
뒤에서 실제 사례를 보고, 발표 마지막에 이 네 가지를 체크리스트로 다시 묶어드리겠습니다.
-->

---
layout: default
---

# 구조도 전에 먼저 보는 5계층 역할 분리

<p class="lead-line">어디에 LLM 토큰을 쓰고, 무엇을 데몬·SQLite·단순 CLI로 뺐는지 한눈에 나눈 지도</p>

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
      <code>TLA+ /statechart</code>
    </div>
    <div class="layer-role">유일하게 LLM을 쓰는 층. 설계 판단·코드 수정·리뷰 대응·반례 해석.</div>
  </div>
  <div class="layer-row">
    <div>
      <div class="layer-title">L3 · 백그라운드 데몬</div>
      <div class="layer-tags"><span class="tag-mini tag-mini-slate">systemd · 0토큰</span><span class="tag-mini">SQLite WAL</span></div>
    </div>
    <div class="layer-items">
      <code>hcmd-auto</code>
      <code>daily-briefing</code>
      <code>cubrid-pr-flow</code>
      <code>cubrid-ci-watch</code>
      <code>hermes-notify</code>
      <code>workflow-watchdog</code>
      <code>confirmed-issue-flow</code>
      <code>cubrid-review-flow</code>
      <code>cubrid-tcr-patrol</code>
    </div>
    <div class="layer-role">CI 대기·리뷰/이슈 순찰·헬스체크·중복 없는 Outbox 알림 상주 처리.</div>
  </div>
  <div class="layer-row">
    <div>
      <div class="layer-title">L4 · 로컬 상태 · 검색 CLI</div>
      <div class="layer-tags"><span class="tag-mini tag-mini-slate">SQLite WAL</span></div>
    </div>
    <div class="layer-items">
      <code>work-tracker</code>
      <code>failure-tracker</code>
      <code>cubrid-xref</code>
      <code>cubrid-jira-dup</code>
      <code>tc-chronicle / registry</code>
    </div>
    <div class="layer-role">영속 상태·동시성 제어·오프라인 후보 축소로 크래시 복구와 토큰 절약.</div>
  </div>
  <div class="layer-row">
    <div>
      <div class="layer-title">L5 · 단순 CLI · 격리 · 스펙</div>
      <div class="layer-tags"><span class="tag-mini">CLI-First (--json)</span></div>
    </div>
    <div class="layer-items">
      <code>hcmd / hcmd-check</code>
      <code>cubrid-worktree</code>
      <code>cubrid-workenv</code>
      <code>cubrid-ci</code>
      <code>pr-final-merge-handoff</code>
      <code>cubrid-jira</code>
      <code>my-cubrid-workflow</code>
    </div>
    <div class="layer-role">워크트리·포트 격리, 안전 머지·단발 조회, 21개 규칙 SSOT 드리프트 검증.</div>
  </div>
</div>

<div class="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
  <span>핵심 경계: <strong class="text-teal-800">LLM 토큰은 L2 한 층만 사용</strong> · L3–L5는 전부 로컬 결정론 코드 (MCP 대신 <code>--json</code>/<code>--dry-run</code> CLI)</span>
  <span class="text-[0.72rem] text-slate-500">다음 장: 이 5계층이 실제로 연결되는 흐름도</span>
</div>

<!--
[04:20 - 05:00] 5계층 지도
전체 연결 그림을 보기 전에, 도구들이 어떤 층으로 나뉘는지부터 먼저 짚고 넘어가겠습니다.
맨 위 L1은 팀이 함께 쓰는 Company JIRA, GitHub, Discord 같은 외부 시스템입니다.
그 아래 L2만 유일하게 LLM 토큰을 씁니다. Herdr 위에서 도는 에이전트들과 Skill, TLA+ 반례 해석처럼 실제 판단과 코드 수정이 필요한 곳입니다.
나머지 L3부터 L5는 전부 토큰을 안 쓰는 로컬 코드입니다. L3는 hcmd-auto 상시 감시와 CI 대기·알림, 이슈·리뷰·상태 순찰을 맡는 systemd 데몬들, L4는 `work-tracker`나 `cubrid-jira-dup`처럼 SQLite WAL로 상태를 기억하고 검색 후보를 좁히는 CLI, L5는 `hcmd`·`hcmd-check`, `cubrid-worktree`, `pr-final-merge-handoff`, 그리고 21개 규칙을 관리하는 `my-cubrid-workflow` 같은 단순 CLI와 Git 저장소입니다.
MCP 서버를 수십 개 올리는 대신 `--json`과 `--dry-run`을 지원하는 CLI로 만들어 사람과 에이전트가 같은 도구를 공유합니다.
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
[05:00 - 05:30] 핵심 원칙과 전체 흐름
방금 보신 5계층이 실제로 연결되어 돌아가는 전체 흐름도입니다.
판단과 오케스트레이션은 L2 LLM이 맡고, 상태 저장·포트 격리·검색·CI 대기는 L3–L5 로컬 CLI와 SQLite, 데몬이 처리합니다.
이제 이 구조를 크게 세 덩어리로 나눠서 하나씩 살펴보겠습니다.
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
[05:30 - 05:38] 1부 시작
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
[05:38 - 06:23] cubrid-worktree + cubrid-xref
에이전트에게 브랜치 관리를 그냥 맡기면 디렉터리 이름도 제멋대로고 서브모듈이 꼬입니다.
`cubrid-worktree`는 어느 경로에서 실행하든 `CBRD-xxxxx` 규칙으로 형제 워크트리를 만들고 Herdr Space도 하나 열어줍니다. 지울 때는 `/proc`를 검사해서 살아있는 DB 프로세스가 있으면 멈춥니다.
그리고 저는 도구를 MCP 서버가 아니라 `--json`과 `--dry-run`을 지원하는 일반 CLI로 만듭니다. 그래야 사람 터미널과 `justfile`, 데몬, 에이전트가 똑같은 도구를 쓰고 MCP 스키마로 컨텍스트를 낭비하지 않습니다.
`cubrid-xref`는 분리된 엔진 PR과 비공개 TC PR, JIRA 이슈를 로컬 SQLite에 24시간 캐시해 에이전트가 매번 API를 뒤지지 않게 합니다.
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
[06:23 - 07:13] cubrid-workenv vs Docker
"그냥 Docker 쓰면 되지 않나요?"라는 질문을 자주 받습니다.
웹 서비스는 컨테이너가 편하지만, 140만 줄 C++ DB 엔진은 다릅니다. 거대한 빌드 캐시와 vcpkg를 공유하기 번거롭고, `gdb`나 `perf`를 바로 붙이기도 까다롭습니다. 제 로컬 CLI들과 Herdr 소켓도 매번 마운트해야 하죠.
그래서 호스트 레벨에서 마스터/브로커 TCP 포트, SysV 공유 메모리 키, 소켓 경로를 워크트리마다 자동으로 나눠주고 작업이 끝나면 회수하는 `cubrid-workenv`를 만들었습니다. 덕분에 같은 `testdb` 이름으로도 두 브랜치를 한 호스트에서 동시에 띄워 `csql`과 JDBC로 검증할 수 있습니다.
-->

---
layout: default
---

# `work-tracker`: 내 손으로 고쳐 쓰는 SQLite WAL 작업 기억

<div class="svg-stage h-[205px] p-1.5 mt-1">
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
[07:13 - 08:03] work-tracker
에이전트를 쓰다 `/clear`나 `/compact`를 치면 작업 문맥이 끊기기 쉽습니다.
저는 Rust와 SQLite WAL로 `work-tracker`를 직접 짰습니다. 마크다운 파일에 `flock`을 거는 대신 SQLite WAL을 써서 여러 에이전트가 동시에 찔러도 깨지지 않고 서버가 재부팅돼도 복구됩니다.
`SessionStart` 훅이 새 세션이나 컴팩션 직후에 현재 `pwd`의 진행 상황과 최신 노트를 최대 9,000자 이내로 자동 주입합니다.
무엇보다 106일 동안 1,070건이 넘는 작업과 9,833개 이력을 여기에 쌓아둔 덕분에, 나중에 어떤 단계에서 병목이 생기는지 감이 아니라 숫자로 찾아낼 수 있었습니다.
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
[08:03 - 08:43] cubrid-jira-dup
새 버그 리포트를 올리기 전에 기존 JIRA와 중복되는지 찾는 것도 은근히 시간이 듭니다.
솔직히 최신 RAG 이론이나 임베딩 수식을 깊게 알고 짠 건 아닙니다. 그냥 SQLite 파일 하나에 BM25랑 작은 CPU 임베딩(`multilingual-e5-small`)을 넣고, DB 버그 특성상 콜 스택 상위 함수 2개에 가중치 4배를 줬습니다.
그런데 103개 정답 쌍으로 재보니 `recall@10`이 0.825가 나옵니다. 원리를 깊게 몰라도 로컬 CPU에서 0원으로 그냥 잘 됩니다. CLI가 후보 10개만 추려주면 에이전트는 그것만 읽고 중복 여부를 판단합니다.
-->

---
layout: section
---

<div class="font-mono text-sm font-semibold text-teal-700 mb-2">02</div>

# 계층 위임, 백그라운드 데몬, 운영 안전장치

<p class="text-base text-slate-600 mt-3 max-w-3xl mx-auto text-center">
  <code>herdr</code> + <code>hcmd</code> (<code>hcmd-auto</code> · <code>hcmd-check</code>), 직렬 리뷰·머지 게이트, <code>hermes-notify</code> ↔ Discord, 2-Tier HITL · <code>workflow-watchdog</code>
</p>

<!--
[08:43 - 08:50] 2부 시작
환경과 로컬 기억을 갖췄으니, 이제 2부에서는 여러 에이전트를 실제로 지휘하고 기다림을 데몬으로 넘기는 구조와, 실운영에서 발견한 병목을 어떻게 안전장치로 막았는지 보겠습니다.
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
        <div class="text-slate-600 mt-0.5">비동기 디스패치, <code>hcmd-auto</code> 상시 감시, <code>hcmd-check</code> 결정 요약 수확만 담당</div>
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
[08:50 - 09:40] Herdr 4-Tier 계층 위임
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
      <div class="cli-header">Demo Cue (Slide 17)</div>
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
[09:40 - 10:35] 데모 #1
`hcmd status --with-tracker`를 실행하면 현재 열려 있는 Herdr Space들과 그 디렉터리에 묶인 `work-tracker` 상태가 한눈에 나옵니다.
새 티켓이 들어오면 `cubrid-worktree create`로 브랜치와 Space를 만들고, 안에서 `work-tracker brief`로 직전 작업 내용을 바로 이어받습니다.
-->

---
layout: default
---

# 버그 수정부터 자가 리뷰·CI·안전 머지까지 닫힌 루프

<div class="svg-stage h-[290px] mt-1">
  <AssetImg src="/assets/pr-ci-hitl-loop-light.svg" alt="Closed-Loop PR CI HITL Delivery" />
</div>

<div class="grid grid-cols-3 gap-5 mt-3 pt-2.5 border-t border-slate-200 text-xs">
  <div>
    <div class="font-semibold text-slate-900">직렬 자가 리뷰 선행 게이트 + Option A</div>
    <div class="text-slate-600 mt-0.5">독립 리뷰(<code>cubrid-code-review</code>) + <code>@greptileai</code> + Option A 정리 통과 후 <code>/run all</code> CI 실행</div>
  </div>
  <div>
    <div class="font-semibold text-slate-900">CI 1회 재실행 &amp; 주간 패턴 순찰</div>
    <div class="text-slate-600 mt-0.5"><code>cubrid-ci</code> + <code>tc-chronicle</code>로 알려진 Flake 1회 재실행, <code>cubrid-tcr-patrol</code>이 미등록 반복 실패를 주간 보고</div>
  </div>
  <div>
    <div class="font-semibold text-teal-800">저널·스레드·린트 머지 게이트</div>
    <div class="text-slate-600 mt-0.5"><code>pr-final-merge-handoff</code>가 미해결 스레드·승인·squash 72열 린트를 검증한 뒤 원자적 저널로 TC → Engine 순 머지</div>
  </div>
</div>

<!--
[10:35 - 11:30] 닫힌 루프
코드 수정이 끝나 Draft PR을 올리면 `cubrid-pr-flow`가 직렬 게이트로 돕니다.
예전엔 리뷰와 CI를 동시에 돌렸지만, 리뷰 수정으로 커밋이 바뀌면 CI가 매번 취소됩니다. 그래서 독립 Herdr 리뷰와 `@greptileai` 리뷰, 그리고 사소한 지적을 한 번에 고치는 Option A 정리까지 통과한 뒤에야 CI를 실행합니다.
CI가 깨지면 이력 DB와 대조해 알려진 Flake는 1회만 다시 돌리고, 매주 `cubrid-tcr-patrol`이 미등록 반복 실패를 찾아줍니다. 마지막 머지도 `pr-final-merge-handoff`가 미해결 스레드와 커밋 메시지 린트를 확인한 뒤 저널을 남기며 안전하게 실행합니다.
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
[11:30 - 12:20] cubrid-ci-watch -> hermes <-> Discord
CUBRID CI가 한 번 돌면 수십 분이 걸립니다. 그걸 LLM이 기다리게 두면 토큰만 나갑니다.
그래서 기다림은 전부 `systemd --user` 데몬으로 뺐습니다. `cubrid-ci-watch`뿐 아니라 새 JIRA 이슈 감시(`confirmed-issue-flow`), 리뷰 대기열 순찰(`cubrid-review-flow`), 일일 헬스체크(`workflow-watchdog`)가 전부 `hermes-notify` 단일 SQLite Outbox로 이벤트를 보냅니다.
처음 켜는 워처는 `--seed-only`로 초기 알림 폭주를 막고, `UNIQUE(dedupe_key)` 제약 덕분에 실운영 84건이 중복 없이 Discord로 나갔습니다. 저는 Discord 카드를 보고 필요한 Space만 다시 깨웁니다.
-->

---
layout: default
---

# 1,070건 원장 감사가 바꾼 안전장치: 2-Tier HITL · Watchdog

<p class="lead-line">실운영 데이터를 감사해보니 병목은 LLM 성능이 아니라 불필요한 승인과 무한 루프에 있었습니다.</p>

<div class="stat-strip mt-1">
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

<div class="guardrail-grid mt-4">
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
[12:20 - 13:20] 원장 감사가 바꾼 3가지 안전장치
이번에 1,070건짜리 `work-tracker` 원장을 직접 감사해보고 세 가지를 뜯어고쳤습니다.
첫째, `blocked` 전이의 거의 40%인 240건이 머지·푸시 승인 대기였고, 그중 92.1%가 제 개인 문서나 도구 레포였습니다. 그래서 개인 레포는 검증 통과 시 자동 머지·정리하는 Tier 1으로 풀고, 팀 공유 `CUBRID/*`와 외부 API 쓰기만 HITL로 남겼습니다.
둘째, 리뷰어와 구현 에이전트가 스펙 모호성 때문에 끝없이 핑퐁치는 걸 막기 위해, 결함 수정은 무제한으로 두되 인프라 장애만 3회 상한을 두고, 스펙 판단이 필요하면 `needs-decision`으로 즉시 멈춰 Discord로 선택지를 보내게 바꿨습니다.
셋째, `workflow-watchdog`이 디스크, 고아 워크트리, 데몬 상태를 순찰하고, `uv tool install` 뒤 소스가 바뀐 채 구버전 바이너리가 도는 실수를 `install-check`로 실행 시점에 차단합니다.
-->

---
layout: section
---

<div class="font-mono text-sm font-semibold text-teal-700 mb-2">03</div>

# TLA+ 설계 검증, 실패 원장, 그리고 결과와 의의

<p class="text-base text-slate-600 mt-3 max-w-3xl mx-auto text-center">
  관련 버그 모델 체킹, <code>failure-tracker</code>, <code>my-cubrid-workflow</code> + <code>hcmd-auto</code> 운영 결과, 4가지 노하우 체크리스트
</p>

<!--
[13:20 - 13:28] 3부 시작
마지막 3부는 아키텍처 설계 결함을 잡는 TLA+ 검증, 실패 원장, 그리고 이 모든 CLI 자동화가 만들어낸 결과와 의의, 실전 체크리스트를 정리합니다.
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
[13:28 - 14:35] TLA+ 설계 검증 인사이트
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
      <code>--set</code>으로 수정 전 반례를 재현하고, 생성된 <code>MC.tla</code>를 <code>/statechart</code>로 풀어 읽습니다.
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
[14:35 - 15:30] 데모 #2 (TLA+)
화면에 보시는 것처럼 `--set fwd_release=before_oos_delete`로 수정 전 설계를 돌리면 단 318개 상태 만에 4단계 최단 반례가 나옵니다. 래치를 놓고, abort가 시작되는 찰나에, 다른 INSERT가 그 슬롯을 가져가고, 마지막에 복구 Undo가 충돌합니다.
반면 현재 `develop`의 `after_sysop_end` 형태는 5가지 속성 전부 6,062개 상태를 탐색하고 PASS합니다. 이 결과는 `/statechart` 스킬로 넘겨 난해한 TLA+ 로그를 바로 읽을 수 있는 상태 전이 설명으로 바꿉니다.
-->

---
layout: default
---

# `failure-tracker`: 실패 패턴을 원장에 쌓고 병렬로 고치기

<div class="cli-block mt-1">
  <div class="cli-header">SQLite Failure Ledger · 실운영 33건 패턴 중 29건 수정 · 23건(79%) code_or_check</div>
  <pre class="cli-body"><span class="text-amber-300">$ failure-tracker record</span> --repo my-skills --ref skills/example/SKILL.md --kind skill_gap --title "Missing preflight check"
<span class="text-emerald-400">$ failure-tracker claim</span> --repo my-skills --ttl 30m --json     # improve-failures 병렬 워커용 30분 임대
<span class="text-emerald-400">$ failure-tracker resolve</span> 1 --fix-layer <span class="text-sky-300">code_or_check</span> --commit abc1234</pre>
</div>

<div class="grid grid-cols-12 gap-6 mt-3.5 items-start">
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
[15:30 - 16:20] failure-tracker
에이전트가 도구를 쓰다 실수하면 보통 채팅에서 미안하다고 하고 다음 날 또 똑같이 틀립니다.
그래서 네 번째 노하우처럼 `failure-tracker`에 모든 실패 내역을 쌓아두고, `improve-failures`가 레포별로 30분 임대를 잡아서 격리 워크트리에서 병렬로 고칩니다.
실제로 지금까지 33건 패턴 중 29건이 수정됐고, 그중 23건(79%)을 `code_or_check`로 코드 레벨에서 막았습니다. 문서를 한 줄 덧붙인 건 5건뿐입니다. 게다가 `workflow-watchdog`이 데몬 2연속 실패를 자동으로 원장에 올리기 때문에 발견부터 수리까지 폐루프로 돌아갑니다.
-->

---
layout: default
---

# 결과: 토큰은 줄고 결과는 일관적, 이제는 `hcmd-check`만 봅니다

<p class="lead-line">자동화 가능한 전 영역을 CLI로 뺀 결과, 회사 업무 전체를 <code>my-cubrid-workflow</code> + <code>hcmd-auto</code>로 돌리고 있습니다.</p>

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
[16:20 - 17:35] 결과: my-cubrid-workflow + hcmd-auto, 그리고 hcmd-check
이렇게 자동화할 수 있는 영역을 전부 CLI와 데몬으로 빼고 나니 결과가 확실히 달라졌습니다.
첫째, 0-토큰 프리필터 덕분에 변경이 없으면 LLM을 아예 부르지 않아 토큰 소모가 크게 줄었습니다.
둘째, 21개 규칙 SSOT와 SQLite WAL, failure-tracker 덕분에 잔 버그가 줄고 매번 일관적인 결과가 나옵니다.
그래서 지금은 회사 업무 전체를 `my-cubrid-workflow`와 `hcmd-auto` 모드로 상시 자동화해 돌리고 있습니다.
단, PR 머지나 워크스페이스 종료는 Python 코드로 하드스톱을 걸어두었고요. 저는 몇 시간에 한 번씩 `hcmd-check`만 실행해서 내가 직접 결정해야 할 항목만 추천안과 함께 리포팅받습니다.
-->

---
layout: default
---

# 초반의 4가지 노하우, 내 환경에 바로 옮기는 실전 체크리스트

<p class="lead-line">AI 없이도 사람이 운영하고, 병렬·재부팅·구조 변경·반복 실패를 버티는 로컬 작업 OS 기준</p>

<div class="grid grid-cols-12 gap-5 mt-1 items-stretch">
  <div class="col-span-7">
    <table class="editorial-table compact">
      <thead>
        <tr>
          <th class="w-[27%]">노하우</th>
          <th>실전 구현과 효과</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="font-semibold text-slate-900">1. <code>justfile</code> 제어면</td>
          <td><code>just install</code>·<code>just status</code>·<code>just doctor</code>와 <code>--dry-run</code>/<code>--seed-only</code>로 AI 없이도 안전하게 제어합니다. 데몬은 <code>just-daemonize</code>(<code>up</code>/<code>down</code>/<code>serve</code>/<code>logs</code>)로 통일합니다.</td>
        </tr>
        <tr>
          <td class="font-semibold text-slate-900">2. <code>SQLite WAL</code> 상태</td>
          <td><code>md + flock</code>은 다중 에이전트 동시 접근과 부분 갱신에 취약합니다. SQLite <strong>WAL 모드</strong>로 동시성·<code>lease</code>·<code>UNIQUE</code> 제약을 자동 처리하고, 서버 재부팅 후에도 데이터를 복구합니다.</td>
        </tr>
        <tr>
          <td class="font-semibold text-slate-900">3. SSOT + 에이전트</td>
          <td>21개 규칙을 <code>my-cubrid-workflow</code>(<code>rules/*.md</code>)와 <code>sync-lock.toml</code>에 통합합니다. 전담 에이전트에 모순·영향 범위를 검토받고, <code>install-check</code>로 구버전 바이너리 실행을 막습니다.</td>
        </tr>
        <tr>
          <td class="font-semibold text-slate-900">4. 실패 원장 &amp; 차단</td>
          <td>모든 실패를 <code>failure-tracker</code>에 기록하고 <code>improve-failures</code>로 수리합니다. 프롬프트 문장 추가보다 <code>code_or_check</code>로 원인을 없애 같은 실수가 다시 나지 않게 막습니다.</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="col-span-5 flex flex-col justify-between gap-2.5">
    <div class="cli-block">
      <div class="cli-header">1·2) AI 없는 운영 &amp; 데몬 생명주기 (just-daemonize)</div>
      <pre class="cli-body"><span class="text-slate-400"># uv / Rust / Go 공통 · AI 없이 직접 실행</span>
<span class="text-emerald-400">$ just install &amp;&amp; just doctor</span>
<span class="text-emerald-400">$ just status</span>           <span class="text-slate-400"># 현 상태 조회</span>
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
[17:35 - 18:55] 초반 4가지 노하우 실전 체크리스트
초반에 꺼낸 네 가지 노하우를 실제 환경에 바로 옮길 수 있는 체크리스트로 묶어보겠습니다.
첫째, `justfile`입니다. `just install`과 `just status`, `--dry-run`과 `--seed-only` 플래그를 열어두면 에이전트 없이 사람도 안전하게 설치하고 상태를 확인할 수 있습니다. 데몬이라면 `just-daemonize` 패턴처럼 `up`, `down`, `serve`를 붙여 관리합니다.
둘째, 상태는 마크다운에 `flock`을 거는 대신 SQLite WAL 모드로 저장합니다. 여러 에이전트가 동시에 찔러도 동시성이 깨지지 않고, 서버가 꺼졌다 켜져도 WAL로 안전하게 복구됩니다.
셋째, 21개 규칙과 의존관계 SSOT를 `my-cubrid-workflow`와 `sync-lock.toml`에 둡니다. 바꿀 게 생기면 전담 에이전트에 모순을 먼저 검토받고, `just install-check`로 소스 변경 뒤 구버전 바이너리가 도는 실수까지 막습니다.
넷째, 모든 실패 내역을 `failure-tracker`에 기록하고, 프롬프트 문장만 늘리지 않고 코드와 사전 체크로 같은 실패가 두 번 발생하지 않게 막습니다.
-->

---
layout: center
---

<div class="max-w-3xl mx-auto">

# 의의: `.vimrc`를 깎던 손으로, 에이전트 시대의 작업 OS를 깎습니다

<p class="lead-line mt-1">문제(토큰·비결정성) → 해결(전 영역 CLI화) → 결과(<code>hcmd-auto</code> · <code>hcmd-check</code>)가 남긴 세 가지 의의</p>

<div class="rule-list mt-4 text-sm break-keep">
  <div class="rule-item">
    <strong class="text-slate-900">1. 에이전트 시대일수록 결정론적 CLI가 개발자의 진짜 무기입니다.</strong>
    <span class="text-slate-600"> LLM에 모든 절차를 맡기면 잔 버그·비결정성·토큰 폭주에 막힙니다. 자동화할 수 있는 것은 전부 CLI·SQLite WAL·데몬으로 빼고 LLM은 판단에만 쓰세요.</span>
  </div>
  <div class="rule-item">
    <strong class="text-slate-900">2. 개발자의 역할이 직접 입력·감시에서 설계와 의사결정으로 옮겨갑니다.</strong>
    <span class="text-slate-600"> <code>my-cubrid-workflow</code> + <code>hcmd-auto</code>가 실행과 대기를 맡고, 사람은 몇 시간마다 <code>hcmd-check</code>로 핵심 결정과 TLA+ 설계 검증에 집중할 수 있습니다.</span>
  </div>
  <div class="rule-item">
    <strong class="text-slate-900">3. 도구와 실패를 원장으로 묶으면 작업 OS가 스스로 단단해집니다.</strong>
    <span class="text-slate-600"> <code>justfile</code> 제어면, 단일 스펙 SSOT, <code>failure-tracker</code>로 같은 실수의 재발을 막으며 10년 차 <code>.vimrc</code> 감각을 에이전트 환경 전체로 넓혀 보세요.</span>
  </div>
</div>

<p class="mt-5 text-sm text-slate-600 italic border-l-2 border-teal-700 pl-3.5">
  "What I cannot create, I do not understand." (Richard Feynman)
</p>

<div class="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between gap-4 font-mono text-xs text-slate-500">
  <span>Slides: <a href="https://vimkim.github.io/vimrc-2026-slides/" target="_blank" rel="noopener noreferrer" class="text-teal-700 underline underline-offset-2 hover:text-teal-900">https://vimkim.github.io/vimrc-2026-slides/</a></span>
  <span>github.com/vimkim &nbsp;|&nbsp; 감사합니다. 질문 받겠습니다.</span>
</div>

</div>

<!--
[18:55 - 20:00] 의의와 마무리
오늘 이야기를 한 줄로 묶어 마무리하겠습니다.
대 에이전트 시대에 업무를 전부 LLM에 맡겨보며 겪은 잔 버그, 비결정성, 토큰 폭주는 결국 자동화할 수 있는 모든 것을 결정론적 CLI로 빼면서 풀렸습니다.
지금은 my-cubrid-workflow와 hcmd-auto가 회사 업무 루프를 돌리고, 저는 몇 시간에 한 번 hcmd-check로 결정할 일만 보고 TLA+ 설계 검증과 중요한 아키텍처 판단에 집중합니다.
10년 넘게 .vimrc를 내 손에 맞게 깎던 감각이, 이제는 에이전트 시대의 작업 OS를 깎는 가장 강력한 무기가 되었습니다.
들어주셔서 감사합니다. 질문 받겠습니다!
-->
