import React, { useState } from 'react';
import MenuBar from '../../components/menus/MenuBar';
import fileSystem from '../../data/fileSystem';
import Win95Icon from '../../components/common/Win95Icon';
import useOsStore from '../../store/osStore';
import { getPlacementEntry } from '../../data/puzzleConfig';
import SeqText from '../../components/puzzle/SeqText';

const DEFAULT_NOTEPAD = '';

function resolveContent(filePath, content) {
  if (content !== undefined) return content;
  if (!filePath) return DEFAULT_NOTEPAD;
  const parts = filePath.replace(/\\/g, '/').split('/').filter(Boolean);
  const drive = parts[0];
  if (!fileSystem[drive]) return 'File not found.';
  let node = fileSystem[drive];
  for (let i = 1; i < parts.length; i++) {
    node = node.children?.[parts[i]];
    if (!node) return 'File not found.';
  }
  return node.content || '';
}

export default function Notepad({ winId, filePath, panel, content: propContent, readOnly, isReadmeProp, isFileProp, propData }) {
  const [text, setText] = useState(() => resolveContent(filePath, propContent));
  const [wordWrap, setWordWrap] = useState(true);
  const [aboutOpen, setAboutOpen] = useState(false);

  const closeWindow = useOsStore((s) => s.closeWindow);

  const aboutEntry = getPlacementEntry('app-about-dialog');

  const filename = filePath ? filePath.split('/').pop() : 'Untitled';

  // If this is opened as a File Properties dialog with Comment field
  if (isFileProp && propData) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontSize: 11, background: '#c0c0c0', padding: 10, gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid #808080', paddingBottom: 8 }}>
          <Win95Icon name="document" size={32} />
          <div>
            <strong>{propData.name}</strong>
            <div style={{ color: '#505050', fontSize: 10 }}>Document Properties</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div><strong>Type:</strong> {propData.type}</div>
          <div><strong>Location:</strong> {propData.location}</div>
          <div><strong>Size:</strong> {propData.size}</div>
          <div><strong>Created:</strong> {propData.created}</div>
          <div><strong>Modified:</strong> {propData.modified}</div>
          <div style={{ marginTop: 4, paddingTop: 6, borderTop: '1px solid #808080' }}>
            <strong>Comment:</strong> <SeqText text={propData.comment} />
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', gap: 6, borderTop: '1px solid #808080', paddingTop: 8 }}>
          <button className="btn-win" style={{ width: 70 }} onClick={() => closeWindow(winId)}>OK</button>
        </div>
      </div>
    );
  }

  // If this is opened as the README properties dialog
  if (isReadmeProp) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontSize: 11, background: '#c0c0c0', padding: 10, gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid #808080', paddingBottom: 8 }}>
          <Win95Icon name="notepad" size={32} />
          <div>
            <strong>README.TXT</strong>
            <div style={{ color: '#505050', fontSize: 10 }}>Laboratory Record & Orientation Document</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div>
            <strong>Type:</strong> Text Document — Plain text
          </div>
          <div>
            <strong>Location:</strong> C:\Lab\Records
          </div>
          <div>
            <strong>Size:</strong> 2.41 KB (2,472 bytes)
          </div>
          <div>
            <strong>Created:</strong> Thursday, December 03, 1998, 14:22:10
          </div>
          <div>
            <strong>Modified:</strong> Friday, December 04, 1998, 23:18:04
          </div>
          <div>
            <strong>Attributes:</strong> Read-only, Archive
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', gap: 6, borderTop: '1px solid #808080', paddingTop: 8 }}>
          <button className="btn-win" style={{ width: 70 }} onClick={() => closeWindow(winId)}>OK</button>
        </div>
      </div>
    );
  }

  const openAboutDialog = () => {
    setAboutOpen(true);
  };

  const menus = [
    {
      label: 'File',
      items: [
        { label: 'New', action: () => setText(''), disabled: readOnly },
        { separator: true },
        { label: 'Save', disabled: true },
        { label: 'Save As...', disabled: true },
        { separator: true },
        { label: 'Print...', disabled: true },
        { separator: true },
        { label: 'Exit', action: () => closeWindow(winId) },
      ],
    },
    {
      label: 'Edit',
      items: [
        { label: 'Undo', disabled: true },
        { separator: true },
        { label: 'Cut', disabled: readOnly },
        { label: 'Copy', disabled: true },
        { label: 'Paste', disabled: readOnly },
        { label: 'Delete', disabled: readOnly },
        { separator: true },
        { label: 'Select All', action: () => {} },
        { separator: true },
        { label: 'Time/Date', action: () => setText((t) => t + new Date().toLocaleString()) },
      ],
    },
    {
      label: 'Format',
      items: [
        { label: wordWrap ? '✓ Word Wrap' : '  Word Wrap', action: () => setWordWrap((w) => !w) },
        { label: 'Font...', disabled: true },
      ],
    },
    {
      label: 'View',
      items: [{ label: 'Status Bar', disabled: true }],
    },
    {
      label: 'Help',
      items: [
        { label: 'Help Topics', disabled: true },
        { separator: true },
        { label: 'About Notepad', action: openAboutDialog },
      ],
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontSize: 11, position: 'relative' }}>
      <MenuBar menus={menus} />
      {readOnly || /\[SEQ\]/i.test(text) ? (
        <div
          style={{
            flex: 1,
            fontFamily: 'Courier New, monospace',
            fontSize: 12,
            padding: 6,
            background: 'white',
            color: '#000',
            whiteSpace: wordWrap ? 'pre-wrap' : 'pre',
            overflowX: wordWrap ? 'hidden' : 'auto',
            overflowY: 'auto',
            lineHeight: 1.4,
            userSelect: 'text',
            cursor: 'text',
          }}
        >
          <SeqText text={text} />
        </div>
      ) : (
        <textarea
          style={{
            flex: 1,
            resize: 'none',
            border: 'none',
            outline: 'none',
            fontFamily: 'Courier New, monospace',
            fontSize: 12,
            padding: 6,
            background: 'white',
            color: '#000',
            whiteSpace: wordWrap ? 'pre-wrap' : 'pre',
            overflowX: wordWrap ? 'hidden' : 'auto',
            overflowY: 'auto',
            lineHeight: 1.4,
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
        />
      )}
      <div className="win-statusbar">
        <div className="win-statusbar-panel">{filename}</div>
        <div className="win-statusbar-panel" style={{ marginLeft: 'auto' }}>
          {text.length} chars
        </div>
      </div>

      {aboutOpen && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 20,
          }}
        >
          <div className="win-frame" style={{ width: 280, position: 'relative' }}>
            <div className="win-titlebar">
              <span className="win-titlebar-title">About Notepad</span>
              <button className="win-titlebar-btn" onClick={() => setAboutOpen(false)}>✕</button>
            </div>
            <div style={{ padding: 12, background: '#c0c0c0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Win95Icon name="notepad" size={32} />
                <div>
                  <div style={{ fontWeight: 'bold' }}>VarmaOS Notepad</div>
                  <div style={{ color: '#404040' }}>Version 4.7</div>
                </div>
              </div>
              <div style={{ borderTop: '1px solid #808080', paddingTop: 8, color: '#202020', lineHeight: 1.5 }}>
                <div>Copyright © 1994-1998 Varma Laboratories</div>
                {aboutEntry && <div style={{ marginTop: 4 }}><SeqText text={aboutEntry.formatted} /></div>}
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn-win" style={{ width: 70 }} onClick={() => setAboutOpen(false)}>
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
