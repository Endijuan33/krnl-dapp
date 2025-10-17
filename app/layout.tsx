import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { KRNLProvider } from "@/lib/krnl-sdk"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "KRNL Protocol Dashboard",
  description: "KRNL SDK - Workflow Execution & Account Management",
  generator: "v0.app",
}

const krnlConfig = {
  chain: "sepolia",
  delegatedContractAddress: process.env.NEXT_PUBLIC_DELEGATED_CONTRACT_ADDRESS || "0x",
  privyAppId: process.env.NEXT_PUBLIC_PRIVY_APP_ID || "cmgp9yck8008ijv0c9gkaet0a",
  krnlNodeUrl: process.env.NEXT_PUBLIC_KRNL_NODE_URL || "https://v0-1-0.node.lat/",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <KRNLProvider config={krnlConfig}>{children}</KRNLProvider>
        <Analytics />
      </body>
    </html>
  )
}
