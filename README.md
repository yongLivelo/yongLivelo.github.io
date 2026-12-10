# yongLivelo.github.io

My portfolio, styled after my setup: Tokyo Night, a Neovim buffer per section, lualine and a tokyo-night-tmux status bar.

Live at https://yonglivelo.github.io

## Editing

Plain HTML, CSS and JS, no build step:

- `index.html`: all content (about, experience, projects, skills, honors, contact)
- `style.css`: Tokyo Night palette and layout
- `main.js`: statusline, active tmux window and keyboard shortcuts

Preview locally with `python3 -m http.server` and open http://localhost:8000.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`, which publishes the repo to GitHub Pages. It can also be re-run by hand from the Actions tab.

## Credits

JetBrains Mono, SIL Open Font License 1.1 (`fonts/OFL.txt`). Icons from Lucide (ISC) plus the GitHub mark. Colors from tokyonight.nvim.
