export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Podcast Creators
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-Generate Podcast Chapters
          <span className="text-[#58a6ff]"> in Seconds</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Upload your audio or transcript and get AI-powered timestamped chapters ready to paste into YouTube, Spotify, and Apple Podcasts.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $12/mo
        </a>
        <ul className="mt-8 flex flex-col sm:flex-row justify-center gap-4 text-sm text-[#8b949e]">
          <li>✓ Supports MP3, WAV, TXT, SRT</li>
          <li>✓ YouTube, Spotify & Apple formats</li>
          <li>✓ One-click copy &amp; export</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</p>
          <ul className="text-left space-y-3 text-sm text-[#c9d1d9] mb-8">
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Unlimited chapter generation</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Audio &amp; transcript uploads</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Export for all major platforms</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Priority support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What file formats are supported?</h3>
            <p className="text-[#8b949e] text-sm">You can upload MP3, WAV audio files or plain text and SRT transcript files. The AI processes both audio and text to detect topic shifts and generate accurate chapters.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which platforms are the chapters compatible with?</h3>
            <p className="text-[#8b949e] text-sm">Chapters are exported in formats ready for YouTube descriptions, Spotify chapter markers, and Apple Podcasts. One click copies the right format for each platform.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs">
        &copy; {new Date().getFullYear()} PodChapters. All rights reserved.
      </footer>
    </main>
  );
}
