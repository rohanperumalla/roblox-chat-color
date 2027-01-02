import { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://roblox-chat-color.vercel.app'),
  title: 'Roblox Name Color',
  description: "Find a Roblox username's chat color - rgb value for v1, v2 and v3 chat",
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Roblox Name Color',
    description: "Find a Roblox username's chat color - rgb value for v1, v2 and v3 chat",
    siteName: 'Roblox Name Color',
  },
  twitter: {
    card: 'summary',
    title: 'Roblox Name Color',
    description: "Find a Roblox username's chat color - rgb value for v1, v2 and v3 chat",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-900`}>{children}</body>
    </html>
  );
}
