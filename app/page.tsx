"use client"

import { useState } from "react"
import { KRNLDashboard } from "@/components/krnl-dashboard"
import { WalletConnect } from "@/components/wallet-connect"
import { Button } from "@/components/ui/button"
import { Zap, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const [isConnected, setIsConnected] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {!isConnected ? (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-md space-y-8 animate-in fade-in duration-500">
            {/* Logo/Title */}
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  KRNL dApp
                </h1>
              </div>
              <p className="text-lg text-muted-foreground">Decentralized Workflow Execution Platform</p>
            </div>

            {/* Wallet Connect */}
            <div className="space-y-4">
              <WalletConnect onConnect={() => setIsConnected(true)} />
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            {/* dApp Builder Link */}
            <Link href="/dapp" className="block">
              <Button className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 h-11">
                <Zap className="w-4 h-4" />
                Explore dApp Builder
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
            </Link>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3 pt-4">
              {[
                { label: "Workflows", icon: "⚡" },
                { label: "Kernels", icon: "🔧" },
                { label: "Secure", icon: "🔒" },
              ].map((feature) => (
                <div
                  key={feature.label}
                  className="text-center space-y-1 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="text-2xl">{feature.icon}</div>
                  <p className="text-xs font-medium text-muted-foreground">{feature.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <KRNLDashboard onDisconnect={() => setIsConnected(false)} />
      )}
    </main>
  )
}
