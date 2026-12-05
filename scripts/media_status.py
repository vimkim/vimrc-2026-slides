from pathlib import Path

FILES = [
    ("before-neovim.png", "Slide 4  - Before AI (Neovim + LazyVim)"),
    ("after-herdr.png", "Slide 4  - After AI (Herdr Workspace)"),
    ("demo-herdr.gif", "Slide 17 - Live Demo / GIF #1 (hcmd + worktree + tracker)"),
    ("discord-alert.png", "Slide 19 - Discord Notification Card"),
    ("demo-tla.gif", "Slide 23 - Live Demo / GIF #2 (TLA+ check.py + /statechart)"),
]

media_dir = Path("public/media")
ready = 0
for name, desc in FILES:
    p = media_dir / name
    if p.exists() and p.stat().st_size > 0:
        kb = p.stat().st_size / 1024
        print(f"  [OK]   {name:<20} ({kb:6.1f} KB)  {desc}")
        ready += 1
    else:
        print(f"  [TODO] {name:<20} (missing)     {desc}")

print(f"\nMedia ready: {ready}/{len(FILES)}")
