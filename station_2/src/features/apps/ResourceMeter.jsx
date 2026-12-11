import React from 'react';
import useOsStore from '../../store/osStore';
import { getPlacementEntry } from '../../data/puzzleConfig';
import SeqText from '../../components/puzzle/SeqText';

export default function ResourceMeter({ winId }) {
  const closeWindow = useOsStore((s) => s.closeWindow);
  const entry = getPlacementEntry('start-accessories-item');

  return (
    <div style={{ padding: 12, fontSize: 11, background: '#c0c0c0', height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <fieldset style={{ border: '1px solid #808080', padding: 8 }}>
        <legend style={{ padding: '0 4px', color: '#000080', fontWeight: 'bold' }}>System Resource Meter</legend>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div>
            <div style={{ marginBottom: 2 }}>User Resources: 84%</div>
            <div className="win-progress-track">
              <div className="win-progress-fill" style={{ width: '84%' }} />
            </div>
          </div>
          <div>
            <div style={{ marginBottom: 2 }}>GDI Resources: 78%</div>
            <div className="win-progress-track">
              <div className="win-progress-fill" style={{ width: '78%' }} />
            </div>
          </div>
          {entry && (
            <div style={{ marginTop: 4, padding: 6, background: '#ffffff' }} className="win-inset">
              <SeqText text={entry.formatted} />
            </div>
          )}
        </div>
      </fieldset>

      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn-win" style={{ width: 75 }} onClick={() => closeWindow(winId)}>
          OK
        </button>
      </div>
    </div>
  );
}
