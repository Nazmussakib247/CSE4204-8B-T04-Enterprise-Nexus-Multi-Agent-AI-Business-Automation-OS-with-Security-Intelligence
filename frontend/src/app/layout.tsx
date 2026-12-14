import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/lib/auth'
import { Toaster } from 'react-hot-toast'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://enterprise-nexus-delta.vercel.app'
const siteTitle = 'Enterprise NeXus — Multi-Agent AI OS'
const siteDescription = 'Unified AI-powered business automation platform'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  // Link previews (LinkedIn, Facebook, X, WhatsApp) read these tags.
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Enterprise NeXus',
    title: siteTitle,
    description: siteDescription,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Enterprise NeXus logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/icon-192.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#2e3132',
                color: '#f0f1f2',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '12px',
                borderRadius: '8px',
              },
              success: { iconTheme: { primary: '#00c2a8', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ba1a1a', secondary: '#fff' } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  )
}
