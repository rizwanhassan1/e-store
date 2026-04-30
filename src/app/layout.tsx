import "./globals.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rizwan’s E-commerce Store",
  description: "A colourful modern e-commerce store built with Next.js 15, TypeScript & Tailwind CSS",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 min-h-screen flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  )
}