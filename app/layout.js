export const metadata = {
  title: 'Prediction Game - Latak, Marcel, Noah',
  description: 'Make predictions about Latak, Marcel Schachter, and Noah',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
