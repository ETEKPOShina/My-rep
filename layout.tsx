'use client'

import { TamaguiProvider } from 'tamagui'
import tamaguiConfig from '@/tamagui.config'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
          {children}
        </TamaguiProvider>
      </body>
    </html>
  )
}
