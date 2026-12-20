import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Wallpaper from '@/components/Wallpaper'
import LiquidCards from '@/components/LiquidCards'
import ClientThemeProvider from '@/components/ClientThemeProvider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

const description =
  'Custom PCs, desk setups and sim rigs built in Cambridge, Ontario. Professional assembly, premium parts and ongoing support.'

export const metadata: Metadata = {
  title: 'Next Build PCs | Custom PCs in Cambridge, ON',
  description,
  keywords: 'custom PC, gaming PC, PC builder Cambridge Ontario, workstation, sim rig, PC repair, PC upgrade',
  authors: [{ name: 'Next Build' }],
  openGraph: {
    title: 'Next Build PCs',
    description,
    type: 'website',
    locale: 'en_CA',
    url: 'https://www.nextbuildpcs.com',
    siteName: 'Next Build PCs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Next Build PCs',
    description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#1f1e1d' },
    { media: '(prefers-color-scheme: light)', color: '#f4f3ee' },
  ],
}

// Runs before paint so the page never flashes the wrong theme.
// Saved choice wins, otherwise follow the OS, otherwise dark.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}var r=document.documentElement;r.dataset.theme=t;if(t==='dark')r.classList.add('dark')}catch(e){document.documentElement.dataset.theme='dark'}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <ClientThemeProvider>
          <Wallpaper />
          <div className="relative z-10">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
          <LiquidCards />
        </ClientThemeProvider>
      </body>
    </html>
  )
}
