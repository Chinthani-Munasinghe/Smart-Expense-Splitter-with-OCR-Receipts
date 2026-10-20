import "./About.css";

export default function About() {
  return (
    <section className="about">
      <h1>About</h1>
      <p className="about-subtitle">
        Split bills fairly — scan the receipt, we do the math.
      </p>

      <div className="about-card">
        <h2>What is Smart Expense Splitter?</h2>
        <p>
          A web app that lets a group log shared expenses, upload receipt
          photos, and work out who owes whom using the minimum number of
          transactions.
        </p>
      </div>

      <div className="about-card">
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
