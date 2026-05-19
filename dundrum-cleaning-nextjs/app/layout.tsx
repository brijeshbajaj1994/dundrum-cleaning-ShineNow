import './globals.css'

export const metadata = {
  title: 'Dundrum Cleaning Services',
  description: 'Professional home cleaning services in Dundrum and South Dublin.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
