## Branch Workflow

This repository uses two primary branches to keep production stable:

- **`main`** — Production-ready code. This branch is protected and direct pushes are disabled. Only repository maintainers merge changes into `main` after review.
- **`Dev`** — Active development branch. All collaborators push changes here (or merge feature branches into `Dev`).

### Contributing
1. Switch to `Dev` and pull the latest updates:
   ```bash
   git checkout Dev
   git pull origin Dev
