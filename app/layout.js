import './globals.css'

export const metadata = {
  title: 'Crypto Portfolio Tracker',
  description: 'Track your crypto portfolio with advanced metrics and analytics',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
