import './globals.css'
import './theme.css'

export const metadata = {
  title: 'Harshpal Singh Bhati — Full Stack Developer',
  description: 'Full stack developer building dependable web products, e-commerce platforms and business systems.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
