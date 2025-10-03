import './globals.css'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import Navigation from './components/Navigation'
import { AuthProvider } from './contexts/AuthContext'
import { LanguageProvider } from './contexts/LanguageContext'
import { DemoAlertManager } from './components/DemoAlert'
import { LanguageStatusIndicator } from './components/LanguageTestBanner'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'BrainWarrior AI - Dementia Detection Tool',
  description: 'Early-stage dementia detection using BrainWarrior AI-powered cognitive screening',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          <AuthProvider>
            <Navigation />
            <main className="min-h-screen">
              {children}
            </main>
            <DemoAlertManager />
            <LanguageStatusIndicator />
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
              }}
            />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
