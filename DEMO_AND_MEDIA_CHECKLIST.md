# Demo & Media Recording Checklist

이 파일은 발표 전에 준비할 **스크린샷 / GIF / 라이브 데모** 체크리스트입니다.
`public/media/` 폴더의 5개 파일이 모두 채워졌으며 `just media-status`에서 `5/5`로 확인됩니다.

## 1. 미디어 파일 목록 (`public/media/`)

| 파일명 | 슬라이드 | 내용 | 확보/생성 상태 |
| --- | :---: | --- | --- |
| `before-neovim.png` | 3 | AI 이전 Neovim + LazyVim 화면 | 준비 완료 (`just fetch-readme-shots`) |
| `after-herdr.png` | 3 | 현재 Herdr 멀티 Space + 에이전트 화면 | 준비 완료 (`just fetch-readme-shots`) |
| `demo-herdr.gif` | 15 | `hcmd status --with-tracker` → `cubrid-worktree` → `work-tracker brief` | 준비 완료 (`agg` 렌더링, 민감 정보 제거) |
| `discord-alert.png` | 17 | `hermes-notify`가 보낸 Discord 알림 카드 | 준비 완료 (`notify.sqlite3` 실발송 공개 PR 카드 기반 렌더링; 실제 앱 캡처로 교체 가능) |
| `demo-tla.gif` | 21 | `check.py --set fwd_release=before_oos_delete` 반례 + `develop` 5종 PASS | 준비 완료 (`agg` 렌더링, 실제 `check.py` 출력 기반) |

---

## 2. 라이브 데모 실행 큐 (GIF 대신 또는 병행 시)

### Demo #1 (Slide 15 · 약 60초)
```bash
# 1) 현재 Herdr Space + work-tracker 상태 한눈에 보기
hcmd status --with-tracker

# 2) (드라이런 권장) 티켓 기반 워크트리 & Space 생성 흐름 확인
cubrid-worktree create CBRD-28099 --dry-run

# 3) 현재 디렉터리 기준 결정론적 컨텍스트 브리프 확인
work-tracker brief
```

### Demo #2 (Slide 21 · 약 45~60초)
```bash
# 1) 수정 전 설계 가설 재현: forward latch 조기 해제 시 4단계 최단 반례 발생 (318 states)
cd /home/vimkim/gh/cb/develop
python3 ~/.agents/skills/cubrid-verify-vacuum-slot-undo/scripts/check.py --set fwd_release=before_oos_delete

# 2) 현재 develop 코드 검증: after_sysop_end 형태에서 5개 속성 전부 PASS (6,062 states)
python3 ~/.agents/skills/cubrid-verify-vacuum-slot-undo/scripts/check.py
```

---

## 3. 발표 당일 리모트/오프라인 안전 점검
- [x] 사내 민감 정보(비공개 JIRA 내용, 내부 호스트명/토큰)가 스크린샷/터미널 출력에 노출되지 않았는지 확인
- [ ] 발표장 Wi-Fi 불안정 대비 `npm run build` 산출물(`dist/`) 또는 로컬 `npm run dev` 준비
- [ ] 발표자 노트(Presenter View) 사용 시 `http://localhost:3030/presenter` 확인
