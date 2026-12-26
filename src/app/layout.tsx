import './globals.css'
import Script from 'next/script'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        {/* Cargamos los motores de AR desde la nube */}
        <Script src="https://aframe.io/releases/1.5.0/aframe.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js" strategy="beforeInteractive" />
      </head>
      <body>{children}</body>
    </html>
  )
}