import './globals.css'

export const metadata = {
  title: 'fmicon — Next.js Example',
  description: 'Using fmicon icons in server and client components.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
