# macOS Setup Guide

<p align="left">
  <img alt="macOS" src="https://img.shields.io/badge/macOS-12%2B-000000?logo=apple&logoColor=white" />
  <img alt="Apple Silicon" src="https://img.shields.io/badge/Apple%20Silicon-M1%E2%80%93M4-000000?logo=apple&logoColor=white" />
  <img alt="Homebrew" src="https://img.shields.io/badge/Homebrew-recommended-FBB040?logo=homebrew&logoColor=white" />
  <img alt="Node.js LTS" src="https://img.shields.io/badge/Node.js-LTS-339933?logo=node.js&logoColor=white" />
  <img alt="VS Code" src="https://img.shields.io/badge/VS%20Code-recommended-007ACC?logo=visualstudiocode&logoColor=white" />
</p>

A complete, copy-paste setup guide for running **ATS Friendly Resume Builder** on macOS —
covering both **Apple Silicon (M1 / M2 / M3 / M4)** and **Intel** Macs.

> 🍎 All terminal commands below work in the default **zsh** shell on modern macOS
> (Monterey 12 and later), and in **bash** as well.

---

## Table of Contents

- [Requirements](#requirements)
- [1. Install Homebrew](#1-install-homebrew)
- [2. Install Node.js LTS, npm, Git, and VS Code](#2-install-nodejs-lts-npm-git-and-vs-code)
- [3. Verify Your Installation](#3-verify-your-installation)
- [4. Clone the Repository](#4-clone-the-repository)
- [5. Install Dependencies](#5-install-dependencies)
- [6. Start the Application](#6-start-the-application)
- [7. Build the Production Version](#7-build-the-production-version)
- [Setup Verification Checklist](#setup-verification-checklist)
- [Apple Silicon (M1 / M2 / M3 / M4) Notes](#apple-silicon-m1--m2--m3--m4-notes)
- [Intel Mac Notes](#intel-mac-notes)
- [Troubleshooting](#troubleshooting)
  - [PATH Troubleshooting](#path-troubleshooting)
  - [Permission Fixes](#permission-fixes)
  - [npm Cache Fixes](#npm-cache-fixes)
  - [Port Conflicts](#port-conflicts)

---

## Requirements

| Tool | Recommended | Why |
| --- | --- | --- |
| **Homebrew** | Latest | The package manager used to install everything else |
| **Node.js** | 18.x or 20.x **LTS** | JavaScript runtime for the dev server and build |
| **npm** | 9.x or 10.x | Package manager (ships with Node.js) |
| **Git** | Latest | To clone the repository |
| **VS Code** | Latest | Recommended editor |
| **Browser** | Safari / Chrome / Edge / Firefox (latest) | To run the app |

---

## 1. Install Homebrew

[Homebrew](https://brew.sh) is the standard macOS package manager. Open **Terminal**
(`⌘ + Space` → type "Terminal") and run:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Follow the prompts (you'll be asked for your password and to install the Xcode Command Line
Tools if they aren't already present).

> ⚠️ **Important — finish the PATH step that Homebrew prints at the end.** The location differs
> by chip. See [Apple Silicon notes](#apple-silicon-m1--m2--m3--m4-notes) and
> [Intel notes](#intel-mac-notes) below, and [PATH Troubleshooting](#path-troubleshooting) if
> `brew` is "command not found".

Verify Homebrew:

```bash
brew --version
```

---

## 2. Install Node.js LTS, npm, Git, and VS Code

With Homebrew installed:

```bash
# Node.js LTS (includes npm)
brew install node

# Git
brew install git

# VS Code (cask)
brew install --cask visual-studio-code
```

> Prefer to manage multiple Node versions? Install **nvm** instead of `brew install node`:
>
> ```bash
> brew install nvm
> mkdir -p ~/.nvm
> # Add the following to ~/.zshrc, then restart Terminal:
> #   export NVM_DIR="$HOME/.nvm"
> #   [ -s "$(brew --prefix nvm)/nvm.sh" ] && \. "$(brew --prefix nvm)/nvm.sh"
> nvm install --lts
> nvm use --lts
> ```

---

## 3. Verify Your Installation

Open a **new** Terminal window and run:

```bash
node -v
npm -v
git --version
code -v
```

Each should print a version. If `node`/`npm` are not found, see
[PATH Troubleshooting](#path-troubleshooting). If `code` is not found, open VS Code →
**⌘ + Shift + P** → run **"Shell Command: Install 'code' command in PATH"**.

---

## 4. Clone the Repository

```bash
cd ~/Documents
git clone https://github.com/<your-username>/ats-resume-builder.git
cd ats-resume-builder
```

Open it in VS Code:

```bash
code .
```

> No Git? Download the project ZIP from GitHub, extract it, and `cd` into the extracted folder.

---

## 5. Install Dependencies

From inside the `ats-resume-builder` folder:

```bash
npm install
```

This downloads React, react-dom, react-scripts, and lucide-react into `node_modules`. Expect
1–3 minutes on a first run.

---

## 6. Start the Application

```bash
npm start
```

- The Create React App dev server starts and your default browser opens to
  **http://localhost:3000**.
- The page hot-reloads when you save files under `src/`.
- Press **Control + C** in the Terminal to stop the server.

If port 3000 is busy, see [Port Conflicts](#port-conflicts).

---

## 7. Build the Production Version

```bash
npm run build
```

This produces an optimized static bundle in the **`build/`** directory. Preview it locally:

```bash
npx serve -s build
```

Then open the URL printed in the Terminal.

---

## Setup Verification Checklist

- [ ] `brew --version` prints a version
- [ ] `node -v` prints a version ≥ 16 (18 or 20 LTS recommended)
- [ ] `npm -v` prints a version ≥ 8
- [ ] `git --version` prints a version
- [ ] `npm install` finished without errors and created `node_modules/`
- [ ] `npm start` opened the app at http://localhost:3000
- [ ] The three-panel layout (sidebar, editor, preview) renders
- [ ] Typing in the **Personal** tab updates the live preview
- [ ] The footer shows `💾 Saved …` a couple of seconds after editing
- [ ] `npm run build` finished and created a `build/` folder

---

## Apple Silicon (M1 / M2 / M3 / M4) Notes

On Apple Silicon Macs, Homebrew installs to **`/opt/homebrew`** (not `/usr/local`).

- **Finish Homebrew's PATH step.** After installing Homebrew, run the two lines it prints,
  which look like this:

  ```bash
  echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
  eval "$(/opt/homebrew/bin/brew shellenv)"
  ```

- **Node runs natively (arm64).** `brew install node` gives you a native Apple Silicon build —
  no Rosetta required. Verify with:

  ```bash
  node -p "process.arch"   # should print: arm64
  ```

- **Rosetta is generally not needed** for this project (it's pure JavaScript/React). If a
  rare native dependency ever requires it elsewhere, you can install Rosetta with:

  ```bash
  softwareupdate --install-rosetta --agree-to-license
  ```

- **Mixed-arch gotcha:** if you ever see `node-gyp`/architecture errors, you likely have a
  leftover Intel toolchain. Reinstall cleanly:

  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

---

## Intel Mac Notes

On Intel Macs, Homebrew installs to **`/usr/local`**.

- **PATH is usually already configured** because `/usr/local/bin` is on the default macOS
  `PATH`. If `brew` isn't found after install, add:

  ```bash
  echo 'eval "$(/usr/local/bin/brew shellenv)"' >> ~/.zprofile
  eval "$(/usr/local/bin/brew shellenv)"
  ```

- Everything else (`brew install node`, `npm install`, `npm start`, `npm run build`) is
  identical to Apple Silicon. Verify the architecture if curious:

  ```bash
  node -p "process.arch"   # should print: x64
  ```

---

## Troubleshooting

### PATH Troubleshooting

**Symptom:** `command not found: brew`, `node`, `npm`, or `code`.

1. Make sure you opened a **new** Terminal after installing.
2. Confirm Homebrew's environment is loaded for your shell:

   **Apple Silicon:**

   ```bash
   eval "$(/opt/homebrew/bin/brew shellenv)"
   ```

   **Intel:**

   ```bash
   eval "$(/usr/local/bin/brew shellenv)"
   ```

3. Persist it (so you don't have to re-run it each session). For **zsh** (the macOS default):

   ```bash
   # Apple Silicon
   echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
   # Intel
   echo 'eval "$(/usr/local/bin/brew shellenv)"' >> ~/.zprofile
   ```

4. Reload your shell config and verify:

   ```bash
   source ~/.zprofile
   which node && which npm && which brew
   ```

5. For VS Code's `code` command: open VS Code → **⌘ + Shift + P** →
   **"Shell Command: Install 'code' command in PATH"**.

---

### Permission Fixes

**Symptom:** `EACCES`, "permission denied", or errors trying to write into a global directory.

> ✅ **Best practice: never use `sudo npm install`.** It creates root-owned files that cause
> permission errors later. The fixes below avoid that.

**Fix A — re-take ownership of Homebrew's Node prefix (Apple Silicon):**

```bash
sudo chown -R $(whoami) /opt/homebrew/lib/node_modules
```

**Intel equivalent:**

```bash
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

**Fix B — fix ownership of npm's cache and config in your home directory:**

```bash
sudo chown -R $(whoami) ~/.npm
```

**Fix C — local project permission errors:** delete and reinstall (no `sudo`):

```bash
rm -rf node_modules package-lock.json
npm install
```

**Xcode Command Line Tools** (needed by some build steps and Git):

```bash
xcode-select --install
```

---

### npm Cache Fixes

**Symptom:** Corrupt downloads, `EINTEGRITY`, or inexplicable install failures.

```bash
# Clear the cache
npm cache clean --force

# Remove modules + lockfile, then reinstall
rm -rf node_modules package-lock.json
npm install

# Optionally verify cache health
npm cache verify
```

---

### Port Conflicts

**Symptom:** `Something is already running on port 3000.`

**Fix A — run on a different port (one-off):**

```bash
PORT=3001 npm start
```

**Fix B — find and stop whatever is using port 3000:**

```bash
# Show the process listening on port 3000
lsof -i :3000

# Kill it (replace <PID> with the PID column from above)
kill -9 <PID>
```

Or in one line:

```bash
kill -9 $(lsof -t -i:3000)
```

---

Once `npm start` opens the app at **http://localhost:3000** and the live preview updates as you
type, your macOS environment is ready. Happy job hunting! 🎯
