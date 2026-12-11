import React from 'react';

const SEQ_PATTERN = /(\[SEQ\](?:[:=\s\-—–]*\d+)?)/gi;

export default function SeqText({ text }) {
  if (typeof text !== 'string') return text ?? null;
  const parts = text.split(SEQ_PATTERN);
  return (
    <>
      {parts.map((part, idx) => {
        if (/^\[SEQ\]/i.test(part)) {
          return (
            <strong key={idx} style={{ fontWeight: 'bold' }}>
              {part}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
