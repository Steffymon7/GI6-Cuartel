import './globals.css'

export const metadata = {
  title: 'GI 6 - Sexta Compañía Coquimbo',
  description: 'Sistema de Gestión de Intendencia',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
