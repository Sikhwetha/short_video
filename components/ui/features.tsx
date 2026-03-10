export default function Features() {
  const items = [
    {
      title: 'AI Video Generation',
      desc: 'Automatically create short videos using our intelligent templates and editing tools.',
      icon: (
        <svg className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A2 2 0 0122 9.618v4.764a2 2 0 01-2.447 1.894L15 14m-6 0l-4.553 2.276A2 2 0 012 14.382V9.618a2 2 0 012.447-1.894L9 10m6 0v4m-6-4v4" />
        </svg>
      ),
    },
    {
      title: 'Multi‑Platform Scheduling',
      desc: 'Schedule posts to YouTube, Instagram, TikTok or send them via email with one click.',
      icon: (
        <svg className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: 'Auto‑Scheduler',
      desc: 'Let VidShort pick optimal posting times while you focus on creating.',
      icon: (
        <svg className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6 5a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Analytics & Insights',
      desc: 'Track performance across platforms and refine your strategy with built-in analytics.',
      icon: (
        <svg className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 12h-1v-1m2 1v-1m0 0h1v-1m0 2v1m-3 4h.01M12 18v2m0-12v2m-3 2h.01M12 6v2" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white dark:bg-zinc-900 py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-3xl font-semibold text-center text-black dark:text-zinc-50">
          Everything You Need to Scale Your Video Content
        </h2>
        <ul className="mt-12 grid gap-10 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.title} className="flex flex-col items-center text-center">
              <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-full">
                {item.icon}
              </div>
              <h3 className="mt-4 text-xl font-medium text-black dark:text-zinc-50">
                {item.title}
              </h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                {item.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
