import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PodChapters – Auto-Generate Podcast Chapters from Transcripts",
  description: "Upload your audio or transcript and instantly get AI-generated timestamped chapters for YouTube, Spotify, and Apple Podcasts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="32c55377-0674-4e87-addf-4ff55365d928"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
