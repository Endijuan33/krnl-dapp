"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, Wallet, Info } from "lucide-react"

interface WalletConnectProps {
  onConnect: () => void
}

export function WalletConnect({ onConnect }: WalletConnectProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleConnect = async () => {
    setIsLoading(true)
    // Simulate wallet connection
    setTimeout(() => {
      setIsLoading(false)
      onConnect()
    }, 1500)
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <Card className="w-full max-w-md p-8 border-2 border-primary/20">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Wallet className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-foreground">KRNL Protocol</h1>
            <p className="text-muted-foreground">Connect your wallet to access KRNL workflows</p>
          </div>

          <div className="bg-secondary/50 border border-border rounded-lg p-4 space-y-3">
            <div className="flex gap-2">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-sm text-foreground">
                <p className="font-semibold mb-1">Requirements:</p>
                <ul className="space-y-1 text-muted-foreground text-xs">
                  <li>• Privy Wallet Integration</li>
                  <li>• EIP-7702 Support</li>
                  <li>• Sepolia Testnet</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 space-y-2">
            <div className="flex gap-2">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900 dark:text-blue-100">
                <p className="font-semibold mb-1">Demo Mode</p>
                <p className="text-xs">
                  This is a demo running in the v0 preview. For full Privy wallet integration, download and run locally.
                </p>
              </div>
            </div>
          </div>

          <Button
            onClick={handleConnect}
            disabled={isLoading}
            className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            {isLoading ? "Connecting..." : "Connect Wallet (Demo)"}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            This demo simulates wallet connection. Download the project to integrate with Privy.
          </p>
        </div>
      </Card>
    </div>
  )
}
