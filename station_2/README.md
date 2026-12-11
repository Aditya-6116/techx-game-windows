# Windows 95 Hidden-Number Puzzle Game (`station_2`)

An offline-ready Windows 95-style desktop UI modified into a hidden-number scavenger puzzle. Players explore apps, folders, system dialogs, and DOS commands to locate **7 key numbers** (each marked in **bold** with **`[SEQ]`**) while filtering out **6 plausible decoy numbers** (which never carry a `[SEQ]` tag).

---

## Running Locally (Offline in Chrome / Edge)

From `station_2/`:

```powershell
# Development server
npm run dev
# (In Windows PowerShell if script execution policy blocks npm.ps1, use npm.cmd)
npm.cmd run dev
```

Or build and serve the production bundle locally:

```powershell
npm.cmd run build
npm.cmd run preview
```

Open the local URL printed by Vite (default `http://localhost:5173` for `dev`, `http://localhost:4173` for `preview`) in Chrome or Edge. Works offline with both mouse and laptop touchpad (Minesweeper includes a `🚩` Flag Mode button in addition to right-click).

### Scripts
- `npm.cmd run dev` — Start Vite dev server
- `npm.cmd run build` — Build production bundle into `dist/`
- `npm.cmd run preview` — Preview the production build locally
- `npm.cmd run lint` — Run `oxlint`

---

## Customizing Numbers & Placements

All numbers and placement mappings live in the `CONFIG` object at the top of [`src/data/puzzleConfig.js`](src/data/puzzleConfig.js).

You can edit any `value`, `difficulty`, or swap `placement` IDs between `CONFIG.keys` and `CONFIG.decoys` without editing any other files—each location dynamically formats key numbers with bold **`[SEQ]`** and decoys as ordinary system data.

---

## All Hidden Number Locations

**Difficulty mix:** 3 Easy, 6 Medium, 4 Hard (13 total, spread across separate windows/areas).

### Key Numbers (7 — displayed in bold with `[SEQ]`)

| Number | Difficulty | Hidden Location | Exact Steps to Find | Displayed Text |
|---:|---|---|---|----|
| **49** | Easy | System Information (`General` tab) | Open **Start → Programs → System Information** (opens on `General` tab, under **Registered to**) | `Registration Tag: ` **`[SEQ] 49`** |
| **59** | Hard | Command Prompt (DOS) | Open **Command Prompt**, run `dir /a` (reveals `<HIDDEN> MEMO.HID`), then run `type memo.hid` | `Register ` **`[SEQ]: 59`** |
| **77** | Medium | 3-level nested Notepad file | Open **My Computer → C: → Lab → Old Reports → Q4_Archive → `BENCH_CALIBRATION.TXT`** | `Reference Point ` **`[SEQ]: 77`** ` mV` |
| **24** | Easy | Recycle Bin text file | Open **Recycle Bin** on Desktop → double-click **`audit_recovery_98.txt`** | `Recovered Sector Tag: ` **`[SEQ] 24`** |
| **87** | Medium | Fake Error Dialog details | Open **My Documents** → double-click **`BUDGET_98.XLS`** → click **`Details >>`** | `Fault Offset ` **`[SEQ]: 87`** |
| **42** | Medium | Notepad About dialog | Open **Notepad** → click **Help → About Notepad** | `License Slot: ` **`[SEQ] 42`** |
| **90** | Hard | Minesweeper dialog | Open **Start → Programs → Games → Minesweeper** → win a game OR click the smiley face **5 times** | `Verified Code: ` **`[SEQ] 90`** |

### Decoy Numbers (6 — ordinary system data, no `[SEQ]` tag)

| Number | Difficulty | Hidden Location | Exact Steps to Find | Displayed Text |
|---:|---|---|---|----|
| **66** | Easy | Network Neighborhood (`Z:`) | Open **Network** icon on Desktop (`Z:`) | Folder/share name `WS-BENCH-66` |
| **55** | Medium | Display Properties (`Appearance` tab) | Right-click Desktop → **Properties** (or **Control Panel → Display**) → switch to **Appearance** tab | Color scheme `Lab Slate (Rev 55)` |
| **31** | Medium | File right-click Properties | Open **My Documents** → right-click **`REPORT_NOV.TXT`** → click **Properties** | `Comment: Archive Batch 31` |
| **100** | Medium | Date & Time (`Time Zone` tab) | Open **Control Panel → Date & Time** (or double-click the taskbar clock) → switch to **Time Zone** tab | `Note: Sync interval: 100 minutes (automatic DST disabled)` |
| **8** | Hard | Taskbar Clock hover tooltip | Hover the mouse pointer over the bottom-right taskbar clock continuously for **3+ seconds** | `Fri, Dec 4, 1998 — Uptime: 8 hrs` |
| **13** | Hard | Obscure Accessories utility | Open **Start → Programs → Accessories → Resource Meter** | `Free System Resources: 13%` |
