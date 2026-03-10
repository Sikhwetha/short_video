export default function Footer() {
  return (
    <footer className="bg-zinc-100 dark:bg-zinc-900 py-8">
      <div className="mx-auto max-w-4xl px-6 text-center text-zinc-600 dark:text-zinc-400">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div>
            <a href="/" className="font-bold text-black dark:text-zinc-50 text-2xl">
              VidShort
            </a>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="/terms" className="hover:underline">
              Terms
            </a>
            <a href="/privacy" className="hover:underline">
              Privacy
            </a>
            <a href="/contact" className="hover:underline">
              Contact
            </a>
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-4">
          <a href="https://twitter.com/" aria-label="Twitter" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.43.36a9.12 9.12 0 01-2.88 1.1A4.5 4.5 0 0016.11 0c-2.5 0-4.52 2.04-4.52 4.55 0 .36.04.71.12 1.05C7.69 5.38 4.07 3.6 1.64.64.39 3.59.95 7.26 3.8 8.72a4.52 4.52 0 01-2.05-.56v.06c0 2.2 1.57 4.04 3.66 4.46a4.5 4.5 0 01-2.04.08c.57 1.8 2.23 3.11 4.2 3.15A9.03 9.03 0 010 19.54a12.75 12.75 0 006.88 2.02c8.24 0 12.75-6.83 12.75-12.75 0-.19 0-.39-.01-.58A9.22 9.22 0 0023 3z" />
            </svg>
          </a>
          <a href="https://github.com/" aria-label="GitHub" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 0C5.37 0 0 5.37 0 12a12 12 0 008.21 11.45c.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.61-4.04-1.61-.55-1.42-1.34-1.8-1.34-1.8-1.1-.75.08-.74.08-.74 1.22.09 1.86 1.26 1.86 1.26 1.08 1.85 2.83 1.32 3.52 1.01.11-.79.42-1.32.76-1.62-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.41 1.24-3.26-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.85 1.24 1.94 1.24 3.26 0 4.63-2.8 5.66-5.47 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57A12 12 0 0024 12c0-6.63-5.37-12-12-12z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
        <p className="mt-6 text-xs">
          © {new Date().getFullYear()} VidShort. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
