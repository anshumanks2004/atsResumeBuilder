# Windows Setup Guide

<p align="left">
  <img alt="Windows 10" src="https://img.shields.io/badge/Windows-10-0078D6?logo=windows&logoColor=white" />
  <img alt="Windows 11" src="https://img.shields.io/badge/Windows-11-0078D6?logo=windows11&logoColor=white" />
  <img alt="Node.js LTS" src="https://img.shields.io/badge/Node.js-LTS-339933?logo=node.js&logoColor=white" />
  <img alt="npm" src="https://img.shields.io/badge/npm-9%2B-CB3837?logo=npm&logoColor=white" />
  <img alt="VS Code" src="https://img.shields.io/badge/VS%20Code-recommended-007ACC?logo=visualstudiocode&logoColor=white" />
</p>

A complete, copy-paste setup guide for running **ATS Friendly Resume Builder** on
**Windows 10** and **Windows 11**. Commands are provided for both **PowerShell** and
**Command Prompt (CMD)**.

> 🪟 **Windows 10 & 11 compatibility:** Every command in this guide works identically on
> Windows 10 (version 1909+) and Windows 11. Where a step differs, it is called out
> explicitly.

---

## Table of Contents

- [Requirements](#requirements)
- [1. Install Node.js LTS, npm, and VS Code](#1-install-nodejs-lts-npm-and-vs-code)
- [2. Verify Your Installation](#2-verify-your-installation)
- [3. Clone the Repository](#3-clone-the-repository)
- [4. Install Dependencies](#4-install-dependencies)
- [5. Start the Development Server](#5-start-the-development-server)
- [6. Build the Production Version](#6-build-the-production-version)
- [Setup Verification Checklist](#setup-verification-checklist)
- [Common Windows Issues](#common-windows-issues)
  - [PowerShell Execution Policy](#powershell-execution-policy-issues)
  - [Port Conflicts](#port-conflicts)
  - [npm Cache Issues](#npm-cache-issues)
  - [Firewall Issues](#firewall-issues)
  - [PATH Issues](#path-issues)
  - [Long Path / Permission Issues](#long-path--permission-issues)
- [Windows 10 vs Windows 11 Notes](#windows-10-vs-windows-11-notes)

---

## Requirements

| Tool | Recommended | Why |
| --- | --- | --- |
| **Node.js** | 18.x or 20.x **LTS** | JavaScript runtime that powers the dev server and build |
| **npm** | 9.x or 10.x | Package manager (ships with Node.js) |
| **Git** | Latest | To clone the repository |
| **VS Code** | Latest | Recommended editor |
| **Browser** | Chrome / Edge / Firefox (latest) | To run the app |

---

## 1. Install Node.js LTS, npm, and VS Code

You have two options. **Option A (winget)** is fastest on Windows 10/11.

### Option A — winget (built into Windows 10 21H1+ and Windows 11)

**PowerShell** (run as Administrator):

```powershell
winget install OpenJS.NodeJS.LTS
winget install Git.Git
winget install Microsoft.VisualStudioCode
```

**CMD** (run as Administrator):

```cmd
winget install OpenJS.NodeJS.LTS
winget install Git.Git
winget install Microsoft.VisualStudioCode
```

> After installing, **close and reopen** your terminal so the updated `PATH` is loaded.

### Option B — Official installers

1. **Node.js LTS** — download the Windows Installer (`.msi`) from
   <https://nodejs.org/en/download> and run it. Keep the default options (this also installs
   npm and adds Node to your `PATH`).
2. **Git** — download from <https://git-scm.com/download/win> and run the installer (defaults
   are fine).
3. **VS Code** — download from <https://code.visualstudio.com/> and run the installer. On the
   "Select Additional Tasks" screen, tick **"Add to PATH"**.

---

## 2. Verify Your Installation

Open a **new** PowerShell or CMD window and run:

```powershell
node -v
npm -v
git --version
code -v
```

You should see version numbers for each (e.g. `v20.x.x`, `10.x.x`, `git version 2.x`, and the
VS Code version). If any command is "not recognized", see [PATH Issues](#path-issues).

---

## 3. Clone the Repository

**PowerShell:**

```powershell
cd $env:USERPROFILE\Documents
git clone https://github.com/<your-username>/ats-resume-builder.git
cd ats-resume-builder
```

**CMD:**

```cmd
cd %USERPROFILE%\Documents
git clone https://github.com/<your-username>/ats-resume-builder.git
cd ats-resume-builder
```

> No Git? You can also download the project as a ZIP from GitHub, extract it, and `cd` into
> the extracted folder.

Open the project in VS Code:

```powershell
code .
```

---

## 4. Install Dependencies

From inside the `ats-resume-builder` folder (works in both PowerShell and CMD):

```powershell
npm install
```

This downloads React, react-dom, react-scripts, and lucide-react into a `node_modules` folder.
Expect it to take 1–3 minutes on a first run.

---

## 5. Start the Development Server

```powershell
npm start
```

- The dev server starts and your default browser opens to **http://localhost:3000**.
- The page hot-reloads whenever you save a file under `src/`.
- To stop the server, press **Ctrl + C** in the terminal (confirm with **Y** if prompted).

If port 3000 is busy, see [Port Conflicts](#port-conflicts).

---

## 6. Build the Production Version

```powershell
npm run build
```

This creates an optimized static bundle in the **`build\`** folder. To preview it locally:

```powershell
npx serve -s build
```

Then open the URL printed in the terminal (typically **http://localhost:3000**).

---

## Setup Verification Checklist

Run through this list to confirm everything is working:

- [ ] `node -v` prints a version ≥ 16 (18 or 20 LTS recommended)
- [ ] `npm -v` prints a version ≥ 8
- [ ] `git --version` prints a version
- [ ] `npm install` completed with no errors and created a `node_modules` folder
- [ ] `npm start` opened the app at http://localhost:3000
- [ ] The three-panel layout (sidebar, editor, preview) renders
- [ ] Typing in the **Personal** tab updates the live preview on the right
- [ ] The footer shows `💾 Saved …` a couple of seconds after editing
- [ ] `npm run build` completed and created a `build\` folder

---

## Common Windows Issues

### PowerShell Execution Policy Issues

**Symptom:**

```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts
is disabled on this system.
```

**Cause:** PowerShell's default execution policy blocks the `npm.ps1` script wrapper.

**Fix (recommended)** — allow signed/local scripts for your user only (no admin needed):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Type **Y** to confirm, then reopen the terminal.

**Alternatives:**

```powershell
# Bypass for just the current PowerShell window:
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Or simply run npm from **CMD** instead of PowerShell, where execution policy does not apply:

```cmd
npm install
npm start
```

---

### Port Conflicts

**Symptom:** `Something is already running on port 3000.` or the app won't start on 3000.

**Fix A — run on a different port (one-off):**

**PowerShell:**

```powershell
$env:PORT=3001; npm start
```

**CMD:**

```cmd
set PORT=3001 && npm start
```

**Fix B — find and kill whatever is using port 3000:**

**PowerShell:**

```powershell
# Find the PID listening on port 3000
Get-NetTCPConnection -LocalPort 3000 | Select-Object -ExpandProperty OwningProcess
# Kill it (replace <PID> with the number from above)
Stop-Process -Id <PID> -Force
```

**CMD:**

```cmd
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

### npm Cache Issues

**Symptom:** Corrupted downloads, `EINTEGRITY`, or strange install failures.

**Fix:**

```powershell
# Clear the npm cache
npm cache clean --force

# Remove installed modules and the lockfile, then reinstall
rmdir /s /q node_modules        REM  (CMD)
del package-lock.json           REM  (CMD)
npm install
```

**PowerShell equivalents for the removal step:**

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

You can also verify the cache:

```powershell
npm cache verify
```

---

### Firewall Issues

**Symptom:** The first time you run `npm start`, **Windows Defender Firewall** pops up asking
to allow Node.js, or you can't reach the dev server from another device on your network.

**Fix:**

- In the firewall prompt, click **Allow access** (ticking at least **Private networks** is
  enough for local development).
- If you dismissed the prompt, re-allow Node manually:
  **Control Panel → System and Security → Windows Defender Firewall → Allow an app through
  firewall → Change settings → Allow another app… → Browse to**
  `C:\Program Files\nodejs\node.exe` → tick **Private**.

**To add a rule from the terminal (PowerShell, run as Administrator):**

```powershell
New-NetFirewallRule -DisplayName "Node.js Dev Server" -Direction Inbound `
  -Program "C:\Program Files\nodejs\node.exe" -Action Allow -Profile Private
```

> For local-only use (just `http://localhost:3000` on the same PC), no firewall change is
> needed.

---

### PATH Issues

**Symptom:** `'node' is not recognized as an internal or external command` (or the same for
`npm`/`git`/`code`).

**Fix:**

1. **Close and reopen** the terminal — installers update `PATH` only for new sessions.
2. Confirm Node's location is on `PATH`:

   **PowerShell:**

   ```powershell
   $env:Path -split ';' | Select-String 'nodejs'
   ```

   You should see `C:\Program Files\nodejs\`.
3. If it's missing, add it permanently for your user:

   ```powershell
   [Environment]::SetEnvironmentVariable(
     "Path",
     $env:Path + ";C:\Program Files\nodejs\",
     "User"
   )
   ```

   Then reopen the terminal.
4. For `code` (VS Code) not found: open VS Code → press **Ctrl+Shift+P** → run
   **"Shell Command: Install 'code' command in PATH"**.

---

### Long Path / Permission Issues

**Symptom:** `EPERM`, `EACCES`, "path too long", or "access denied" during `npm install`.

**Fixes:**

- **Avoid OneDrive-synced folders.** Cloning into `C:\Users\You\OneDrive\…` can cause file
  locks. Use a plain folder like `C:\Users\You\Documents\ats-resume-builder` or `C:\dev\`.
- **Close anything holding the files** (VS Code search, antivirus scans, Explorer windows)
  and retry.
- **Run the terminal as Administrator** if you hit `EPERM`.
- **Enable long paths** (Windows 10 1607+ / Windows 11), PowerShell as Administrator:

  ```powershell
  New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" `
    -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
  ```

  Then enable long paths in Git too:

  ```powershell
  git config --system core.longpaths true
  ```

---

## Windows 10 vs Windows 11 Notes

| Topic | Windows 10 | Windows 11 |
| --- | --- | --- |
| **winget** | Included on 21H1+ (or install "App Installer" from the Microsoft Store) | Built in |
| **Terminal** | PowerShell 5.1 + CMD by default; install **Windows Terminal** from the Store for tabs | **Windows Terminal** is the default |
| **Execution policy** | Same `Set-ExecutionPolicy` fix applies | Same fix applies |
| **Firewall prompts** | Identical Windows Defender Firewall flow | Identical flow |
| **Commands in this guide** | ✅ All work | ✅ All work |

> Recommended on either OS: use **Windows Terminal** with a **PowerShell** tab for the best
> experience, and keep your project outside of OneDrive-synced directories.

---

Once `npm start` opens the app at **http://localhost:3000** and the live preview updates as you
type, you're ready to build resumes. Happy job hunting! 🎯
