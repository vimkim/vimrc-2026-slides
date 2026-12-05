set shell := ["bash", "-euo", "pipefail", "-c"]

[private]
default:
    @if [ -t 1 ]; then just --choose; else just --list; fi

# Start White Editorial Slidev dev server on localhost, 192.168.4.2, and dev2
[group('serve')]
dev:
    @echo "▶ Slidev Dev Server — White Editorial (Ctrl+C to stop)"
    @echo "  - Localhost : http://localhost:3030/  (presenter: http://localhost:3030/presenter/)"
    @echo "  - dev2 LAN  : http://192.168.4.2:3030/  (presenter: http://192.168.4.2:3030/presenter/)"
    @echo "  - Hostname  : http://dev2:3030/         (presenter: http://dev2:3030/presenter/)"
    ./node_modules/.bin/slidev --remote --bind 0.0.0.0 --port 3030

# Start Dark Backup Slidev dev server on localhost, 192.168.4.2, and dev2 (port 3031)
[group('serve')]
dev-dark:
    @echo "▶ Slidev Dev Server — Dark Backup (Ctrl+C to stop)"
    @echo "  - Localhost : http://localhost:3031/  (presenter: http://localhost:3031/presenter/)"
    @echo "  - dev2 LAN  : http://192.168.4.2:3031/  (presenter: http://192.168.4.2:3031/presenter/)"
    @echo "  - Hostname  : http://dev2:3031/         (presenter: http://dev2:3031/presenter/)"
    ./node_modules/.bin/slidev slides-dark.md --remote --bind 0.0.0.0 --port 3031

# Preview built static SPA (dist/) on localhost & 192.168.4.2
[group('serve')]
preview:
    @if [ ! -d dist ]; then npm run build; fi
    @echo "▶ Slidev Static Preview (Ctrl+C to stop)"
    @echo "  - Localhost : http://localhost:4188/  (presenter: http://localhost:4188/presenter/)"
    @echo "  - dev2 LAN  : http://192.168.4.2:4188/  (presenter: http://192.168.4.2:4188/presenter/)"
    node scripts/serve_dist.mjs

# Build static Slidev SPA into dist/
[group('build')]
build:
    npm run build

# Export 29 slides to vimrc-2026-vimkim-slides.pdf via Playwright
[group('build')]
export-pdf:
    @if [ ! -d dist ]; then npm run build; fi
    node scripts/export_pdf.mjs

# Manually publish origin/main to GitHub Pages (workflow_dispatch)
[group('deploy')]
publish:
    bash scripts/publish_pages.sh

# Build and visually verify all 29 slides with headless Chromium
[group('verify')]
verify:
    npm run build
    node scripts/verify_slides.mjs

# Check readiness of drop-in screenshots and GIFs in public/media/
[group('verify')]
media-status:
    @python3 scripts/media_status.py

# Download Before-AI & Herdr screenshots from vimkim/README.md into public/media/
[group('assets')]
fetch-readme-shots:
    mkdir -p public/media
    curl -fsSL "https://github.com/user-attachments/assets/89eb7758-6d95-47ed-8091-48a2f5444961" -o public/media/before-neovim.png
    curl -fsSL "https://github.com/user-attachments/assets/7f0f06dc-3c3f-49fa-8365-9380e1991dc0" -o public/media/after-herdr.png
    just media-status

# Re-sync both light & dark SVG diagrams from vimkim & tool repos into public/assets/
[group('assets')]
sync-assets:
    mkdir -p public/assets
    cp /home/vimkim/temp/vimkim/assets/workflow-overview-light.svg \
       /home/vimkim/temp/vimkim/assets/intake-and-layers-light.svg \
       /home/vimkim/temp/vimkim/assets/herdr-hierarchy-light.svg \
       /home/vimkim/temp/vimkim/assets/pr-ci-hitl-loop-light.svg \
       /home/vimkim/temp/vimkim/assets/workflow-overview-dark.svg \
       /home/vimkim/temp/vimkim/assets/intake-and-layers-dark.svg \
       /home/vimkim/temp/vimkim/assets/herdr-hierarchy-dark.svg \
       /home/vimkim/temp/vimkim/assets/pr-ci-hitl-loop-dark.svg \
       /home/vimkim/temp/vimkim/profile-3d-contrib/profile-night-green.svg \
       public/assets/
    cp /home/vimkim/gh/cubrid-worktree/assets/readme/hero-light.svg public/assets/cubrid-worktree-light.svg
    cp /home/vimkim/gh/cubrid-workenv/assets/readme/worktrees.svg public/assets/cubrid-workenv-light.svg
    cp /home/vimkim/gh/work-tracker/assets/readme/hero-light.svg public/assets/work-tracker-light.svg
    cp /home/vimkim/gh/cubrid-jira-duplicate/assets/readme/workflow.svg public/assets/cubrid-jira-dup-light.svg
    cp /home/vimkim/gh/herdr-commander/assets/readme/hero-light.svg public/assets/herdr-commander-light.svg
    cp /home/vimkim/gh/hermes-notify/assets/readme/hero-light.svg public/assets/hermes-notify-light.svg
    cp /home/vimkim/gh/herdr-commander/assets/readme/hero-dark.svg public/assets/herdr-commander-dark.svg
    cp /home/vimkim/gh/work-tracker/assets/readme/hero-dark.svg public/assets/work-tracker-dark.svg
    cp /home/vimkim/gh/cubrid-worktree/assets/readme/hero-dark.svg public/assets/cubrid-worktree-dark.svg
    cp /home/vimkim/gh/hermes-notify/assets/readme/hero-dark.svg public/assets/hermes-notify-dark.svg
    @ls -lh public/assets/

# Rehearse Slide 16 live demo commands (non-destructive dry-run)
[group('demo')]
demo-herdr:
    @echo "=== 1. hcmd status --with-tracker ==="
    hcmd status --with-tracker || true
    @echo ""
    @echo "=== 2. cubrid-worktree create CBRD-28099 --dry-run ==="
    cubrid-worktree create CBRD-28099 --dry-run || true
    @echo ""
    @echo "=== 3. work-tracker brief ==="
    work-tracker brief || true

# View casual speaker script in terminal pager
[group('demo')]
script:
    less -R SPEAKER_SCRIPT.md

# Remove build, verification, and Slidev cache outputs
[group('clean')]
clean:
    rm -rf dist .verify .slidev

# Remove only Playwright verification screenshots
[group('clean')]
clean-verify:
    rm -rf .verify
