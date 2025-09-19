import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Electrons Amaestrados - Domine a Eletrônica',
  description: 'Aprenda eletrônica de forma prática e interativa. Cursos, tutoriais e projetos para todos os níveis.',
  keywords: 'eletrônica, circuitos, Arduino, projetos, cursos, tutorial',
  authors: [{ name: 'Electrons Amaestrados' }],
  openGraph: {
    title: 'Electrons Amaestrados - Domine a Eletrônica',
    description: 'Aprenda eletrônica de forma prática e interativa. Cursos, tutoriais e projetos para todos os níveis.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electrons Amaestrados - Domine a Eletrônica',
    description: 'Aprenda eletrônica de forma prática e interativa. Cursos, tutoriais e projetos para todos os níveis.',
  },
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}