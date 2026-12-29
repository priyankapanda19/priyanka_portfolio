import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-6 py-8">
      <p className="text-center font-mono text-xs text-ink-muted">
        Designed &amp; built by {profile.name} · © {new Date().getFullYear()}
      </p>
    </footer>
  );
}
