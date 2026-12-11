import React, { useState } from 'react';
import MenuBar from '../../components/menus/MenuBar';
import { resolveFsPath } from '../../data/fileSystem';
import Win95Icon from '../../components/common/Win95Icon';
import useOsStore from '../../store/osStore';

const DEFAULT_NOTEPAD = '';

function resolveContent(filePath, content) {
  if (content !== undefined) return content;
  if (!filePath) return DEFAULT_NOTEPAD;
  const resolved = resolveFsPath(filePath);
  if (!resolved || resolved.node.type !== 'file') return 'File not found.';
  return resolved.node.content || '';
}

export default function Notepad({ winId, filePath, content: propContent, readOnly, isReadmeProp }) {
  const [text, setText] = useState(() => resolveContent(filePath, propContent));
  const [wordWrap, setWordWrap] = useState(true);
  const [aboutOpen, setAboutOpen] = useState(false);

  const closeWindow = useOsStore((s) => s.closeWindow);

  const filename = filePath ? filePath.split(/[/\\]/).pop() : 'Untitled';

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
        { label: 'About Notepad', action: () => setAboutOpen(true) },
      ],
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontSize: 11, position: 'relative' }}>
      <MenuBar menus={menus} />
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
        onChange={(e) => !readOnly && setText(e.target.value)}
        readOnly={readOnly}
        spellCheck={false}
      />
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
          <div className="win-frame" style={{ width: 260, position: 'relative' }}>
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
              <div style={{ borderTop: '1px solid #808080', paddingTop: 8, color: '#202020' }}>
                Copyright © 1994-1998 Varma Laboratories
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
