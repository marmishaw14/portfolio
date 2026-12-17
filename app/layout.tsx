import type { Metadata } from 'next'
import { Gloock, Raleway } from 'next/font/google'
import ThemeProvider from '@/components/ThemeProvider'
import './globals.css'

const gloock = Gloock({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-gloock',
})

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-raleway',
})

export const metadata: Metadata = {
  title: 'McCauley Armishaw',
  description: 'Building software and communities.',
  icons: {
    icon: '/fr3sh_pfp.jpg',
    apple: '/fr3sh_pfp.jpg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${gloock.variable} ${raleway.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="relative min-h-screen overflow-hidden">
            <div className="relative z-10">{children}</div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
