import { Download, Sparkles } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <nav
        aria-label="Primary navigation"
        className="liquid-glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-3 py-2 sm:px-4"
      >
        <a
          href="#"
          className="flex items-center gap-2.5 rounded-full px-2 py-1 text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <span className="flex -space-x-2">
            <img
              src="./images/prismtube-logo.png"
              alt="PrismTube icon"
              className="size-7 rounded-[9px] ring-1 ring-white/20"
            />
            <img
              src="./images/ptmusic-logo.png"
              alt="PT Music icon"
              className="size-7 rounded-[9px] ring-1 ring-white/20"
            />
          </span>
          <span className="hidden sm:inline">PrismTube</span>
          <span className="hidden items-center gap-1 rounded-full bg-white/8 px-2 py-0.5 text-[11px] font-medium text-white/70 md:inline-flex">
            <Sparkles className="size-3 text-rose-400" />
            Suite
          </span>
        </a>

        <div className="flex items-center gap-1 text-[13px] font-medium text-white/70 sm:gap-2">
          <a
            href="#apps"
            className="rounded-full px-3 py-1.5 transition-colors hover:bg-white/10 hover:text-white"
          >
            Apps
          </a>
          <a
            href="#gallery"
            className="rounded-full px-3 py-1.5 transition-colors hover:bg-white/10 hover:text-white"
          >
            Screenshots
          </a>
          <a
            href="#features"
            className="hidden rounded-full px-3 py-1.5 transition-colors hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            Features
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/NayanChavare"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NayanChavare on GitHub"
            className="liquid-glass-pill hidden h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-white/85 transition sm:inline-flex"
          >
            <GitHubIcon className="size-3.5" />
            GitHub
          </a>
          <a
            href="#download"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-semibold text-black transition hover:bg-white/90 hover:shadow-[0_0_24px_rgba(255,255,255,0.3)]"
          >
            <Download className="size-3.5" />
            Download
          </a>
        </div>
      </nav>
    </header>
  );
}
