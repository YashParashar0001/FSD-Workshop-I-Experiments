#!/bin/bash
# Essential Git & GitHub Workflow Commands Used in FSD-Workshop-I-Experiments

# 1. Initialize repository and rename default branch to main
git init
git branch -M main

# 2. Link local repository to GitHub remote
git remote add origin https://github.com<username>/FSD-Workshop-I-Experiments.git

# 3. Check tracked/untracked files and verify .gitignore excludes .env and node_modules
git status

# 4. Stage, commit sequentially, and push to GitHub
git add .
git commit -m "Experiment 10: Version control and GitHub submission"
git push -u origin main

# 5. View sequential commit history
git log --oneline --graph
