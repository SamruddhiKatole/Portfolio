import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-void font-mono text-center">
      <p className="text-7xl font-bold text-cyan/30">404</p>
      <p className="text-xl font-semibold text-ink">Signal Lost</p>
      <p className="text-sm text-mute">This sector of SAMRUDDHI_OS does not exist.</p>
      <Link
        href="/"
        className="rounded-md border border-cyan/30 px-5 py-2.5 text-sm text-cyan transition hover:bg-cyan/10"
      >
        ← Return to Mission Control
      </Link>
    </div>
  );
}
