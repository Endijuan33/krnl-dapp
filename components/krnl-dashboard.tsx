"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AccountAuthorization } from "./account-authorization"
import { LogOut, Zap, Workflow, Gauge } from "lucide-react"
import Link from "next/link"

interface KRNLDashboardProps {
  onDisconnect: () => void
}

export function KRNLDashboard({ onDisconnect }: KRNLDashboardProps) {
  const [isAuthorized, setIsAuthorized] = useState(false)

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">KRNL Dashboard</h1>
                <p className="text-sm text-muted-foreground">Workflow Execution & Account Management</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Link href="/dapp" className="flex-1 md:flex-none">
              <Button className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
                <Workflow className="w-4 h-4" />
                dApp Builder
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={onDisconnect}
              className="gap-2 hover:bg-destructive/10 transition-colors bg-transparent"
            >
              <LogOut className="w-4 h-4" />
              Disconnect
            </Button>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 border-primary/20 hover:border-primary/40 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-card to-card/50">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Account Status</p>
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Gauge className="w-4 h-4 text-primary" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{isAuthorized ? "✓ Authorized" : "○ Pending"}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {isAuthorized ? "Smart account enabled" : "Awaiting authorization"}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-primary/20 hover:border-primary/40 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-card to-card/50">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Network</p>
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <span className="text-lg">🌐</span>
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">Sepolia</p>
                <p className="text-xs text-muted-foreground mt-1">EIP-7702 Testnet</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-primary/20 hover:border-primary/40 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-card to-card/50">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Workflow Status</p>
                <div className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center">
                  <Workflow className="w-4 h-4 text-secondary-foreground" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">○ Idle</p>
                <p className="text-xs text-muted-foreground mt-1">Ready for execution</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Authorization Section */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full"></div>
              Account Authorization
            </h2>
            <AccountAuthorization isAuthorized={isAuthorized} onAuthorize={() => setIsAuthorized(true)} />
          </div>

          {/* dApp Builder CTA */}
          <Card className="p-6 border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10 hover:from-primary/15 hover:to-accent/15 transition-all duration-300">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground">Ready to build workflows?</h3>
                <p className="text-sm text-muted-foreground">
                  Use the dApp Builder to create and execute verified workflows with KRNL kernels
                </p>
              </div>
              <Link href="/dapp" className="flex-shrink-0">
                <Button className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 gap-2">
                  <Workflow className="w-4 h-4" />
                  Go to Builder
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
