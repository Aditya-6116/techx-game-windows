import React, { useState, useRef, useEffect } from 'react';
import useOsStore from '../../store/osStore';
import { resolveFsPath } from '../../data/fileSystem';

function formatPrompt(cwd) {
  return `${cwd.replace(/\//g, '\\').toUpperCase()}>`;
}

function buildTargetPath(cwd, rawArg) {
  if (!rawArg) return cwd;
  const cleaned = rawArg.replace(/^["']|["']$/g, '').replace(/\\/g, '/');
  if (/^[a-z]:/i.test(cleaned)) {
    const parts = cleaned.split('/').filter(Boolean);
    return parts.join('/');
  }
  const baseParts = cwd.split('/').filter(Boolean);
  if (cleaned.startsWith('/')) {
    const rel = cleaned.split('/').filter(Boolean);
    return [baseParts[0], ...rel].join('/');
  }
  const stack = [...baseParts];
  for (const seg of cleaned.split('/').filter(Boolean)) {
    if (seg === '.') continue;
    if (seg === '..') {
      if (stack.length > 1) stack.pop();
    } else {
      stack.push(seg);
    }
  }
  return stack.join('/');
}

function formatDirListing(cwd, showHidden) {
  const resolved = resolveFsPath(cwd);
  if (!resolved) return 'The system cannot find the path specified.';
  const { node, canonicalPath } = resolved;
  const driveLetter = canonicalPath.split('/')[0].replace(':', '').toUpperCase();
  const displayDir = canonicalPath.replace(/\//g, '\\').toUpperCase();

  const children = Object.values(node.children || {}).filter(
    (child) => showHidden || !child.hidden
  );

  const lines = [
    ` Volume in drive ${driveLetter} is LAB-DISK`,
    ` Volume Serial Number is 1A2B-3C4D`,
    '',
    ` Directory of ${displayDir}`,
    '',
  ];

  if (canonicalPath.includes('/')) {
    lines.push('04/12/1998  11:43 PM    <DIR>          .');
    lines.push('04/12/1998  11:43 PM    <DIR>          ..');
  }

  let fileCount = 0;
  let dirCount = 0;

  for (const child of children) {
    const date = child.modified || '12/04/1998';
    const hiddenTag = child.hidden ? '[H] ' : '';
    if (child.type === 'folder') {
      dirCount += 1;
      lines.push(`${date}  11:43 PM    <DIR>          ${hiddenTag}${child.name}`);
    } else {
      fileCount += 1;
      const sizeStr = (child.size || '1.0 KB').padStart(10, ' ');
      lines.push(`${date}  11:43 PM    ${sizeStr}     ${hiddenTag}${child.name}`);
    }
  }

  lines.push(`               ${fileCount} File(s)`);
  lines.push(`               ${dirCount} Dir(s)  1,048,576 bytes free`);
  return lines.join('\n');
}

function VerOutput() {
  return (
    <div>
      <p>VarmaOS [Version 4.7.1998]</p>
      <p>Copyright (C) 1998 Varma Laboratory. All rights reserved. [Release 1998]</p>
    </div>
  );
}

function SysinfoOutput() {
  return (
    <div>
      <p>Computer Name:    VARMA-LAB-PC</p>
      <p>OS:               VarmaOS 4.7</p>
      <p>Registered User:  D. Varma</p>
      <p>Processor:        Pentium-class CPU — Speed: 233 MHz</p>
      <p>Memory:           128 MB</p>
      <p>Network:          LAB-NET (192.168.10.7)</p>
      <p>Uptime:           2 hours, 14 minutes</p>
    </div>
  );
}

function HelpOutput() {
  return (
    <div>
      <p>Available commands:</p>
      <p>  help          — Show this list</p>
      <p>  dir [/a]      — List directory (/a shows hidden)</p>
      <p>  type &lt;file&gt;   — Display file contents</p>
      <p>  notepad &lt;file&gt;— Open file in Notepad</p>
      <p>  cd &lt;path&gt;     — Change directory</p>
      <p>  cls           — Clear screen</p>
      <p>  ver           — Show OS version</p>
      <p>  date          — Show current date</p>
      <p>  time          — Show current time</p>
      <p>  systeminfo    — Show system information</p>
      <p>  exit          — Close command prompt</p>
    </div>
  );
}

export default function CommandPrompt({ winId }) {
  const [cwd, setCwd] = useState('C:/Lab');
  const [lines, setLines] = useState([
    { type: 'text', content: 'VarmaOS [Version 4.7.1998]' },
    { type: 'text', content: 'Copyright (C) 1998 Varma Laboratory.' },
    { type: 'text', content: '' },
    { type: 'text', content: formatPrompt('C:/Lab') },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const closeWindow = useOsStore((s) => s.closeWindow);
  const openWindow = useOsStore((s) => s.openWindow);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    const parts = trimmed.split(/\s+/);
    const cmd = (parts[0] || '').toLowerCase();
    const argStr = trimmed.slice(parts[0]?.length || 0).trim();

    let nextCwd = cwd;
    let output = null;
    let special = null;

    if (!trimmed) {
      output = '';
    } else if (/^[a-z]:$/i.test(cmd)) {
      const targetDrive = `${cmd[0].toUpperCase()}:`;
      const resolved = resolveFsPath(targetDrive);
      if (resolved) {
        nextCwd = resolved.canonicalPath;
        output = '';
      } else {
        output = 'The system cannot find the drive specified.';
      }
    } else if (cmd === 'cls') {
      setLines([{ type: 'text', content: formatPrompt(cwd) }]);
      setInput('');
      return;
    } else if (cmd === 'ver') {
      special = 'ver';
    } else if (cmd === 'systeminfo') {
      special = 'systeminfo';
    } else if (cmd === 'help') {
      special = 'help';
    } else if (cmd === 'date') {
      output = 'Current date: 12/04/1998';
    } else if (cmd === 'time') {
      output = 'Current time: 11:58:07.23 PM';
    } else if (cmd === 'exit') {
      closeWindow(winId);
      return;
    } else if (cmd === 'dir') {
      const flag = argStr.toLowerCase();
      if (flag === '/?') {
        output = 'Displays a list of files and subdirectories in a directory.\n\n  DIR [/A]\n\n  /A  Displays files and folders with hidden attributes.';
      } else if (flag && flag !== '/a' && flag !== '/ah') {
        const targetPath = buildTargetPath(cwd, argStr);
        output = formatDirListing(targetPath, false);
      } else {
        output = formatDirListing(cwd, flag === '/a' || flag === '/ah');
      }
    } else if (cmd === 'cd' || cmd === 'cd..' || cmd === 'cd\\') {
      const cdTarget = cmd === 'cd..' ? '..' : cmd === 'cd\\' ? '\\' : argStr;
      if (!cdTarget) {
        output = cwd.replace(/\//g, '\\');
      } else {
        const candidate = buildTargetPath(cwd, cdTarget);
        const resolved = resolveFsPath(candidate);
        if (!resolved) {
          output = 'The system cannot find the path specified.';
        } else if (resolved.node.type === 'file') {
          output = 'The directory name is invalid.';
        } else {
          nextCwd = resolved.canonicalPath;
          output = '';
        }
      }
    } else if (cmd === 'type' || cmd === 'notepad') {
      if (!argStr) {
        output = 'The syntax of the command is incorrect.';
      } else {
        const candidate = buildTargetPath(cwd, argStr);
        const resolved = resolveFsPath(candidate);
        if (!resolved || resolved.node.type !== 'file') {
          output = 'The system cannot find the file specified.';
        } else if (resolved.node.accessDenied) {
          output = 'Access is denied.';
        } else {
          if (cmd === 'notepad') {
            openWindow({
              app: 'notepad',
              title: resolved.node.name,
              icon: '📄',
              width: 480,
              height: 340,
              props: { filePath: resolved.canonicalPath, content: resolved.node.content },
            });
            output = `Opened ${resolved.node.name} in Notepad.`;
          } else {
            output = resolved.node.content || '';
          }
        }
      }
    } else {
      output = `'${cmd}' is not recognized as an internal command. Type HELP.`;
    }

    const currentPrompt = formatPrompt(cwd);
    const updatedPrompt = formatPrompt(nextCwd);
    setCwd(nextCwd);
    setHistory((h) => [trimmed, ...h]);
    setHistIdx(-1);
    setLines((prev) => [
      ...prev.slice(0, -1),
      { type: 'text', content: `${currentPrompt} ${trimmed}` },
      special === 'ver'
        ? { type: 'ver' }
        : special === 'systeminfo'
        ? { type: 'sysinfo' }
        : special === 'help'
        ? { type: 'help' }
        : { type: 'text', content: output },
      { type: 'text', content: '' },
      { type: 'text', content: updatedPrompt },
    ]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIdx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(newIdx);
      setInput(history[newIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIdx = Math.max(histIdx - 1, -1);
      setHistIdx(newIdx);
      setInput(newIdx === -1 ? '' : history[newIdx]);
    }
  };

  return (
    <div
      style={{ background: '#000', color: '#c0c0c0', fontFamily: 'Courier New, monospace', fontSize: 12, padding: 6, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', cursor: 'text' }}
      onClick={() => inputRef.current?.focus()}
    >
      <div style={{ flex: 1 }}>
        {lines.map((line, i) => (
          <div key={i}>
            {line.type === 'ver' ? (
              <VerOutput />
            ) : line.type === 'sysinfo' ? (
              <SysinfoOutput />
            ) : line.type === 'help' ? (
              <HelpOutput />
            ) : (
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'inherit', color: '#c0c0c0' }}>{line.content}</pre>
            )}
          </div>
        ))}
        <div style={{ display: 'flex' }}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{ background: 'transparent', border: 'none', outline: 'none', color: '#c0c0c0', fontFamily: 'Courier New, monospace', fontSize: 12, flex: 1 }}
            autoFocus
            spellCheck={false}
          />
        </div>
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
