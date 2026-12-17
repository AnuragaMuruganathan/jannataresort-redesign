export default function NotFound() {
  return (
    <main className="nf">
      <h1>This path ends in the rice fields</h1>
      <p>The page you were looking for has moved.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="btn btn-fill" href="/">Back to the resort</a>
    </main>
  );
}
