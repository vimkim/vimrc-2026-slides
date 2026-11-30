# Demo & Media Recording Checklist

이 파일은 발표 전에 준비할 **스크린샷 / GIF / 라이브 데모** 체크리스트입니다.
`public/media/` 폴더에 아래 파일명으로 넣으면 Slidev가 자동으로 인식하여 플레이스홀더를 대체합니다.

## 1. 미디어 파일 목록 (`public/media/`)

| 파일명 | 슬라이드 | 내용 | 확보/캡처 팁 |
| --- | :---: | --- | --- |
| `before-neovim.png` | 2 | AI 이전 Neovim + LazyVim 화면 | `/home/vimkim/temp/vimkim/README.md` 하단 *"Before AI: my previous terminal setup"* 링크 이미지 저장 가능 |
| `after-herdr.png` | 2 | 현재 Herdr 멀티 Space + 에이전트 화면 | `/home/vimkim/temp/vimkim/README.md` 중간 Herdr 스크린샷 저장 또는 최신 화면 캡처 |
| `demo-herdr.gif` | 14 | `hcmd status --with-tracker` → `cubrid-worktree` → `work-tracker brief` | `vhs` 또는 터미널 녹화 (`16:9`, 15~25초 루프) |
| `discord-alert.png` | 16 | `hermes-notify`가 보낸 Discord 알림 카드 | Actions URL이 포함된 실제 알림 카드 크롭 (민감 정보 마스킹 확인) |
| `demo-tla.gif` | 19 | `python3 check.py` 실행 + 반례 출력 + `/statechart` | TLA+ 실행 약 30초이므로 2~3배속 편집 또는 결과 구간 위주 녹화 추천 |

---

## 2. 라이브 데모 실행 큐 (GIF 대신 또는 병행 시)

### Demo #1 (Slide 14 · 약 60초)
```bash
# 1) 현재 Herdr Space + work-tracker 상태 한눈에 보기
hcmd status --with-tracker

# 2) (드라이런 권장) 티켓 기반 워크트리 & Space 생성 흐름 확인
cubrid-worktree create CBRD-28099 --dry-run

# 3) 현재 디렉터리 기준 결정론적 컨텍스트 브리프 확인
work-tracker brief
```

### Demo #2 (Slide 19 · 약 45~60초)
```bash
# 1) CUBRID OOS 체크아웃에서 코드-직결 TLA+ 모델 체커 실행
cd /home/vimkim/gh/cb/develop   # 또는 OOS 코드가 있는 워크트리
python3 ~/.agents/skills/cubrid-verify-vacuum-slot-undo/scripts/check.py

# 2) 가설적 설계 변경 테스트 (코드 수정 없이)
python3 ~/.agents/skills/cubrid-verify-vacuum-slot-undo/scripts/check.py --set fwd_release=after_sysop_end
```

---

## 3. 발표 당일 리모트/오프라인 안전 점검
- [ ] 사내 민감 정보(비공개 JIRA 내용, 내부 호스트명/토큰)가 스크린샷/터미널 출력에 노출되지 않았는지 확인
- [ ] 발표장 Wi-Fi 불안정 대비 `npm run build` 산출물(`dist/`) 또는 로컬 `npm run dev` 준비
- [ ] 발표자 노트(Presenter View) 사용 시 `http://localhost:3030/presenter` 확인
