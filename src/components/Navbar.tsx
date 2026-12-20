import { Download, Sparkles } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-4">
      <nav
        aria-label="Primary navigation"
        className="liquid-glass mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full px-2.5 py-1.5 sm:px-4 sm:py-2"
      >
        <a
          href="#"
          className="flex shrink-0 items-center gap-2 rounded-full px-1 py-0.5 text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-90 sm:gap-2.5 sm:px-2 sm:py-1"
        >
          <span className="flex shrink-0 -space-x-2">
            <img
              src="./images/prismtube-logo.png"
              alt="PrismTube icon"
              className="size-7 shrink-0 rounded-[9px] ring-1 ring-white/20"
            />
            <img
              src="./images/ptmusic-logo.png"
              alt="PT Music icon"
              className="size-7 shrink-0 rounded-[9px] ring-1 ring-white/20"
            />
          </span>
          <span className="hidden sm:inline">PrismTube</span>
          <span className="hidden items-center gap-1 rounded-full bg-white/8 px-2 py-0.5 text-[11px] font-medium text-white/70 md:inline-flex">
            <Sparkles className="size-3 text-[#d8c7b0]" />
            Suite
          </span>
        </a>

        <div className="flex min-w-0 items-center gap-0.5 text-xs font-medium text-white/75 sm:gap-2 sm:text-[13px]">
          <a
            href="#apps"
            className="rounded-full px-2.5 py-1.5 transition-colors hover:bg-white/10 hover:text-white sm:px-3"
          >
            Apps
          </a>
          <a
            href="#gallery"
            className="rounded-full px-2.5 py-1.5 transition-colors hover:bg-white/10 hover:text-white sm:px-3"
          >
            <span className="sm:hidden">Screens</span>
            <span className="hidden sm:inline">Screenshots</span>
          </a>
          <a
            href="#features"
            className="hidden rounded-full px-3 py-1.5 transition-colors hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            Features
          </a>
          <a
            href="#updates"
            className="hidden rounded-full px-3 py-1.5 transition-colors hover:bg-white/10 hover:text-white md:inline-flex"
          >
            Updates
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2">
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
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-white px-3 text-xs font-semibold text-black transition hover:bg-white/90 hover:shadow-[0_0_24px_rgba(255,255,255,0.3)] sm:h-9 sm:px-4 sm:text-[13px]"
          >
            <Download className="size-3.5" />
            Download
          </a>
        </div>
      </nav>
    </header>
  );
}
