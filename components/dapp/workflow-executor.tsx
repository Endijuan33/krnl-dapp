"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useKRNL } from "@/lib/krnl-sdk"
import { AlertCircle, CheckCircle2, Clock, Zap } from "lucide-react"

interface WorkflowExecutorProps {
  config: Record<string, unknown>
  kernels: string[]
}

export function WorkflowExecutor({ config, kernels }: WorkflowExecutorProps) {
  const { executeWorkflow, steps, statusCode, error } = useKRNL()
  const [isExecuting, setIsExecuting] = useState(false)
  const [result, setResult] = useState<{ success: boolean; statusCode: number; error?: string } | null>(null)

  const handleExecute = async () => {
    if (!config) {
      alert("Please generate a workflow configuration first")
      return
    }

    if (kernels.length === 0) {
      alert("Please select at least one kernel")
      return
    }

    setIsExecuting(true)
    try {
      const workflowWithKernels = {
        ...config,
        kernels,
      }

      const res = await executeWorkflow(workflowWithKernels)
      setResult(res)
    } catch (err) {
      setResult({
        success: false,
        statusCode: 3,
        error: err instanceof Error ? err.message : "Unknown error",
      })
    } finally {
      setIsExecuting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Execution Summary */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Execution Summary</CardTitle>
          <CardDescription>Review before executing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-slate-700 rounded-lg">
              <p className="text-slate-400 text-sm">Workflow Steps</p>
              <p className="text-white text-lg font-bold">{config?.workflow?.steps?.length || 0}</p>
            </div>
            <div className="p-3 bg-slate-700 rounded-lg">
              <p className="text-slate-400 text-sm">Selected Kernels</p>
              <p className="text-white text-lg font-bold">{kernels.length}</p>
            </div>
            <div className="p-3 bg-slate-700 rounded-lg">
              <p className="text-slate-400 text-sm">Target Chain</p>
              <p className="text-white text-lg font-bold">Sepolia Testnet</p>
            </div>
            <div className="p-3 bg-slate-700 rounded-lg">
              <p className="text-slate-400 text-sm">Gas Sponsorship</p>
              <p className="text-white text-lg font-bold">{config?.sponsor_execution_fee ? "Yes" : "No"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Execution Steps */}
      {steps.length > 0 && (
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Execution Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-3 p-3 bg-slate-700 rounded-lg">
                <div className="flex-shrink-0">
                  {step.status === "completed" && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  {step.status === "running" && <Zap className="w-5 h-5 text-yellow-500 animate-pulse" />}
                  {step.status === "pending" && <Clock className="w-5 h-5 text-slate-500" />}
                  {step.status === "error" && <AlertCircle className="w-5 h-5 text-red-500" />}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{step.title}</p>
                  {step.error && <p className="text-red-400 text-sm">{step.error}</p>}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Error Display */}
      {error && (
        <Card className="bg-red-900 border-red-700">
          <CardContent className="pt-6">
            <p className="text-red-200">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Result Display */}
      {result && (
        <Card className={result.success ? "bg-green-900 border-green-700" : "bg-red-900 border-red-700"}>
          <CardHeader>
            <CardTitle className={result.success ? "text-green-200" : "text-red-200"}>
              {result.success ? "Execution Successful" : "Execution Failed"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-sm text-slate-200 overflow-auto max-h-48 bg-slate-900 p-3 rounded">
              {JSON.stringify(result, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Execute Button */}
      <Button
        onClick={handleExecute}
        disabled={isExecuting || !config || kernels.length === 0}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg disabled:opacity-50"
      >
        {isExecuting ? "Executing..." : "Execute Workflow"}
      </Button>
    </div>
  )
}
