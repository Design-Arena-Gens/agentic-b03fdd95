export default function HomePage() {
  return (
    <main className="container">
      <section className="hero">
        <h1>Agentic App</h1>
        <p>Deployed on Vercel ? Next.js 14</p>
        <a className="cta" href="https://nextjs.org" target="_blank" rel="noreferrer">Learn Next.js</a>
      </section>
      <footer>
        <span>? {new Date().getFullYear()} Agentic Starter</span>
      </footer>
    </main>
  );
}
