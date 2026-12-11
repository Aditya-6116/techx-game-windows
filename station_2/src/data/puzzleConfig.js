// ============================================================================
// HIDDEN-NUMBER PUZZLE CONFIGURATION
// ============================================================================
// Edit ONLY this CONFIG object to change any key number, decoy number,
// difficulty tag, or which placement location holds each number.
//
// Valid placement IDs (13 total, 1 per location):
//   1. 'recycle-bin-file'          — Deleted text file inside Recycle Bin
//   2. 'system-properties-general' — System Information > General tab
//   3. 'nested-notepad-file'       — Notepad file nested 3 folders deep in C:
//   4. 'dos-command'               — Command Prompt (`dir /a` -> `type memo.hid`)
//   5. 'display-appearance'        — Display Properties > Appearance tab scheme
//   6. 'minesweeper-dialog'        — Minesweeper (win or click smiley 5 times)
//   7. 'network-neighborhood'      — Share/computer name in Network (Z:)
//   8. 'taskbar-clock-tooltip'     — Taskbar clock hover tooltip (3+ seconds)
//   9. 'app-about-dialog'          — Notepad > Help > About Notepad dialog
//  10. 'file-properties'           — Right-click Properties on REPORT_NOV.TXT
//  11. 'fake-error-dialog'         — BUDGET_98.XLS error dialog > Details >>
//  12. 'start-accessories-item'    — Start > Programs > Accessories > Resource Meter
//  13. 'datetime-timezone'         — Date & Time > Time Zone tab note
// ============================================================================
export const CONFIG = {
  // 7 Key Numbers — each automatically renders with the "[SEQ]" tag (bold)
  keys: [
    { id: 'key-1', value: 49, placement: 'system-properties-general', difficulty: 'easy' },
    { id: 'key-2', value: 59, placement: 'dos-command', difficulty: 'hard' },
    { id: 'key-3', value: 77, placement: 'nested-notepad-file', difficulty: 'medium' },
    { id: 'key-4', value: 24, placement: 'recycle-bin-file', difficulty: 'easy' },
    { id: 'key-5', value: 87, placement: 'fake-error-dialog', difficulty: 'medium' },
    { id: 'key-6', value: 42, placement: 'app-about-dialog', difficulty: 'medium' },
    { id: 'key-7', value: 90, placement: 'minesweeper-dialog', difficulty: 'hard' },
  ],

  // 6 Decoy Numbers — rendered as ordinary system data with NO "[SEQ]" tag
  decoys: [
    { id: 'decoy-1', value: 13, placement: 'start-accessories-item', difficulty: 'hard' },
    { id: 'decoy-2', value: 66, placement: 'network-neighborhood', difficulty: 'easy' },
    { id: 'decoy-3', value: 31, placement: 'file-properties', difficulty: 'medium' },
    { id: 'decoy-4', value: 8,  placement: 'taskbar-clock-tooltip', difficulty: 'hard' },
    { id: 'decoy-5', value: 100, placement: 'datetime-timezone', difficulty: 'medium' },
    { id: 'decoy-6', value: 55, placement: 'display-appearance', difficulty: 'medium' },
  ],
};

// ============================================================================
// PLACEMENT DEFINITIONS & FORMATTERS (reads dynamically from CONFIG)
// ============================================================================
export const PLACEMENT_META = {
  'system-properties-general': {
    label: 'Start > Programs > System Information > General tab',
    formatKey: (val) => `Registration Tag: [SEQ] ${val}`,
    formatDecoy: (val) => `Batch Revision: ${val}`,
  },
  'recycle-bin-file': {
    label: 'Desktop > Recycle Bin > audit_recovery_98.txt',
    formatKey: (val) =>
      `SYSTEM RECOVERY LOG\n\nRecovered Sector Tag: [SEQ] ${val}\nOriginal Path: C:\\Lab\\Records\nStatus: Pending review`,
    formatDecoy: (val) =>
      `SYSTEM RECOVERY LOG\n\nRecovered Sector Count: ${val}\nOriginal Path: C:\\Lab\\Records\nStatus: Verified`,
  },
  'network-neighborhood': {
    label: 'Desktop > Network (Z:) > Share folder name',
    formatKey: (val) => `SRV-[SEQ]-${val}`,
    formatDecoy: (val) => `WS-BENCH-${val}`,
  },
  'nested-notepad-file': {
    label: 'C:\\Lab\\Old Reports\\Q4_Archive\\BENCH_CALIBRATION.TXT',
    formatKey: (val) =>
      `Bench Calibration Record\n\nReference Point [SEQ]: ${val} mV\nDivision: Applied Research\nOperator: D. Varma`,
    formatDecoy: (val) =>
      `Bench Calibration Record\n\nSample Batch Size: ${val} units\nDivision: Applied Research\nOperator: D. Varma`,
  },
  'display-appearance': {
    label: 'Display Properties > Appearance tab (Color Scheme)',
    formatKey: (val) => `Lab Slate [SEQ] ${val}`,
    formatDecoy: (val) => `Lab Slate (Rev ${val})`,
  },
  'app-about-dialog': {
    label: 'Notepad > Help > About Notepad',
    formatKey: (val) => `License Slot: [SEQ] ${val}`,
    formatDecoy: (val) => `Build Revision: ${val}`,
  },
  'file-properties': {
    label: 'C:\\Documents\\REPORT_NOV.TXT > Right-click Properties',
    formatKey: (val) => `Archive Index [SEQ] — ${val}`,
    formatDecoy: (val) => `Archive Batch ${val}`,
  },
  'fake-error-dialog': {
    label: 'C:\\Documents\\BUDGET_98.XLS > Error dialog > Details >>',
    formatKey: (val) => `Fault Module: XLSREAD.DLL\nFault Offset [SEQ]: ${val}\nException: 0x00F4`,
    formatDecoy: (val) => `Fault Module: XLSREAD.DLL\nStack Depth: ${val}\nException: 0x00F4`,
  },
  'datetime-timezone': {
    label: 'Control Panel > Date & Time > Time Zone tab',
    formatKey: (val) => `Note: Reference Offset [SEQ]: ${val} (automatic DST disabled)`,
    formatDecoy: (val) => `Note: Sync interval: ${val} minutes (automatic DST disabled)`,
  },
  'dos-command': {
    label: 'Command Prompt > dir /a > type memo.hid',
    formatKey: (val) => `HIDDEN SYSTEM MEMO\nRegister [SEQ]: ${val}\nStatus: Sealed`,
    formatDecoy: (val) => `HIDDEN SYSTEM MEMO\nActive Handles: ${val}\nStatus: Normal`,
  },
  'minesweeper-dialog': {
    label: 'Start > Programs > Games > Minesweeper (Win or 5x Smiley click)',
    formatKey: (val) => `Session Diagnostic Complete.\nVerified Code: [SEQ] ${val}`,
    formatDecoy: (val) => `Session Diagnostic Complete.\nBoard Checksum: ${val}`,
  },
  'taskbar-clock-tooltip': {
    label: 'Taskbar Clock > Hover 3+ seconds',
    formatKey: (val) => `Fri, Dec 4, 1998 — Slot [SEQ]: ${val}`,
    formatDecoy: (val) => `Fri, Dec 4, 1998 — Uptime: ${val} hrs`,
  },
  'start-accessories-item': {
    label: 'Start > Programs > Accessories > Resource Meter',
    formatKey: (val) => `Allocated Slot [SEQ]: ${val}`,
    formatDecoy: (val) => `Free System Resources: ${val}%`,
  },
};

export function getPlacementEntry(placementId) {
  const keyMatch = CONFIG.keys.find((k) => k.placement === placementId);
  if (keyMatch) {
    const meta = PLACEMENT_META[placementId];
    return {
      ...keyMatch,
      isKey: true,
      tag: '[SEQ]',
      formatted: meta ? meta.formatKey(keyMatch.value) : `[SEQ] ${keyMatch.value}`,
    };
  }
  const decoyMatch = CONFIG.decoys.find((d) => d.placement === placementId);
  if (decoyMatch) {
    const meta = PLACEMENT_META[placementId];
    return {
      ...decoyMatch,
      isKey: false,
      tag: null,
      formatted: meta ? meta.formatDecoy(decoyMatch.value) : `${decoyMatch.value}`,
    };
  }
  return null;
}
