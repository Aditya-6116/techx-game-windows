import React, { useState } from 'react';
import useOsStore from '../../store/osStore';
import { getPlacementEntry } from '../../data/puzzleConfig';
import SeqText from '../../components/puzzle/SeqText';

export default function ErrorDialog({ winId, fileName = 'BUDGET_98.XLS', message }) {
  const [showDetails, setShowDetails] = useState(false);
  const closeWindow = useOsStore((s) => s.closeWindow);

  const entry = getPlacementEntry('fake-error-dialog');

  const handleToggleDetails = () => {
    setShowDetails((prev) => !prev);
  };

  return (
    <div style={{ padding: 12, fontSize: 11, background: '#c0c0c0', height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: '#cc0000',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: 16,
            flexShrink: 0,
            border: '2px solid #800000',
          }}
        >
          ✕
        </div>
        <div style={{ lineHeight: 1.4 }}>
          <div style={{ fontWeight: 'bold', marginBottom: 4 }}>Cannot open {fileName}</div>
          <div>{message || 'This file is locked or contains an invalid protection header.'}</div>
        </div>
      </div>

      {showDetails && entry && (
        <div
          className="win-inset"
          style={{
            padding: 8,
            background: '#ffffff',
            fontFamily: 'Courier New, monospace',
            fontSize: 11,
            whiteSpace: 'pre-line',
            lineHeight: 1.4,
          }}
        >
          {entry.formatted ? <SeqText text={entry.formatted} /> : null}
        </div>
      )}

      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
        <button className="btn-win" style={{ minWidth: 75 }} onClick={() => closeWindow(winId)}>
          OK
        </button>
        <button className="btn-win" style={{ minWidth: 85 }} onClick={handleToggleDetails}>
          {showDetails ? '<< Details' : 'Details >>'}
        </button>
      </div>
    </div>
  );
}
