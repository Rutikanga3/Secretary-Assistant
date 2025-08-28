import type React from "react"
import type { Metadata } from "next"
import { Work_Sans, Open_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "Doreen Umutoniwase - UI/UX Designer & Frontend Developer",
  description:
    "Professional portfolio of Doreen Umutoniwase, showcasing innovative UI/UX design and frontend development projects focused on accessibility and user-centered design.",
  keywords: "UI/UX Designer, Frontend Developer, React, Figma, Accessibility, Rwanda, Portfolio",
  authors: [{ name: "Doreen Umutoniwase" }],
  creator: "Doreen Umutoniwase",
  openGraph: {
    title: "Doreen Umutoniwase - UI/UX Designer & Frontend Developer",
    description: "Professional portfolio showcasing innovative design solutions and development projects.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${workSans.variable} ${openSans.variable}`}>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
