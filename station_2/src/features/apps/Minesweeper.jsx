import React, { useState, useEffect } from 'react';
import { getPlacementEntry } from '../../data/puzzleConfig';
import SeqText from '../../components/puzzle/SeqText';

const ROWS = 9;
const COLS = 9;
const MINES = 10;

const NUMBER_COLORS = {
  1: '#0000ff',
  2: '#008000',
  3: '#ff0000',
  4: '#000080',
  5: '#800000',
  6: '#008080',
  7: '#000000',
  8: '#808080',
};

function createEmptyBoard() {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({
      mine: false,
      revealed: false,
      flagged: false,
      adj: 0,
    }))
  );
}

function populateMines(board, safeR, safeC) {
  const next = board.map((row) => row.map((cell) => ({ ...cell })));
  let placed = 0;
  while (placed < MINES) {
    const r = Math.floor(Math.random() * ROWS);
    const c = Math.floor(Math.random() * COLS);
    if (next[r][c].mine) continue;
    if (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1) continue;
    next[r][c].mine = true;
    placed += 1;
  }
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (next[r][c].mine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && next[nr][nc].mine) {
            count += 1;
          }
        }
      }
      next[r][c].adj = count;
    }
  }
  return next;
}

export default function Minesweeper() {
  const [board, setBoard] = useState(createEmptyBoard);
  const [initialized, setInitialized] = useState(false);
  const [status, setStatus] = useState('playing'); // 'playing' | 'won' | 'lost'
  const [seconds, setSeconds] = useState(0);
  const [flagMode, setFlagMode] = useState(false);
  const [smileyClicks, setSmileyClicks] = useState(0);
  const [secretDialogOpen, setSecretDialogOpen] = useState(false);

  const entry = getPlacementEntry('minesweeper-dialog');

  const resetBoard = () => {
    setBoard(createEmptyBoard());
    setInitialized(false);
    setStatus('playing');
    setSeconds(0);
  };

  useEffect(() => {
    if (!initialized || status !== 'playing') return undefined;
    const id = setInterval(() => setSeconds((s) => Math.min(999, s + 1)), 1000);
    return () => clearInterval(id);
  }, [initialized, status]);

  const revealSecretDialog = () => {
    setSecretDialogOpen(true);
  };

  const handleSmileyClick = () => {
    const nextClicks = smileyClicks + 1;
    setSmileyClicks(nextClicks);
    resetBoard();
    if (nextClicks >= 5) {
      revealSecretDialog();
    }
  };

  const toggleFlag = (r, c) => {
    if (status !== 'playing') return;
    setBoard((prev) => {
      const cell = prev[r][c];
      if (cell.revealed) return prev;
      const next = prev.map((row) => row.map((item) => ({ ...item })));
      next[r][c].flagged = !next[r][c].flagged;
      return next;
    });
  };

  const handleCellClick = (r, c) => {
    if (status !== 'playing') return;
    if (flagMode) {
      toggleFlag(r, c);
      return;
    }
    const current = board[r][c];
    if (current.flagged || current.revealed) return;

    let working = board;
    if (!initialized) {
      working = populateMines(board, r, c);
      setInitialized(true);
    } else {
      working = board.map((row) => row.map((item) => ({ ...item })));
    }

    if (working[r][c].mine) {
      for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
          if (working[i][j].mine) working[i][j].revealed = true;
        }
      }
      setBoard(working);
      setStatus('lost');
      return;
    }

    const stack = [[r, c]];
    while (stack.length > 0) {
      const [cr, cc] = stack.pop();
      const cell = working[cr][cc];
      if (cell.revealed || cell.flagged) continue;
      cell.revealed = true;
      if (cell.adj === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = cr + dr;
            const nc = cc + dc;
            if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !working[nr][nc].revealed) {
              stack.push([nr, nc]);
            }
          }
        }
      }
    }

    let safeRevealed = 0;
    for (let i = 0; i < ROWS; i++) {
      for (let j = 0; j < COLS; j++) {
        if (!working[i][j].mine && working[i][j].revealed) safeRevealed += 1;
      }
    }

    setBoard(working);
    if (safeRevealed === ROWS * COLS - MINES) {
      setStatus('won');
      revealSecretDialog();
    }
  };

  const flagsCount = board.flat().filter((c) => c.flagged).length;
  const minesLeft = Math.max(0, MINES - flagsCount);
  const smileyFace = status === 'won' ? '😎' : status === 'lost' ? '😵' : '🙂';

  return (
    <div style={{ padding: 8, background: '#c0c0c0', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, position: 'relative' }}>
      {/* Top LCD & Smiley Bar */}
      <div className="win-inset" style={{ width: '100%', padding: '4px 6px', background: '#c0c0c0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ background: '#000', color: '#ff0000', fontFamily: 'Courier New, monospace', fontWeight: 'bold', fontSize: 16, padding: '1px 5px', minWidth: 40, textAlign: 'center' }}>
          {String(minesLeft).padStart(3, '0')}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            className="btn-win"
            style={{ minWidth: 28, width: 28, height: 26, padding: 0, fontSize: 15 }}
            onClick={handleSmileyClick}
            title="New Game"
          >
            {smileyFace}
          </button>
          <button
            className={`btn-win ${flagMode ? 'pressed' : ''}`}
            style={{ minWidth: 26, width: 26, height: 26, padding: 0, fontSize: 12 }}
            onClick={() => setFlagMode((f) => !f)}
            title="Toggle Flag Mode (for touchpad)"
          >
            🚩
          </button>
        </div>

        <div style={{ background: '#000', color: '#ff0000', fontFamily: 'Courier New, monospace', fontWeight: 'bold', fontSize: 16, padding: '1px 5px', minWidth: 40, textAlign: 'center' }}>
          {String(seconds).padStart(3, '0')}
        </div>
      </div>

      {/* Mine Grid */}
      <div className="win-inset" style={{ padding: 2, background: '#808080', display: 'grid', gridTemplateColumns: `repeat(${COLS}, 22px)` }}>
        {board.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              onClick={() => handleCellClick(r, c)}
              onContextMenu={(e) => {
                e.preventDefault();
                toggleFlag(r, c);
              }}
              style={{
                width: 22,
                height: 22,
                padding: 0,
                minWidth: 0,
                fontSize: 12,
                fontWeight: 'bold',
                fontFamily: 'Tahoma, sans-serif',
                background: cell.revealed ? '#c0c0c0' : '#c0c0c0',
                border: cell.revealed ? '1px solid #808080' : 'none',
                boxShadow: cell.revealed
                  ? 'none'
                  : 'inset -1px -1px 0 #404040, inset -2px -2px 0 #808080, inset 1px 1px 0 #ffffff, inset 2px 2px 0 #dfdfdf',
                color: cell.mine ? '#000000' : NUMBER_COLORS[cell.adj] || '#000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'default',
              }}
            >
              {cell.revealed
                ? cell.mine
                  ? '💣'
                  : cell.adj > 0
                  ? cell.adj
                  : ''
                : cell.flagged
                ? '🚩'
                : ''}
            </button>
          ))
        )}
      </div>

      <div style={{ fontSize: 10, color: '#404040' }}>
        Left-click: reveal | Right-click or 🚩: flag
      </div>

      {/* Win / 5x Smiley Diagnostic Dialog */}
      {secretDialogOpen && entry && (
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
          <div className="win-frame" style={{ width: 220, position: 'relative' }}>
            <div className="win-titlebar">
              <span className="win-titlebar-title">Minesweeper</span>
              <button className="win-titlebar-btn" onClick={() => setSecretDialogOpen(false)}>✕</button>
            </div>
            <div style={{ padding: 12, fontSize: 11, background: '#c0c0c0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ whiteSpace: 'pre-line', lineHeight: 1.4 }}><SeqText text={entry.formatted} /></div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn-win" style={{ minWidth: 64 }} onClick={() => setSecretDialogOpen(false)}>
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
