import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DD Fashions — Style That Speaks',
  description: 'Thoughtful fashion for the way you live. Discover DD Fashions.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
