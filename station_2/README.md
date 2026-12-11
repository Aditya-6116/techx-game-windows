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
- **Path:** Desktop (`transmit(2).log`) and `C:\Users\Varma\Desktop\transmit(2).log`
- **Raw Sequence:** `163 24 46 178 15 136 122 70 204 88 31 169 147 172`
- **Target Word:** **`INSPIRATION`**
- **How to reach:** Double-click **`transmit(2).log`** directly on the Desktop.
- **Exact content:**
  ```text
  ================================
  HQ RELAY - OUTBOUND PACKET
  STATUS: VERIFIED
  --------------------------------
  DATA: 163 24 46 178 15 136 122 70 204 88 31 169 147 172
  ================================
  ```

#### Decoding Verification (`INSPIRATION`)
- **Stage 1 (Remove multiples of 8):** Cross out `24`, `88`, `136`.
- **Stage 2 (Sort ascending):** `15, 31, 46, 70, 122, 147, 163, 169, 172, 178, 204`
- **Stages 3–5:**

| k | N(k) | A(k) | G(k) | 5(N−A)+G | mod 26 | L = +1 | Letter |
|---:|---:|---:|---:|---:|---:|---:|:---:|
| 1 | 15 | 5 | 3 | 53 | 1 | 2 | **I** |
| 2 | 31 | 8 | 6 | 121 | 17 | 18 | **N** |
| 3 | 46 | 11 | 12 | 187 | 5 | 6 | **S** |
| 4 | 70 | 14 | 24 | 304 | 18 | 19 | **P** |
| 5 | 122 | 17 | 48 | 573 | 1 | 2 | **I** |
| 6 | 147 | 20 | 96 | 731 | 3 | 4 | **R** |
| 7 | 163 | 23 | 192 | 892 | 8 | 9 | **A** |
| 8 | 169 | 26 | 384 | 1099 | 7 | 8 | **T** |
| 9 | 172 | 29 | 768 | 1483 | 1 | 2 | **I** |
| 10 | 178 | 32 | 1536 | 2266 | 4 | 5 | **O** |
| 11 | 204 | 35 | 3072 | 3917 | 17 | 18 | **N** |

### 2. Decoy File (Fake — Do Not Use)
- **File:** `transmit.log`
- **Path:** Desktop (`transmit.log`) and `C:\Users\Varma\Desktop\transmit.log`
- **Decoy Sequence:** `141 32 54 185 19 112 109 63 197 64 41 153 139 175`
- **Exact content:**
  ```text
  STATUS: EXPIRED - DO NOT USE
  ================================
  HQ RELAY - OUTBOUND PACKET
  --------------------------------
  DATA: 141 32 54 185 19 112 109 63 197 64 41 153 139 175
  ================================
  ```

### 3. Breadcrumb Clues (2)
- **Breadcrumb 1 (Easy — Recycle Bin):**
  - **Location:** Desktop → **Recycle Bin** → `relay_transfer_note.txt`
  - **Clue text:** Mentions that outbound relay logs were restored to the Desktop and reminds players to verify packet status.
- **Breadcrumb 2 (Medium — Filesystem):**
  - **Location:** `C:\Lab\Records\SYS_MAINT.TXT` (Desktop → **Laboratory** → **Records** → `SYS_MAINT.TXT`)
  - **Clue text:** Notes to check the outbound transmit logs on the Desktop and ignore any expired packets.
