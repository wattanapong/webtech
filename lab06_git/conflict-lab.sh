#!/usr/bin/env bash
# CH6 slides 44–45 · practise a merge conflict on your own computer (Git Bash / macOS / Linux)
#   bash conflict-lab.sh        → creates ./conflict-demo with a conflict in views/partials/nav.ejs
set -e
rm -rf conflict-demo && mkdir conflict-demo && cd conflict-demo
git init -q -b main
mkdir -p views/partials
cat > views/partials/nav.ejs <<'NAV'
<nav class="flex gap-4">
  <a href="/items">Items</a>
</nav>
NAV
git add . && git commit -q -m "Add nav partial"

git switch -q -c feature/nav-rename
sed -i.bak 's/>Items</>Shop</' views/partials/nav.ejs && rm -f views/partials/nav.ejs.bak
git commit -q -am "Rename menu to Shop"

git switch -q main
sed -i.bak 's/>Items</>Products</' views/partials/nav.ejs && rm -f views/partials/nav.ejs.bak
git commit -q -am "Rename menu to Products"

git merge feature/nav-rename || true
echo
echo "== Conflict created. Now (slide 45):"
echo "   cd conflict-demo && git status"
echo "   edit views/partials/nav.ejs: keep the right line, delete <<<<<<< ======= >>>>>>>"
echo "   git add views/partials/nav.ejs && git commit"
