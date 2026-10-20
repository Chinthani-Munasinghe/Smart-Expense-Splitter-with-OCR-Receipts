import React from 'react';

export default function AboutPage() {
  return (
    <section style={{ maxWidth: 860, margin: '32px auto', padding: '0 20px' }}>
      <h1>About</h1>
      <p style={{ color: '#64748b', marginBottom: 24 }}>
        Split bills fairly — scan the receipt, we do the math.
      </p>

      <div style={cardStyle}>
        <h2>What is Smart Expense Splitter?</h2>
        <p>
          A web app that lets a group log shared expenses, upload receipt
          photos, and work out who owes whom using the minimum number of
          transactions.
        </p>
      </div>

      <div style={cardStyle}>
        <h2>Key Features</h2>
        <ul>
          <li>Groups &amp; members</li>
          <li>OCR receipt upload</li>
          <li>Multiple split types</li>
          <li>Debt simplification</li>
          <li>History log</li>
        </ul>
      </div>
    </section>
  );
}

const cardStyle = {
  background: '#fff',
  borderRadius: 12,
  padding: 20,
  marginBottom: 16,
  boxShadow: '0 2px 8px rgba(0,0,0,.06)',
};
