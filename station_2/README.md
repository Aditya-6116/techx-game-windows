# Windows 95 Treasure-Hunt Puzzle (`station_2`)

An offline-ready Windows 95-style desktop UI configured as a treasure-hunt puzzle. Players explore File Explorer, Recycle Bin, and Notepad to locate the outbound packet log (**`transmit(2).log`**) while avoiding the expired decoy file (**`transmit.log`**) in the same folder.

---

## Running Locally (Offline in Chrome / Edge)

From `station_2/`:

```powershell
# Development server
npm.cmd run dev

# Or build and serve the production bundle locally
npm.cmd run build
npm.cmd run preview
```

*(Use `npm run ...` in bash/cmd, or `npm.cmd run ...` in Windows PowerShell if script execution policy blocks `npm.ps1`.)*

Open the local URL printed by Vite (default `http://localhost:5173` for `dev`, `http://localhost:4173` for `preview`) in Chrome or Edge. Works offline with mouse and laptop touchpad.

---

## Configuration (`src/data/puzzleConfig.js`)

All puzzle data lives in a single `CONFIG` object at the top of [`src/data/puzzleConfig.js`](src/data/puzzleConfig.js), including:
- Real transmission filename, folder path, header/status, and sequence
- Decoy filename, folder path, status header, and decoy sequence
- Both breadcrumbs (placement type `recycle-bin` or `filesystem`, filenames, folder paths, and clue text)

Editing `CONFIG` updates the virtual filesystem, File Explorer, and Recycle Bin automatically without editing any other files.

---

## Answer Key & All Hidden Locations

### 1. Real Transmission File (The Answer)
- **File:** `transmit(2).log`
- **Path:** `C:\Windows\System\RELAY\transmit(2).log` (normally visible in File Explorer)
- **Sequence:** `76 48 35 69 24 13 55 72 50 36`
- **How to reach:** Open **My Computer → C: → Windows → System → RELAY** and double-click **transmit(2).log**.
- **Exact content:**
  ```text
  ================================
  HQ RELAY - OUTBOUND PACKET
  STATUS: VERIFIED
  --------------------------------
  DATA: 76 48 35 69 24 13 55 72 50 36
  ================================
  ```

### 2. Decoy File (Fake — Do Not Use)
- **File:** `transmit.log`
- **Path:** `C:\Windows\System\RELAY\transmit.log` (in the same `RELAY` folder as `transmit(2).log`)
- **Decoy Sequence:** `41 82 19 63 54 27 88 33 71 15`
- **Exact content:**
  ```text
  STATUS: EXPIRED - DO NOT USE
  ================================
  HQ RELAY - OUTBOUND PACKET
  --------------------------------
  DATA: 41 82 19 63 54 27 88 33 71 15
  ================================
  ```

### 3. Breadcrumb Clues (2)
- **Breadcrumb 1 (Easy — Recycle Bin):**
  - **Location:** Desktop → **Recycle Bin** → `relay_transfer_note.txt`
  - **Clue text:** Mentions that outbound `RELAY` logs were moved off the desktop into a system folder and reminds players to verify packet status.
- **Breadcrumb 2 (Medium — Filesystem):**
  - **Location:** `C:\Lab\Records\SYS_MAINT.TXT` (Desktop → **Laboratory** → **Records** → `SYS_MAINT.TXT`)
  - **Clue text:** Notes that the Windows `SYSTEM` folder hosts the `RELAY` directory for outbound packet logs and to ignore expired packets.
