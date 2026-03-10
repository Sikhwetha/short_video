export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700">
      {/* decorative circles */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-500 opacity-30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500 opacity-20 blur-3xl" />

      <div className="relative z-10 max-w-7xl px-6 py-32 mx-auto flex flex-col-reverse items-center gap-16 lg:flex-row lg:gap-24">
        {/* text block */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-5xl font-extrabold leading-tight text-white sm:text-6xl md:text-7xl">
            Generate Stunning AI Videos Automatically
          </h1>
          <p className="mt-6 text-lg text-blue-100 max-w-prose">
            With VidShort you can effortlessly create, customize, and schedule
            short-form video content across YouTube, Instagram, TikTok, and email.
            Save time, boost engagement, and watch your brand grow.
          </p>
          <ul className="mt-8 space-y-3 text-left text-blue-100 max-w-sm mx-auto lg:mx-0">
            <li className="flex items-start">
              <svg className="h-6 w-6 flex-shrink-0 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L9 11.586 6.707 9.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l7-7a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
              <span className="ml-2">AI-generated templates</span>
            </li>
            <li className="flex items-start">
              <svg className="h-6 w-6 flex-shrink-0 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L9 11.586 6.707 9.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l7-7a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
              <span className="ml-2">Auto‑scheduling & analytics</span>
            </li>
            <li className="flex items-start">
              <svg className="h-6 w-6 flex-shrink-0 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L9 11.586 6.707 9.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l7-7a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
              <span className="ml-2">Multi‑platform distribution</span>
            </li>
          </ul>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="/signup"
              className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-base font-semibold text-blue-600 shadow-lg hover:bg-gray-100 transition"
            >
              Get Started Free
            </a>
            <a
              href="/demo"
              className="inline-flex items-center justify-center rounded-full border border-white px-10 py-4 text-base font-semibold text-white hover:bg-white/20 transition"
            >
              View Demo
            </a>
          </div>
        </div>

        {/* illustration */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src="/hero-illustration.svg"
            alt="Illustration of AI video creation"
            className="max-w-full h-auto drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
