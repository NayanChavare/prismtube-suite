export function Footer() {
  return (
    <footer className="border-t border-white/10 py-14 text-white/60">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <img
                src="./images/prismtube-logo.png"
                alt="PrismTube"
                className="size-9 rounded-xl ring-1 ring-white/15"
              />
              <img
                src="./images/ptmusic-logo.png"
                alt="PT Music"
                className="size-9 rounded-xl ring-1 ring-white/15"
              />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">PrismTube &amp; PT Music</div>
              <div className="text-xs text-white/50">
                Open-source YouTube &amp; Music clients for Android
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-white/70">
            <a
              href="https://github.com/NayanChavare/PrismTube"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              PrismTube Repo
            </a>
            <a
              href="https://github.com/NayanChavare/PrismTube-Music"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              PT Music Repo
            </a>
            <a
              href="https://github.com/NayanChavare/PrismTube/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              PrismTube Releases
            </a>
            <a
              href="https://github.com/NayanChavare/PrismTube-Music/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              PT Music Releases
            </a>
            <a
              href="https://github.com/NayanChavare/PrismTube/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GPL-3.0
            </a>
          </div>
        </div>

        <div className="mt-8 space-y-2 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/45">
          <p>
            PrismTube and PrismTube Music are independent, community-driven third-party clients
            licensed under GNU GPLv3. Neither project is affiliated with, endorsed by, or
            connected to Google LLC or YouTube in any way.
          </p>
          <p>
            Built on{' '}
            <a
              href="https://github.com/kushagrasinghx/BitChord"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white underline-offset-2 hover:underline"
            >
              BitChord
            </a>{' '}
            by Kushagra Singh, stream spoofing by{' '}
            <a
              href="https://github.com/MorpheApp/morphe-patches"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white underline-offset-2 hover:underline"
            >
              Morphe
            </a>
            , and PiP architecture ported from{' '}
            <a
              href="https://github.com/Flow-Tube/Flow"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white underline-offset-2 hover:underline"
            >
              Flow
            </a>
            . Maintained by{' '}
            <a
              href="https://github.com/NayanChavare"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white underline-offset-2 hover:underline"
            >
              @NayanChavare
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
