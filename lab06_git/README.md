# CH6 · Git & GitHub – practice files

Slides: **CH6 – Software Collaboration Tool (Git and GitHub)**. There is no app to run in this chapter; these files help you practise the slide commands.

| File | Slide | What it is |
|------|-------|------------|
| `template.gitignore` | 26 | `.gitignore` for a Node.js + Express project – copy it to your repo as `.gitignore` |
| `README-template.md` | 47 | README for your group repo (members, stack, install guide) |
| `conflict-lab.sh` | 44–45 | Creates a small repo with a merge conflict in `views/partials/nav.ejs` |

## Try the commands (slides 20–25)

```bash
git config --global user.name "Your Name"
git config --global user.email "you@up.ac.th"
git config --global init.defaultBranch main

mkdir myshop && cd myshop && git init
echo "# MyShop" > README.md
git add README.md && git commit -m "Add README"
git switch -c feature/login        # branch
git log --oneline --graph --all
```

## Practise a conflict (slides 44–45)

```bash
cd lab06_git
bash conflict-lab.sh               # Windows: run it in Git Bash
cd conflict-demo && git status     # both modified: views/partials/nav.ejs
```

`conflict-demo/` is only for practice – it is ignored by this repository's `.gitignore`.

## Lab 9A (slide 51)

Lead creates a private repo `226297-sec<N>-group<NN>` with README + Node `.gitignore`, adds 4 teammates and wattanapong.su@outlook.com; everyone clones, makes a `docs/<your-name>` branch, edits README.md and opens a pull request.
