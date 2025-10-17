"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Clock } from "lucide-react"

interface WorkflowExecution {
  id: string
  timestamp: Date
  status: "success" | "failed" | "pending"
  kernels: string[]
  txHash?: string
  error?: string
}

export function WorkflowHistory() {
  const [executions, setExecutions] = useState<WorkflowExecution[]>([
    {
      id: "1",
      timestamp: new Date(Date.now() - 3600000),
      status: "success",
      kernels: ["oracle-price-feed", "ai-credit-score"],
      txHash: "0x1234567890abcdef",
    },
    {
      id: "2",
      timestamp: new Date(Date.now() - 7200000),
      status: "failed",
      kernels: ["random-generator"],
      error: "Kernel attestation failed",
    },
    {
      id: "3",
      timestamp: new Date(Date.now() - 10800000),
      status: "success",
      kernels: ["cross-chain-bridge"],
      txHash: "0xfedcba0987654321",
    },
  ])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />
      case "failed":
        return <XCircle className="w-5 h-5 text-red-500" />
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return <Badge className="bg-green-900 text-green-200">Success</Badge>
      case "failed":
        return <Badge className="bg-red-900 text-red-200">Failed</Badge>
      case "pending":
        return <Badge className="bg-yellow-900 text-yellow-200">Pending</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-4">
      {executions.length === 0 ? (
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="pt-6">
            <p className="text-slate-400 text-center">No workflow executions yet</p>
          </CardContent>
        </Card>
      ) : (
        executions.map((execution) => (
          <Card key={execution.id} className="bg-slate-800 border-slate-700">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {getStatusIcon(execution.status)}
                  <div>
                    <p className="text-white font-medium">Execution #{execution.id}</p>
                    <p className="text-slate-400 text-sm">{execution.timestamp.toLocaleString()}</p>
                  </div>
                </div>
                {getStatusBadge(execution.status)}
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-slate-400 text-sm">Kernels Used</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {execution.kernels.map((kernel) => (
                      <Badge key={kernel} variant="outline" className="border-slate-600 text-slate-300">
                        {kernel}
                      </Badge>
                    ))}
                  </div>
                </div>

                {execution.txHash && (
                  <div>
                    <p className="text-slate-400 text-sm">Transaction Hash</p>
                    <p className="text-blue-400 font-mono text-sm break-all">{execution.txHash}</p>
                  </div>
                )}

                {execution.error && (
                  <div>
                    <p className="text-slate-400 text-sm">Error</p>
                    <p className="text-red-400 text-sm">{execution.error}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )
}
