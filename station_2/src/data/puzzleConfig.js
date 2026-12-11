// ============================================================================
// TREASURE-HUNT PUZZLE CONFIGURATION
// ============================================================================
// Edit ONLY this CONFIG object to change the real sequence, decoy sequence,
// file names, folder paths, breadcrumb texts, or where each item is placed.
//
// Notes:
// - Folder paths use forward slashes, e.g. 'C:/Windows/System/RELAY'
// - locationType for breadcrumbs:
//     'recycle-bin' -> appears inside the Recycle Bin window
//     'filesystem'  -> mounted at folderPath/fileName in the virtual filesystem
// ============================================================================
export const CONFIG = {
  realFile: {
    id: 'real-transmit',
    label: 'Transmission File',
    fileName: 'transmit(2).log',
    folderPath: 'C:/Users/Varma/Desktop',
    hiddenFolder: false,
    hiddenFile: false,
    headerTitle: 'HQ RELAY - OUTBOUND PACKET',
    statusLine: 'STATUS: VERIFIED',
    sequence: '163 24 46 178 15 136 122 70 204 88 31 169 147 172',
    size: '0.2 KB',
    created: '12/04/1998',
    modified: '12/04/1998',
  },

  decoyFile: {
    id: 'decoy-old-packet',
    label: 'Decoy File',
    fileName: 'transmit.log',
    folderPath: 'C:/Users/Varma/Desktop',
    hiddenFolder: false,
    hiddenFile: false,
    headerTitle: 'HQ RELAY - OUTBOUND PACKET',
    statusLine: 'STATUS: EXPIRED - DO NOT USE',
    sequence: '141 32 54 185 19 112 109 63 197 64 41 153 139 175',
    size: '0.2 KB',
    created: '11/19/1998',
    modified: '11/19/1998',
  },

  breadcrumbs: [
    {
      id: 'breadcrumb-1',
      label: 'Breadcrumb 1',
      locationType: 'recycle-bin', // 'recycle-bin' | 'filesystem'
      fileName: 'relay_transfer_note.txt',
      folderPath: 'C:/Lab/Records', // originalLoc when in Recycle Bin; mount folder when 'filesystem'
      hiddenFolder: false,
      hiddenFile: false,
      size: '0.4 KB',
      dateDeleted: '12/04/1998 18:10',
      created: '12/04/1998',
      modified: '12/04/1998',
      text:
        'INTERNAL DISPATCH NOTE (DISCARDED)\n\n' +
        'All outbound relay logs were restored to the Desktop for quick review.\n' +
        'Make sure to verify the packet status before recording any numbers.\n\n' +
        '— Ops Desk',
    },
    {
      id: 'breadcrumb-2',
      label: 'Breadcrumb 2',
      locationType: 'filesystem', // 'recycle-bin' | 'filesystem'
      fileName: 'SYS_MAINT.TXT',
      folderPath: 'C:/Lab/Records',
      hiddenFolder: false,
      hiddenFile: false,
      size: '0.4 KB',
      dateDeleted: '12/03/1998 14:20',
      created: '12/03/1998',
      modified: '12/03/1998',
      text:
        'SYSTEM MAINTENANCE NOTE — 12/03/1998\n\n' +
        'Note to shift team:\n' +
        'Check the outbound transmit logs on the Desktop.\n' +
        'Ignore any expired packets.',
    },
  ],
};

// ============================================================================
// HELPERS (driven dynamically by CONFIG)
// ============================================================================
export function formatPacketContent(fileCfg, isDecoy = false) {
  if (isDecoy) {
    return [
      fileCfg.statusLine,
      '================================',
      fileCfg.headerTitle,
      '--------------------------------',
      `DATA: ${fileCfg.sequence}`,
      '================================',
    ].join('\n');
  }

  return [
    '================================',
    fileCfg.headerTitle,
    fileCfg.statusLine,
    '--------------------------------',
    `DATA: ${fileCfg.sequence}`,
    '================================',
  ].join('\n');
}

export function getRecycleBinBreadcrumbs() {
  return CONFIG.breadcrumbs.filter((b) => b.locationType === 'recycle-bin');
}

export function getFilesystemMounts() {
  const mounts = [
    {
      id: CONFIG.realFile.id,
      fileName: CONFIG.realFile.fileName,
      folderPath: CONFIG.realFile.folderPath,
      hiddenFolder: Boolean(CONFIG.realFile.hiddenFolder),
      hiddenFile: Boolean(CONFIG.realFile.hiddenFile),
      size: CONFIG.realFile.size,
      created: CONFIG.realFile.created,
      modified: CONFIG.realFile.modified,
      content: formatPacketContent(CONFIG.realFile, false),
    },
    {
      id: CONFIG.decoyFile.id,
      fileName: CONFIG.decoyFile.fileName,
      folderPath: CONFIG.decoyFile.folderPath,
      hiddenFolder: Boolean(CONFIG.decoyFile.hiddenFolder),
      hiddenFile: Boolean(CONFIG.decoyFile.hiddenFile),
      size: CONFIG.decoyFile.size,
      created: CONFIG.decoyFile.created,
      modified: CONFIG.decoyFile.modified,
      content: formatPacketContent(CONFIG.decoyFile, true),
    },
  ];

  for (const b of CONFIG.breadcrumbs) {
    if (b.locationType === 'filesystem') {
      mounts.push({
        id: b.id,
        fileName: b.fileName,
        folderPath: b.folderPath,
        hiddenFolder: Boolean(b.hiddenFolder),
        hiddenFile: Boolean(b.hiddenFile),
        size: b.size,
        created: b.created,
        modified: b.modified,
        content: b.text,
      });
    }
  }

  return mounts;
}
