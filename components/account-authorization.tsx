"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, Shield } from "lucide-react"

interface AccountAuthorizationProps {
  isAuthorized: boolean
  onAuthorize: () => void
}

export function AccountAuthorization({ isAuthorized, onAuthorize }: AccountAuthorizationProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)

  const handleAuthorize = async () => {
    setIsLoading(true)

    // Simulate authorization steps
    for (let i = 1; i <= 4; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800))
      setStep(i)
    }

    setIsLoading(false)
    onAuthorize()
  }

  const steps = [
    { num: 1, title: "Sign EIP-7702 Message", desc: "Authorize delegation via Privy" },
    { num: 2, title: "Delegate Permissions", desc: "Grant KRNL contract authority" },
    { num: 3, title: "Enable Smart Account", desc: "Activate smart account capabilities" },
    { num: 4, title: "Confirmation", desc: "Account ready for workflows" },
  ]

  return (
    <Card className="p-6 border-primary/20">
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Smart Account Authorization
          </h2>
          <p className="text-sm text-muted-foreground">
            Enable EIP-7702 delegated account functionality for KRNL workflows
          </p>
        </div>

        {/* Authorization Steps */}
        <div className="space-y-3">
          {steps.map((s) => (
            <div
              key={s.num}
              className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                step >= s.num ? "bg-primary/10 border border-primary/30" : "bg-secondary/50 border border-border"
              }`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                  step > s.num
                    ? "bg-primary text-primary-foreground"
                    : step === s.num
                      ? "bg-primary/50 text-primary-foreground animate-pulse"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {step > s.num ? "✓" : s.num}
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{s.title}</p>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-secondary/50 border border-border rounded-lg p-4 space-y-2">
          <div className="flex gap-2">
            <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm text-foreground">
              <p className="font-semibold mb-1">What happens:</p>
              <ul className="space-y-1 text-muted-foreground text-xs">
                <li>• Temporary delegation of account authority</li>
                <li>• No separate smart contract deployment</li>
                <li>• Revocable at any time</li>
                <li>• Enables gasless transactions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Status */}
        {isAuthorized && (
          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-green-900 dark:text-green-100">
              <p className="font-semibold">Account Authorized</p>
              <p className="text-xs opacity-75">Your account is ready for KRNL workflows</p>
            </div>
          </div>
        )}

        {/* Button */}
        <Button
          onClick={handleAuthorize}
          disabled={isLoading || isAuthorized}
          className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
        >
          {isAuthorized ? "✓ Account Authorized" : isLoading ? `Authorizing... (${step}/4)` : "Authorize Smart Account"}
        </Button>
      </div>
    </Card>
  )
}
